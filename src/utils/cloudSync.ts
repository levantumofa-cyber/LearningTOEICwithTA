import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { doc, getDoc, onSnapshot, setDoc } from 'firebase/firestore';
import type {
  AiChatMessage,
  AppState,
  ImportedExam,
  MistakeRecord,
  Question,
  QuestionGroup,
  SessionDraft,
  SrsCardState,
  TestAttempt,
} from '../types/toeic';
import { auth, db, googleProvider } from './firebase';
import { createInitialAppState, decodeExamDate, encodeExamDate, mergeAppState } from './storage';
import { ANSWER_ORDER_VERSION, migrateDraft } from './answerBalance';
import { balancedOptionCount } from '../data/balancedQuestions';

export type CloudSyncStatus = 'signed-out' | 'syncing' | 'synced' | 'error';

export interface CloudUserInfo {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

interface CloudStateDoc {
  schemaVersion: number;
  updatedAt: string;
  updatedByDevice: string;
  state: Partial<AppState>;
}

interface CloudDraftDoc {
  schemaVersion: number;
  updatedAt: string;
  updatedByDevice: string;
  draft: SessionDraft | null;
}

const SCHEMA_VERSION = 1;

function getOrCreateDeviceId(): string {
  const key = 'toeic_sprint_14_device_id';
  try {
    const existing = sessionStorage.getItem(key);
    if (existing) return existing;
    const generated = `dev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
    sessionStorage.setItem(key, generated);
    return generated;
  } catch {
    return `dev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  }
}

const DEVICE_ID = getOrCreateDeviceId();

// firestore.rules chỉ cho phép một danh sách khóa cố định trong bản nháp, nên thứ tự phương án của
// bản nháp (answerOrderVersion) được gửi kèm trong updatedByDevice, dạng "<thiết bị>#ao2".
const ORDER_TAG = '#ao';

function isOwnDevice(updatedByDevice: string | undefined): boolean {
  return (updatedByDevice ?? '').split(ORDER_TAG)[0] === DEVICE_ID;
}

function decodeCloudDraft(data: Partial<CloudDraftDoc>): SessionDraft | null {
  if (!data.draft) return null;
  const tagged = Number((data.updatedByDevice ?? '').split(ORDER_TAG)[1]);
  const answerOrderVersion =
    data.draft.answerOrderVersion ?? (Number.isInteger(tagged) && tagged > 0 ? tagged : undefined);
  return migrateDraft({ ...data.draft, answerOrderVersion }, balancedOptionCount);
}

// Firestore không nhận mảng lồng mảng, nên các hàng của bảng biểu được bọc thành object khi gửi lên.
type CloudRow = string[] | { cells: string[] };

function encodeGroupsForCloud(groups: QuestionGroup[]): QuestionGroup[] {
  return groups.map((g) =>
    g.graphic?.rows
      ? {
          ...g,
          graphic: { ...g.graphic, rows: g.graphic.rows.map((cells) => ({ cells })) as unknown as string[][] },
        }
      : g
  );
}

function decodeGroupsFromCloud(groups: QuestionGroup[]): QuestionGroup[] {
  return groups.map((g) =>
    g.graphic?.rows
      ? {
          ...g,
          graphic: {
            ...g.graphic,
            rows: (g.graphic.rows as CloudRow[]).map((r) => (Array.isArray(r) ? r : (r?.cells ?? []))),
          },
        }
      : g
  );
}

function stripUndefined<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function toCloudUserInfo(user: User | null): CloudUserInfo | null {
  if (!user) return null;
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    photoURL: user.photoURL,
  };
}

export function subscribeAuth(callback: (user: CloudUserInfo | null) => void): () => void {
  return onAuthStateChanged(auth, (user) => {
    callback(toCloudUserInfo(user));
  });
}

export async function signInWithGoogle(): Promise<CloudUserInfo> {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const info = toCloudUserInfo(result.user);
    if (!info) {
      throw new Error('Không lấy được thông tin tài khoản Google.');
    }
    return info;
  } catch (err) {
    const code = (err as { code?: string })?.code ?? '';
    if (code === 'auth/popup-closed-by-user') {
      throw new Error('Bạn đã đóng cửa sổ đăng nhập Google.');
    }
    if (code === 'auth/popup-blocked') {
      throw new Error('Trình duyệt đã chặn cửa sổ bật lên (popup). Hãy cho phép popup rồi thử lại.');
    }
    if (code === 'auth/unauthorized-domain') {
      throw new Error('Tên miền hiện tại chưa được cấp phép trong Firebase Auth Authorized Domains.');
    }
    if (code === 'auth/operation-not-allowed') {
      throw new Error('Đăng nhập Google chưa được bật trên Firebase Authentication.');
    }
    throw new Error(
      err instanceof Error ? err.message : 'Không thể đăng nhập Google. Vui lòng thử lại.'
    );
  }
}

export async function signOutFromCloud(): Promise<void> {
  await signOut(auth);
}

/**
 * Removes sensitive local API keys and undefined properties before saving to Firestore.
 */
export function sanitizeStateForCloud(state: AppState): AppState {
  // track và aptisExamDate đi trong examDate (xem encodeExamDate), gửi riêng thì rules từ chối cả bản lưu.
  const { track: _track, aptisExamDate: _aptisExamDate, ...cloudSettings } = state.settings;
  return stripUndefined({
    ...state,
    customGroups: encodeGroupsForCloud(state.customGroups),
    settings: {
      ...(cloudSettings as AppState['settings']),
      examDate: encodeExamDate(state.settings),
      ai: {
        ...state.settings.ai,
        geminiApiKey: '',
        customApiKey: '',
      },
    },
  });
}

/**
 * Restores local-only API keys when applying a state received from Firestore.
 */
export function restoreLocalSecrets(cloudPartial: Partial<AppState>, localState: AppState): AppState {
  const normalized = mergeAppState(cloudPartial, createInitialAppState());
  // Bản trên cloud do phiên bản app cũ ghi thì chưa có lộ trình: giữ lựa chọn đang có trên máy.
  const cloudHasTrack = Boolean(decodeExamDate(cloudPartial.settings?.examDate ?? '').track);
  return {
    ...normalized,
    customGroups: decodeGroupsFromCloud(normalized.customGroups),
    settings: {
      ...normalized.settings,
      ...(cloudHasTrack
        ? {}
        : { track: localState.settings.track, aptisExamDate: localState.settings.aptisExamDate }),
      ai: {
        ...normalized.settings.ai,
        geminiApiKey: localState.settings.ai.geminiApiKey,
        customApiKey: localState.settings.ai.customApiKey,
      },
    },
  };
}

export function hasMeaningfulProgress(state: AppState): boolean {
  return (
    state.attempts.length > 0 ||
    state.completedTaskIds.length > 0 ||
    state.masteredVocabIds.length > 0 ||
    Object.keys(state.mistakes).length > 0 ||
    Object.keys(state.vocabSrs).length > 0 ||
    state.importedExams.length > 0 ||
    state.customQuestions.length > 0 ||
    state.aiChatHistory.length > 0
  );
}

function mergeById<T extends { id: string }>(primary: T[], secondary: T[]): T[] {
  const map = new Map<string, T>();
  for (const item of secondary) map.set(item.id, item);
  for (const item of primary) map.set(item.id, item);
  return [...map.values()];
}

function mergeAttempts(local: TestAttempt[], cloud: TestAttempt[]): TestAttempt[] {
  return mergeById(cloud, local).sort((a, b) =>
    (b.completedAt || '').localeCompare(a.completedAt || '')
  );
}

function mergeMistakes(
  local: Record<string, MistakeRecord>,
  cloud: Record<string, MistakeRecord>
): Record<string, MistakeRecord> {
  const result: Record<string, MistakeRecord> = { ...local };
  for (const [qId, cloudRec] of Object.entries(cloud)) {
    const localRec = result[qId];
    if (!localRec) {
      result[qId] = cloudRec;
    } else {
      const cloudNewer = (cloudRec.lastWrongAt || '') >= (localRec.lastWrongAt || '');
      result[qId] = {
        questionId: qId,
        wrongCount: Math.max(localRec.wrongCount, cloudRec.wrongCount),
        lastWrongAt: cloudNewer ? cloudRec.lastWrongAt : localRec.lastWrongAt,
        flagged: Boolean(localRec.flagged || cloudRec.flagged),
        mastered: cloudNewer ? cloudRec.mastered : localRec.mastered,
        lastChoice: cloudNewer
          ? (cloudRec.lastChoice ?? localRec.lastChoice)
          : (localRec.lastChoice ?? cloudRec.lastChoice),
      };
    }
  }
  return result;
}

function mergeVocabSrs(
  local: Record<string, SrsCardState>,
  cloud: Record<string, SrsCardState>
): Record<string, SrsCardState> {
  const result: Record<string, SrsCardState> = { ...local };
  for (const [cardId, cloudCard] of Object.entries(cloud)) {
    const localCard = result[cardId];
    if (!localCard) {
      result[cardId] = cloudCard;
    } else if (
      cloudCard.reps > localCard.reps ||
      (cloudCard.reps === localCard.reps && (cloudCard.dueAt || '') >= (localCard.dueAt || ''))
    ) {
      result[cardId] = cloudCard;
    }
  }
  return result;
}

function mergeChatHistory(local: AiChatMessage[], cloud: AiChatMessage[]): AiChatMessage[] {
  return mergeById(cloud, local)
    .sort((a, b) => (a.createdAt || '').localeCompare(b.createdAt || ''))
    .slice(-40);
}

export function mergeLocalAndCloudState(local: AppState, cloud: AppState): AppState {
  return {
    settings: {
      ...cloud.settings,
      ai: {
        ...cloud.settings.ai,
        geminiApiKey: local.settings.ai.geminiApiKey,
        customApiKey: local.settings.ai.customApiKey,
      },
    },
    attempts: mergeAttempts(local.attempts, cloud.attempts),
    mistakes: mergeMistakes(local.mistakes, cloud.mistakes),
    completedTaskIds: [...new Set([...local.completedTaskIds, ...cloud.completedTaskIds])],
    masteredVocabIds: [...new Set([...local.masteredVocabIds, ...cloud.masteredVocabIds])],
    customQuestions: mergeById<Question>(cloud.customQuestions, local.customQuestions),
    customGroups: mergeById<QuestionGroup>(cloud.customGroups, local.customGroups),
    importedExams: mergeById<ImportedExam>(cloud.importedExams, local.importedExams),
    vocabSrs: mergeVocabSrs(local.vocabSrs, cloud.vocabSrs),
    aiChatHistory: mergeChatHistory(local.aiChatHistory, cloud.aiChatHistory),
  };
}

function stateDocRef(uid: string) {
  return doc(db, 'users', uid, 'sync', 'state');
}

function draftDocRef(uid: string) {
  return doc(db, 'users', uid, 'sync', 'draft');
}

export async function pushStateToCloud(uid: string, state: AppState): Promise<string> {
  const updatedAt = new Date().toISOString();
  const payload: CloudStateDoc = {
    schemaVersion: SCHEMA_VERSION,
    updatedAt,
    updatedByDevice: DEVICE_ID,
    state: sanitizeStateForCloud(state),
  };
  await setDoc(stateDocRef(uid), payload);
  return updatedAt;
}

export async function pushDraftToCloud(uid: string, draft: SessionDraft | null): Promise<string> {
  const updatedAt = new Date().toISOString();
  let cloudDraft: SessionDraft | null = null;
  let orderVersion = ANSWER_ORDER_VERSION;
  if (draft) {
    const { answerOrderVersion, ...rest } = draft;
    orderVersion = answerOrderVersion ?? 1;
    cloudDraft = stripUndefined(rest);
  }
  const payload: CloudDraftDoc = {
    schemaVersion: SCHEMA_VERSION,
    updatedAt,
    updatedByDevice: `${DEVICE_ID}${ORDER_TAG}${orderVersion}`,
    draft: cloudDraft,
  };
  await setDoc(draftDocRef(uid), payload);
  return updatedAt;
}

export async function performInitialCloudSync(
  uid: string,
  localState: AppState,
  localDraft: SessionDraft | null
): Promise<{
  state: AppState;
  draft: SessionDraft | null;
  syncedAt: string;
  /** Có giá trị khi tiến độ đã đồng bộ nhưng bài làm dở không lưu được lên cloud. */
  draftError: string | null;
}> {
  const [stateSnap, draftSnap] = await Promise.all([
    getDoc(stateDocRef(uid)),
    getDoc(draftDocRef(uid)),
  ]);

  let resolvedState: AppState;
  let shouldPushState = false;

  if (stateSnap.exists()) {
    const data = stateSnap.data() as Partial<CloudStateDoc>;
    const cloudState = restoreLocalSecrets(data.state ?? {}, localState);
    if (hasMeaningfulProgress(localState)) {
      resolvedState = mergeLocalAndCloudState(localState, cloudState);
      shouldPushState = true;
    } else {
      resolvedState = cloudState;
    }
  } else {
    resolvedState = localState;
    shouldPushState = true;
  }

  let resolvedDraft: SessionDraft | null = localDraft;
  let shouldPushDraft = false;

  if (draftSnap.exists()) {
    const data = draftSnap.data() as Partial<CloudDraftDoc>;
    const cloudDraft = decodeCloudDraft(data);
    if (cloudDraft && (!localDraft || (cloudDraft.savedAt || '') >= (localDraft.savedAt || ''))) {
      resolvedDraft = cloudDraft;
    } else if (localDraft) {
      shouldPushDraft = true;
    }
  } else if (localDraft) {
    shouldPushDraft = true;
  }

  let syncedAt = new Date().toISOString();
  let draftError: string | null = null;
  // Lỗi lưu bài làm dở không được chặn việc đồng bộ tiến độ (điểm, sổ lỗi sai, từ vựng).
  await Promise.all([
    shouldPushState
      ? pushStateToCloud(uid, resolvedState).then((ts) => {
          syncedAt = ts;
        })
      : undefined,
    shouldPushDraft
      ? pushDraftToCloud(uid, resolvedDraft).catch((err: unknown) => {
          draftError = err instanceof Error ? err.message : 'Lỗi đồng bộ bài làm dở lên cloud.';
        })
      : undefined,
  ]);

  return {
    state: resolvedState,
    draft: resolvedDraft,
    syncedAt,
    draftError,
  };
}

export function subscribeCloudUpdates(
  uid: string,
  handlers: {
    getLocalState: () => AppState;
    onRemoteState: (nextState: AppState, updatedAt: string) => void;
    onRemoteDraft: (nextDraft: SessionDraft | null, updatedAt: string) => void;
    onError: (message: string) => void;
  }
): () => void {
  const unsubState = onSnapshot(
    stateDocRef(uid),
    (snap) => {
      if (!snap.exists() || snap.metadata.hasPendingWrites) return;
      const data = snap.data() as Partial<CloudStateDoc>;
      if (!data.state || isOwnDevice(data.updatedByDevice)) return;
      const merged = restoreLocalSecrets(data.state, handlers.getLocalState());
      handlers.onRemoteState(merged, data.updatedAt || new Date().toISOString());
    },
    (err) => {
      handlers.onError(err.message || 'Lỗi lắng nghe đồng bộ dữ liệu cloud.');
    }
  );

  const unsubDraft = onSnapshot(
    draftDocRef(uid),
    (snap) => {
      if (!snap.exists() || snap.metadata.hasPendingWrites) return;
      const data = snap.data() as Partial<CloudDraftDoc>;
      if (isOwnDevice(data.updatedByDevice)) return;
      handlers.onRemoteDraft(decodeCloudDraft(data), data.updatedAt || new Date().toISOString());
    },
    (err) => {
      handlers.onError(err.message || 'Lỗi lắng nghe đồng bộ nháp bài thi.');
    }
  );

  return () => {
    unsubState();
    unsubDraft();
  };
}
