import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AiHubView, type AiHubSubTab } from './components/AiHubView';
import { AptisDashboard } from './components/aptis/AptisDashboard';
import { AptisLessons } from './components/aptis/AptisLessons';
import { AptisRoadmap } from './components/aptis/AptisRoadmap';
import { AptisSpeaking } from './components/aptis/AptisSpeaking';
import { AptisTests } from './components/aptis/AptisTests';
import { AptisWriting } from './components/aptis/AptisWriting';
import { DashboardView } from './components/DashboardView';
import { DraftConflictDialog } from './components/DraftConflictDialog';
import { ExamLobbyView } from './components/ExamLobbyView';
import { InstallBanner, InstallGuideDialog, UpdateToast } from './components/InstallApp';
import { LessonsView } from './components/LessonsView';
import { MistakeNotebookView } from './components/MistakeNotebookView';
import { ResultsReviewView } from './components/ResultsReviewView';
import { RoadmapView } from './components/RoadmapView';
import { SettingsDialog } from './components/SettingsDialog';
import { Sidebar, type NavSection } from './components/Sidebar';
import { TestRunnerView, type ActiveSessionConfig } from './components/TestRunnerView';
import { VocabTrainerView, type VocabDeck } from './components/VocabTrainerView';
import { EXAM } from './data/aptis/exam';
import { isLessonSet } from './data/aptis/lessons';
import { C1_CATEGORIES, C1_VOCAB_CARDS } from './data/aptis/vocabC1';
import { buildGroupMap, buildQuestionMap, getMockTestById, getQuestionsByPart } from './data/mockTests';
import type { AptisAction } from './types/aptis';
import type {
  AppState,
  ImportedExam,
  Lesson,
  MistakeRecord,
  MockTestId,
  Question,
  QuestionGroup,
  RoadmapAction,
  RunnerMode,
  SessionDraft,
  StudyTrack,
  TestAttempt,
  ToeicPart,
  UserSettings,
} from './types/toeic';
import { hasActiveCloudAi } from './utils/aiClient';
import { isAptisAttempt, tasksFinishedBy } from './utils/aptis';
import { buildMistakeVocabDeck } from './utils/mistakeVocab';
import { buildPartBatch } from './utils/partBatch';
import {
  performInitialCloudSync,
  pushDraftToCloud,
  pushStateToCloud,
  signInWithGoogle,
  signOutFromCloud,
  subscribeAuth,
  subscribeCloudUpdates,
  type CloudSyncStatus,
  type CloudUserInfo,
} from './utils/cloudSync';
import { deleteMediaFile } from './utils/mediaStore';
import { reviewSrsCard } from './utils/srs';
import {
  applyColorScheme,
  clearSessionDraft,
  createInitialAppState,
  getDaysUntilExam,
  loadAppState,
  loadSessionDraft,
  saveAppState,
  saveSessionDraft,
} from './utils/storage';

const C1_DECK: VocabDeck = {
  title: 'Từ vựng C1 cho Viết và Nói',
  subtitle: `${C1_VOCAB_CARDS.length} cụm từ dùng được ngay trong email, bài báo và bài trình bày, phát âm giọng Anh.`,
  cards: C1_VOCAB_CARDS,
  categories: C1_CATEGORIES,
  tipLabel: 'Cách dùng',
  accent: 'UK',
};

export function App() {
  const [appState, setAppState] = useState<AppState>(() => loadAppState());
  const [activeTab, setActiveTab] = useState<NavSection>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [installGuideOpen, setInstallGuideOpen] = useState(false);
  const [activeSession, setActiveSession] = useState<ActiveSessionConfig | null>(null);
  const [activeDraft, setActiveDraft] = useState<SessionDraft | null>(null);
  const [savedDraft, setSavedDraft] = useState<SessionDraft | null>(() => loadSessionDraft());
  /** Bài mới đang chờ xác nhận vì còn một bài làm dở (chỉ lưu được một bài nháp). */
  const [pendingSession, setPendingSession] = useState<ActiveSessionConfig | null>(null);
  const [reviewAttempt, setReviewAttempt] = useState<TestAttempt | null>(null);
  const [vocabPreset, setVocabPreset] = useState<{ category?: string; newCardGoal?: number }>({});
  const [openLessonId, setOpenLessonId] = useState<string | null>(null);
  /** Việc vừa bấm trong lộ trình Aptis; số thứ tự đổi để mở lại đúng phần dù đang ở trang đó. */
  const [aptisPreset, setAptisPreset] = useState<{ no: number; action?: AptisAction }>({ no: 0 });
  const [aptisReview, setAptisReview] = useState<TestAttempt | null>(null);
  const [aiSubTab, setAiSubTab] = useState<AiHubSubTab>('tutor');
  const [aiContextQuestionId, setAiContextQuestionId] = useState<string | null>(null);
  const [cloudUser, setCloudUser] = useState<CloudUserInfo | null>(null);
  const [cloudSyncStatus, setCloudSyncStatus] = useState<CloudSyncStatus>('signed-out');
  const [cloudError, setCloudError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  const appStateRef = useRef<AppState>(appState);
  const savedDraftRef = useRef<SessionDraft | null>(savedDraft);
  const cloudReadyRef = useRef(false);
  /** Lần đồng bộ đầu bị lỗi (thường do mở app lúc mất mạng), cần làm lại khi có mạng. */
  const syncFailedRef = useRef(false);
  const [syncAttempt, setSyncAttempt] = useState(0);
  // Bản đang có trên cloud: chỉ đẩy lên khi dữ liệu trên máy khác bản này.
  const cloudStateRef = useRef<AppState | null>(null);
  const cloudDraftRef = useRef<SessionDraft | null>(null);

  appStateRef.current = appState;
  savedDraftRef.current = savedDraft;

  const questionMap = useMemo(
    () => buildQuestionMap(appState.customQuestions),
    [appState.customQuestions]
  );

  const groupMap = useMemo(
    () => buildGroupMap(appState.customGroups),
    [appState.customGroups]
  );

  // Bộ thẻ "Từ câu làm sai": lấy từ vựng trong các câu chưa nắm vững ở Sổ tay lỗi sai.
  const mistakeVocab = useMemo(
    () => buildMistakeVocabDeck(appState.mistakes, questionMap, groupMap),
    [appState.mistakes, questionMap, groupMap]
  );

  // Các trang TOEIC không cần biết tới kết quả luyện Aptis.
  const toeicState = useMemo<AppState>(
    () => ({ ...appState, attempts: appState.attempts.filter((a) => !isAptisAttempt(a)) }),
    [appState]
  );

  // Persist appState whenever changed
  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  // Reset scroll to top whenever switching top-level views, review, or test session
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activeTab, reviewAttempt, activeSession]);

  // Listen to Firebase Auth state
  useEffect(() => {
    return subscribeAuth((user) => {
      setCloudUser(user);
      if (!user) {
        cloudReadyRef.current = false;
        setCloudSyncStatus('signed-out');
        setCloudError(null);
      }
    });
  }, []);

  // Perform initial merge/sync and attach real-time Firestore listeners when signed in
  useEffect(() => {
    if (!cloudUser) return;
    let active = true;
    let unsubscribeRemote: (() => void) | null = null;
    cloudReadyRef.current = false;
    syncFailedRef.current = false;
    setCloudSyncStatus('syncing');
    setCloudError(null);

    performInitialCloudSync(cloudUser.uid, appStateRef.current, savedDraftRef.current)
      .then(({ state: syncedState, draft: syncedDraft, syncedAt, draftError }) => {
        if (!active) return;

        cloudStateRef.current = syncedState;
        setAppState(syncedState);
        saveAppState(syncedState);
        applyColorScheme(syncedState.settings.theme);

        cloudDraftRef.current = syncedDraft;
        setSavedDraft(syncedDraft);
        if (syncedDraft) {
          saveSessionDraft(syncedDraft);
        } else {
          clearSessionDraft();
        }

        cloudReadyRef.current = true;
        setLastSyncedAt(syncedAt);
        setCloudError(draftError);
        setCloudSyncStatus(draftError ? 'error' : 'synced');

        unsubscribeRemote = subscribeCloudUpdates(cloudUser.uid, {
          getLocalState: () => appStateRef.current,
          onRemoteState: (remoteState, updatedAt) => {
            if (!active) return;
            cloudStateRef.current = remoteState;
            setAppState(remoteState);
            saveAppState(remoteState);
            applyColorScheme(remoteState.settings.theme);
            setLastSyncedAt(updatedAt);
            setCloudSyncStatus('synced');
          },
          onRemoteDraft: (remoteDraft, updatedAt) => {
            if (!active) return;
            cloudDraftRef.current = remoteDraft;
            setSavedDraft(remoteDraft);
            if (remoteDraft) {
              saveSessionDraft(remoteDraft);
            } else {
              clearSessionDraft();
            }
            setLastSyncedAt(updatedAt);
            setCloudSyncStatus('synced');
          },
          onError: (msg) => {
            if (!active) return;
            setCloudError(msg);
            setCloudSyncStatus('error');
          },
        });
      })
      .catch((err) => {
        if (!active) return;
        syncFailedRef.current = true;
        setCloudError(err instanceof Error ? err.message : 'Không thể đồng bộ dữ liệu từ cloud.');
        setCloudSyncStatus('error');
      });

    return () => {
      active = false;
      cloudReadyRef.current = false;
      if (unsubscribeRemote) unsubscribeRemote();
    };
  }, [cloudUser, syncAttempt]);

  // Mở app lúc mất mạng thì lần đồng bộ đầu bị lỗi: có mạng lại là tự gộp với cloud,
  // nhưng chờ làm xong đề để không thay dữ liệu giữa chừng.
  useEffect(() => {
    if (!cloudUser || activeSession) return;
    const retry = () => {
      if (syncFailedRef.current && navigator.onLine) setSyncAttempt((n) => n + 1);
    };
    retry();
    window.addEventListener('online', retry);
    return () => window.removeEventListener('online', retry);
  }, [cloudUser, activeSession]);

  // Debounced auto-push of appState to Firestore
  useEffect(() => {
    if (!cloudUser || !cloudReadyRef.current) return;
    if (appState === cloudStateRef.current) return;

    const uid = cloudUser.uid;
    const timer = window.setTimeout(() => {
      setCloudSyncStatus('syncing');
      pushStateToCloud(uid, appState)
        .then((ts) => {
          cloudStateRef.current = appState;
          setLastSyncedAt(ts);
          setCloudError(null);
          setCloudSyncStatus('synced');
        })
        .catch((err) => {
          setCloudError(err instanceof Error ? err.message : 'Lỗi lưu tiến độ lên cloud.');
          setCloudSyncStatus('error');
        });
    }, 800);

    return () => window.clearTimeout(timer);
  }, [appState, cloudUser]);

  // Debounced auto-push of savedDraft to Firestore
  useEffect(() => {
    if (!cloudUser || !cloudReadyRef.current) return;
    if (savedDraft === cloudDraftRef.current) return;

    const uid = cloudUser.uid;
    const timer = window.setTimeout(() => {
      pushDraftToCloud(uid, savedDraft)
        .then((ts) => {
          cloudDraftRef.current = savedDraft;
          setLastSyncedAt(ts);
          setCloudError(null);
        })
        .catch((err) => {
          setCloudError(err instanceof Error ? err.message : 'Lỗi đồng bộ bài làm dở lên cloud.');
          setCloudSyncStatus('error');
        });
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [savedDraft, cloudUser]);

  const handleSignInGoogle = useCallback(async () => {
    setCloudError(null);
    setCloudSyncStatus('syncing');
    try {
      await signInWithGoogle();
    } catch (err) {
      setCloudError(err instanceof Error ? err.message : 'Đăng nhập Google thất bại.');
      setCloudSyncStatus('error');
    }
  }, []);

  const handleSignOutCloud = useCallback(async () => {
    try {
      await signOutFromCloud();
    } catch (err) {
      setCloudError(err instanceof Error ? err.message : 'Lỗi khi đăng xuất.');
      setCloudSyncStatus('error');
    }
  }, []);

  const handleManualSync = useCallback(async () => {
    if (!cloudUser) return;
    // Chưa gộp với cloud lần nào mà đẩy lên thì sẽ đè mất tiến độ từ máy khác.
    if (!cloudReadyRef.current) {
      setSyncAttempt((n) => n + 1);
      return;
    }
    setCloudSyncStatus('syncing');
    setCloudError(null);
    const state = appStateRef.current;
    const draft = savedDraftRef.current;
    try {
      const ts = await pushStateToCloud(cloudUser.uid, state);
      cloudStateRef.current = state;
      setLastSyncedAt(ts);
      await pushDraftToCloud(cloudUser.uid, draft);
      cloudDraftRef.current = draft;
      setCloudSyncStatus('synced');
    } catch (err) {
      setCloudError(err instanceof Error ? err.message : 'Không thể đồng bộ lên cloud.');
      setCloudSyncStatus('error');
    }
  }, [cloudUser]);

  // Sync <meta name="color-scheme"> + cross-tab storage listener (Modern Web Guidance)
  useEffect(() => {
    applyColorScheme(appState.settings.theme);
  }, [appState.settings.theme]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme') {
        const nextTheme =
          e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : 'system';
        setAppState((prev) => ({
          ...prev,
          settings: { ...prev.settings, theme: nextTheme },
        }));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const updateSettings = (patch: Partial<UserSettings>) => {
    setAppState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const handleToggleRoadmapTask = (taskId: string) => {
    setAppState((prev) => {
      const exists = prev.completedTaskIds.includes(taskId);
      return {
        ...prev,
        completedTaskIds: exists
          ? prev.completedTaskIds.filter((id) => id !== taskId)
          : [...prev.completedTaskIds, taskId],
      };
    });
  };

  const launchSession = (session: ActiveSessionConfig) => {
    setPendingSession(null);
    setReviewAttempt(null);
    setActiveDraft(null);
    setActiveSession(session);
  };

  // App chỉ giữ được một bài làm dở, nên hỏi trước khi bài mới ghi đè lên bài cũ.
  const requestSession = (session: ActiveSessionConfig) => {
    const draft = loadSessionDraft();
    if (draft && Object.keys(draft.answers).length > 0) {
      setSavedDraft(draft);
      setPendingSession(session);
      return;
    }
    launchSession(session);
  };

  const handleStartMock = (testId: MockTestId, mode: RunnerMode) => {
    const test = getMockTestById(testId);
    if (!test) return;
    requestSession({
      label: test.title,
      sourceType: 'mock',
      sourceId: test.id,
      mode,
      durationMinutes: test.durationMinutes,
      questionIds: test.questionIds,
    });
  };

  const handleResumeSavedDraft = () => {
    const draft = loadSessionDraft();
    setPendingSession(null);
    if (!draft) {
      setSavedDraft(null);
      return;
    }
    setReviewAttempt(null);
    setActiveDraft(draft);
    setActiveSession(draft.session);
  };

  const handleDiscardSavedDraft = () => {
    clearSessionDraft();
    setSavedDraft(null);
  };

  const handleStartImportedExam = (exam: ImportedExam, mode: RunnerMode) => {
    requestSession({
      label: exam.title,
      sourceType: 'mock',
      sourceId: exam.id,
      mode,
      durationMinutes: exam.durationMinutes,
      questionIds: exam.questionIds,
      importedExamId: exam.id,
      audioMediaId: exam.audioMediaId,
      audioFileName: exam.audioFileName,
      pdfMediaId: exam.pdfMediaId,
      pdfFileName: exam.pdfFileName,
    });
  };

  const handleSaveImportedExam = (payload: {
    exam: ImportedExam;
    questions: Question[];
    groups: QuestionGroup[];
  }) => {
    setAppState((prev) => {
      const mergedQ = new Map(prev.customQuestions.map((q) => [q.id, q]));
      for (const q of payload.questions) mergedQ.set(q.id, q);
      const mergedG = new Map(prev.customGroups.map((g) => [g.id, g]));
      for (const g of payload.groups) mergedG.set(g.id, g);
      return {
        ...prev,
        importedExams: [payload.exam, ...prev.importedExams],
        customQuestions: [...mergedQ.values()],
        customGroups: [...mergedG.values()],
      };
    });
  };

  const handleDeleteImportedExam = (examId: string) => {
    const target = appState.importedExams.find((e) => e.id === examId);
    if (target?.audioMediaId) void deleteMediaFile(target.audioMediaId);
    if (target?.pdfMediaId) void deleteMediaFile(target.pdfMediaId);
    const qIdSet = new Set(target?.questionIds ?? []);
    setAppState((prev) => ({
      ...prev,
      importedExams: prev.importedExams.filter((e) => e.id !== examId),
      customQuestions: prev.customQuestions.filter((q) => !qIdSet.has(q.id)),
      customGroups: prev.customGroups.filter((g) => !g.id.startsWith(`${examId}-`)),
    }));
  };

  const handleUpdateImportedAudio = (examId: string, audioMediaId: string, audioFileName: string) => {
    setAppState((prev) => ({
      ...prev,
      importedExams: prev.importedExams.map((e) =>
        e.id === examId ? { ...e, audioMediaId, audioFileName } : e
      ),
    }));
  };

  // Mỗi lượt luyện khoảng 20 câu, ưu tiên câu chưa làm; làm xong bấm tiếp để sang lượt sau.
  const handleStartPart = (part: ToeicPart) => {
    const questionIds = buildPartBatch(appState.attempts, getQuestionsByPart(part));
    if (questionIds.length === 0) return;
    requestSession({
      label: `Luyện Part ${part} (${questionIds.length} câu)`,
      sourceType: 'part',
      sourceId: `part-${part}`,
      mode: 'practice',
      durationMinutes: Math.max(10, Math.ceil(questionIds.length * 1.2)),
      questionIds,
    });
  };

  const handleStartMistakeDrill = (questionIds: string[]) => {
    if (questionIds.length === 0) return;
    requestSession({
      label: `Ôn tập lỗi sai (${questionIds.length} câu)`,
      sourceType: 'mistakes',
      sourceId: 'mistakes-drill',
      mode: 'practice',
      durationMinutes: Math.max(10, Math.ceil(questionIds.length * 1.2)),
      questionIds,
    });
  };

  const handleExecuteRoadmapAction = (action: RoadmapAction) => {
    if (action.type === 'mock') {
      handleStartMock(action.testId, 'exam');
    } else if (action.type === 'part') {
      handleStartPart(action.part);
    } else if (action.type === 'mistakes') {
      setReviewAttempt(null);
      setActiveTab('mistakes');
    } else if (action.type === 'vocab') {
      setReviewAttempt(null);
      setVocabPreset({ category: action.category, newCardGoal: action.newCardGoal });
      setActiveTab('vocab');
    } else if (action.type === 'lesson') {
      setReviewAttempt(null);
      setOpenLessonId(action.lessonId);
      setActiveTab('lessons');
    }
  };

  const handleStartLessonPractice = (lesson: Lesson) => {
    requestSession({
      label: `Bài học ${lesson.no}: luyện ${lesson.questionIds.length} câu`,
      sourceType: 'part',
      sourceId: lesson.id,
      mode: 'practice',
      durationMinutes: Math.max(5, Math.ceil(lesson.questionIds.length * 1.5)),
      questionIds: lesson.questionIds,
    });
  };

  const handleRecordPracticeMistake = (questionId: string, isWrong: boolean, flagged: boolean, choice?: number) => {
    if (!isWrong && !flagged) return;
    setAppState((prev) => {
      const existing = prev.mistakes[questionId];
      const nextRec = {
        questionId,
        wrongCount: (existing?.wrongCount ?? 0) + (isWrong ? 1 : 0),
        lastWrongAt: new Date().toISOString(),
        flagged: Boolean(existing?.flagged || flagged),
        mastered: isWrong ? false : existing?.mastered ?? false,
        lastChoice: isWrong ? choice : existing?.lastChoice,
      };
      return {
        ...prev,
        mistakes: { ...prev.mistakes, [questionId]: nextRec },
      };
    });
  };

  const handleAskAiAboutQuestion = (questionId: string) => {
    setActiveSession(null);
    setActiveDraft(null);
    setSavedDraft(loadSessionDraft()); // bài đang làm dở vẫn còn để quay lại làm tiếp
    setReviewAttempt(null);
    setAiContextQuestionId(questionId);
    setAiSubTab('tutor');
    setActiveTab('ai');
  };

  const handleLaunchCustomQuestions = (label: string, questionIds: string[]) => {
    if (questionIds.length === 0) return;
    requestSession({
      label,
      sourceType: 'part',
      sourceId: 'ai-adaptive',
      mode: 'practice',
      durationMinutes: Math.max(5, Math.ceil(questionIds.length * 1.5)),
      questionIds,
    });
  };

  const handleSaveCustomContent = (incomingQuestions: Question[], incomingGroups: QuestionGroup[]) => {
    setAppState((prev) => {
      const mergedQ = new Map(prev.customQuestions.map((q) => [q.id, q]));
      for (const q of incomingQuestions) {
        if (q.testId === 'ai-generated') {
          mergedQ.set(q.id, q);
        }
      }
      const mergedG = new Map(prev.customGroups.map((g) => [g.id, g]));
      for (const g of incomingGroups) {
        if (g.testId === 'ai-generated') {
          mergedG.set(g.id, g);
        }
      }
      return {
        ...prev,
        customQuestions: [...mergedQ.values()],
        customGroups: [...mergedG.values()],
      };
    });
  };

  const handleRateVocabSrs = (cardId: string, quality: 1 | 2 | 3 | 4) => {
    setAppState((prev) => ({
      ...prev,
      vocabSrs: {
        ...prev.vocabSrs,
        [cardId]: reviewSrsCard(prev.vocabSrs[cardId], cardId, quality),
      },
    }));
  };

  const track = appState.settings.track;

  const handleAptisAction = (action: AptisAction) => {
    if (action.type === 'link') return;
    setAptisReview(null);
    if (action.type === 'vocab') {
      setVocabPreset({ category: action.category });
      setActiveTab('vocab');
      return;
    }
    setAptisPreset((prev) => ({ no: prev.no + 1, action }));
    setActiveTab(`aptis-${action.type}`);
  };

  const handleSaveAptisAttempt = (attempt: TestAttempt) => {
    setAppState((prev) => ({
      ...prev,
      attempts: [attempt, ...prev.attempts],
      completedTaskIds: [...new Set([...prev.completedTaskIds, ...tasksFinishedBy(attempt)])],
    }));
  };

  const handleSwitchTrack = (next: StudyTrack) => {
    updateSettings({ track: next });
    setReviewAttempt(null);
    setAptisReview(null);
    setVocabPreset({});
    setActiveTab('dashboard');
  };

  // Đổi lộ trình trong Cài đặt hoặc từ máy khác lúc đang mở trang của lộ trình kia thì về trang chính.
  const tabAllowed =
    activeTab === 'dashboard' || activeTab === 'roadmap' || activeTab === 'vocab' || activeTab.startsWith('aptis-') === (track === 'aptis');
  const currentTab: NavSection = tabAllowed ? activeTab : 'dashboard';

  const unmasteredMistakesCount = Object.values(appState.mistakes).filter((m) => !m.mastered).length;
  const daysLeft = getDaysUntilExam(track === 'aptis' ? appState.settings.aptisExamDate : appState.settings.examDate);
  const aiModeBadge = hasActiveCloudAi(appState.settings.ai) ? 'Cloud' : 'AI';

  if (activeSession) {
    return (
      <TestRunnerWithMistakeSync
        session={activeSession}
        initialDraft={activeDraft}
        settings={appState.settings}
        questionMap={questionMap}
        groupMap={groupMap}
        onExit={(discardDraft) => {
          setActiveSession(null);
          setActiveDraft(null);
          if (discardDraft) {
            clearSessionDraft();
            setSavedDraft(null);
          } else {
            setSavedDraft(loadSessionDraft());
          }
        }}
        onCompleteWithStateUpdate={(attempt, updatedMistakes) => {
          setAppState((prev) => ({
            ...prev,
            attempts: [attempt, ...prev.attempts],
            mistakes: updatedMistakes(prev.mistakes),
          }));
          setActiveSession(null);
          setActiveDraft(null);
          setSavedDraft(null);
          setReviewAttempt(attempt);
        }}
        onRecordPracticeMistake={handleRecordPracticeMistake}
        onAskAi={handleAskAiAboutQuestion}
        onUpdateImportedAudio={handleUpdateImportedAudio}
      />
    );
  }

  return (
    <div className="app-shell">
      <Sidebar
        activeTab={currentTab}
        track={track}
        onSwitchTrack={handleSwitchTrack}
        onSelectTab={(tab) => {
          setAptisReview(null);
          setAptisPreset((prev) => ({ no: prev.no + 1 }));
          if (tab === 'vocab') setVocabPreset({});
          setActiveTab(tab);
          setReviewAttempt(null);
          setOpenLessonId(null);
        }}
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenInstallGuide={() => setInstallGuideOpen(true)}
        daysLeft={daysLeft}
        goalLabel={track === 'aptis' ? EXAM.goal : String(appState.settings.targetScore)}
        unmasteredMistakesCount={unmasteredMistakesCount}
        aiModeBadge={aiModeBadge}
        mobileOpen={mobileMenuOpen}
        onToggleMobile={() => setMobileMenuOpen((v) => !v)}
        cloudUser={cloudUser}
        cloudSyncStatus={cloudSyncStatus}
        cloudError={cloudError}
        onSignInGoogle={handleSignInGoogle}
        onSignOutCloud={handleSignOutCloud}
        onManualSync={handleManualSync}
      />

      <main className="app-main">
        <div className="main-content">
          {reviewAttempt ? (
            <ResultsReviewView
              attempt={reviewAttempt}
              questionMap={questionMap}
              groupMap={groupMap}
              targetScore={appState.settings.targetScore}
              defaultSpeed={appState.settings.defaultSpeed}
              onBack={() => setReviewAttempt(null)}
              onRetryWrong={handleStartMistakeDrill}
              onNextPartBatch={handleStartPart}
              onAskAi={handleAskAiAboutQuestion}
              aiConfig={appState.settings.ai}
            />
          ) : track === 'aptis' && currentTab === 'dashboard' ? (
            <AptisDashboard
              appState={appState}
              daysLeft={daysLeft}
              onAction={handleAptisAction}
              onToggleTask={handleToggleRoadmapTask}
              onOpenRoadmap={() => setActiveTab('roadmap')}
              onOpenSettings={() => setSettingsOpen(true)}
              onViewAttempt={(attempt) => {
                setAptisReview(attempt);
                setActiveTab(attempt.aptis && isLessonSet(attempt.aptis.setId) ? 'aptis-lessons' : 'aptis-tests');
              }}
            />
          ) : track === 'aptis' && currentTab === 'roadmap' ? (
            <AptisRoadmap
              appState={appState}
              daysLeft={daysLeft}
              onAction={handleAptisAction}
              onToggleTask={handleToggleRoadmapTask}
            />
          ) : currentTab === 'aptis-lessons' ? (
            <AptisLessons
              key={aptisPreset.no}
              attempts={appState.attempts}
              completedTaskIds={appState.completedTaskIds}
              lessonId={aptisPreset.action?.type === 'lessons' ? aptisPreset.action.lessonId : undefined}
              reviewAttempt={aptisReview}
              onCloseReview={() => setAptisReview(null)}
              onSaveAttempt={handleSaveAptisAttempt}
              onToggleTask={handleToggleRoadmapTask}
            />
          ) : currentTab === 'aptis-writing' ? (
            <AptisWriting
              key={aptisPreset.no}
              ai={appState.settings.ai}
              attempts={appState.attempts}
              preset={aptisPreset.action?.type === 'writing' ? aptisPreset.action : undefined}
              onSaveAttempt={handleSaveAptisAttempt}
              onOpenSettings={() => setSettingsOpen(true)}
            />
          ) : currentTab === 'aptis-speaking' ? (
            <AptisSpeaking
              key={aptisPreset.no}
              ai={appState.settings.ai}
              attempts={appState.attempts}
              preset={aptisPreset.action?.type === 'speaking' ? aptisPreset.action : undefined}
              onSaveAttempt={handleSaveAptisAttempt}
              onOpenSettings={() => setSettingsOpen(true)}
            />
          ) : currentTab === 'aptis-tests' ? (
            <AptisTests
              key={aptisPreset.no}
              attempts={appState.attempts}
              preset={aptisPreset.action?.type === 'tests' ? aptisPreset.action : undefined}
              reviewAttempt={aptisReview}
              onCloseReview={() => setAptisReview(null)}
              onSaveAttempt={handleSaveAptisAttempt}
            />
          ) : currentTab === 'dashboard' ? (
            <DashboardView
              appState={toeicState}
              questionMap={questionMap}
              daysLeft={daysLeft}
              savedDraft={savedDraft}
              onResumeDraft={handleResumeSavedDraft}
              onDiscardDraft={handleDiscardSavedDraft}
              onStartMock={handleStartMock}
              onStartPart={handleStartPart}
              onOpenMistakes={() => setActiveTab('mistakes')}
              onOpenRoadmap={() => setActiveTab('roadmap')}
              onToggleTask={handleToggleRoadmapTask}
              onOpenAiHub={(sub) => {
                setAiSubTab(sub);
                setActiveTab('ai');
              }}
              onExecuteRoadmapAction={handleExecuteRoadmapAction}
              onViewAttempt={(att) => setReviewAttempt(att)}
              groupMap={groupMap}
              onLaunchQuestions={handleLaunchCustomQuestions}
              onSaveCustomContent={handleSaveCustomContent}
            />
          ) : currentTab === 'roadmap' ? (
            <RoadmapView
              appState={toeicState}
              questionMap={questionMap}
              daysLeft={daysLeft}
              onToggleTask={handleToggleRoadmapTask}
              onExecuteAction={handleExecuteRoadmapAction}
            />
          ) : currentTab === 'lessons' ? (
            <LessonsView
              attempts={toeicState.attempts}
              openLessonId={openLessonId}
              onOpenLesson={setOpenLessonId}
              onStartPractice={handleStartLessonPractice}
            />
          ) : currentTab === 'exams' ? (
            <ExamLobbyView
              attempts={toeicState.attempts}
              questionMap={questionMap}
              importedExams={appState.importedExams}
              savedDraft={savedDraft}
              onResumeDraft={handleResumeSavedDraft}
              onDiscardDraft={handleDiscardSavedDraft}
              onStartMock={handleStartMock}
              onStartImportedExam={handleStartImportedExam}
              onSaveImportedExam={handleSaveImportedExam}
              onDeleteImportedExam={handleDeleteImportedExam}
              onStartPart={handleStartPart}
              onViewAttempt={(att) => setReviewAttempt(att)}
            />
          ) : currentTab === 'mistakes' ? (
            <MistakeNotebookView
              mistakes={appState.mistakes}
              questionMap={questionMap}
              groupMap={groupMap}
              defaultSpeed={appState.settings.defaultSpeed}
              onToggleMastered={(qId) =>
                setAppState((prev) => {
                  const rec = prev.mistakes[qId];
                  if (!rec) return prev;
                  return {
                    ...prev,
                    mistakes: {
                      ...prev.mistakes,
                      [qId]: { ...rec, mastered: !rec.mastered },
                    },
                  };
                })
              }
              onStartMistakeDrill={handleStartMistakeDrill}
              onAskAi={handleAskAiAboutQuestion}
              aiConfig={appState.settings.ai}
            />
          ) : currentTab === 'ai' ? (
            <AiHubView
              appState={toeicState}
              questionMap={questionMap}
              groupMap={groupMap}
              initialSubTab={aiSubTab}
              contextQuestionId={aiContextQuestionId}
              onClearContextQuestion={() => setAiContextQuestionId(null)}
              onUpdateChatHistory={(messages) =>
                setAppState((prev) => ({
                  ...prev,
                  aiChatHistory: messages.slice(-40),
                }))
              }
              onSaveCustomContent={handleSaveCustomContent}
              savedDraft={savedDraft}
              onResumeDraft={handleResumeSavedDraft}
              onClearCustomQuestions={() =>
                // Chỉ xóa câu do AI tạo; đề ETS tự nạp cũng nằm trong customQuestions nên phải giữ lại.
                setAppState((prev) => ({
                  ...prev,
                  customQuestions: prev.customQuestions.filter((q) => q.testId !== 'ai-generated'),
                  customGroups: prev.customGroups.filter((g) => g.testId !== 'ai-generated'),
                }))
              }
              onLaunchQuestions={handleLaunchCustomQuestions}
              onOpenSettings={() => setSettingsOpen(true)}
            />
          ) : (
            <VocabTrainerView
              key={track}
              deck={track === 'aptis' ? C1_DECK : undefined}
              masteredVocabIds={appState.masteredVocabIds}
              vocabSrs={appState.vocabSrs}
              aiConfig={appState.settings.ai}
              initialCategory={vocabPreset.category}
              newCardGoal={vocabPreset.newCardGoal}
              onRateSrs={handleRateVocabSrs}
              mistakeExtraCards={track === 'aptis' ? undefined : mistakeVocab.extraCards}
              mistakeCardIds={track === 'aptis' ? undefined : mistakeVocab.mistakeCardIds}
              onToggleMastered={(cardId, mastered) =>
                setAppState((prev) => {
                  const exists = prev.masteredVocabIds.includes(cardId);
                  if (mastered && !exists) {
                    return { ...prev, masteredVocabIds: [...prev.masteredVocabIds, cardId] };
                  }
                  if (!mastered && exists) {
                    return {
                      ...prev,
                      masteredVocabIds: prev.masteredVocabIds.filter((id) => id !== cardId),
                    };
                  }
                  return prev;
                })
              }
            />
          )}
        </div>
      </main>

      <UpdateToast />
      {currentTab === 'dashboard' && !reviewAttempt && (
        <InstallBanner onOpenGuide={() => setInstallGuideOpen(true)} />
      )}
      <InstallGuideDialog
        open={installGuideOpen}
        onClose={() => setInstallGuideOpen(false)}
        signedIn={cloudUser !== null}
        onSignInGoogle={handleSignInGoogle}
      />

      <DraftConflictDialog
        draft={pendingSession ? savedDraft : null}
        nextLabel={pendingSession?.label ?? ''}
        onResume={handleResumeSavedDraft}
        onReplace={() => {
          if (!pendingSession) return;
          handleDiscardSavedDraft();
          launchSession(pendingSession);
        }}
        onCancel={() => setPendingSession(null)}
      />

      <SettingsDialog
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        appState={appState}
        onUpdateSettings={updateSettings}
        onImportState={(nextState) => {
          setAppState(nextState);
          applyColorScheme(nextState.settings.theme);
        }}
        onResetAll={() => {
          const fresh = createInitialAppState();
          setAppState(fresh);
          applyColorScheme(fresh.settings.theme);
        }}
        cloudUser={cloudUser}
        cloudSyncStatus={cloudSyncStatus}
        cloudError={cloudError}
        lastSyncedAt={lastSyncedAt}
        onSignInGoogle={handleSignInGoogle}
        onSignOutCloud={handleSignOutCloud}
        onManualSync={handleManualSync}
      />
    </div>
  );
}

interface WrapperProps {
  session: ActiveSessionConfig;
  initialDraft?: SessionDraft | null;
  settings: UserSettings;
  questionMap: Map<string, Question>;
  groupMap: Map<string, QuestionGroup>;
  onExit: (discardDraft: boolean) => void;
  onCompleteWithStateUpdate: (
    attempt: TestAttempt,
    updater: (prev: Record<string, MistakeRecord>) => Record<string, MistakeRecord>
  ) => void;
  onRecordPracticeMistake: (questionId: string, isWrong: boolean, flagged: boolean, choice?: number) => void;
  onAskAi: (questionId: string) => void;
  onUpdateImportedAudio?: (examId: string, audioMediaId: string, audioFileName: string) => void;
}

const TestRunnerWithMistakeSync: React.FC<WrapperProps> = ({
  session,
  initialDraft,
  settings,
  questionMap,
  groupMap,
  onExit,
  onCompleteWithStateUpdate,
  onRecordPracticeMistake,
  onAskAi,
  onUpdateImportedAudio,
}) => {
  const handleComplete = (attempt: TestAttempt) => {
    onCompleteWithStateUpdate(attempt, (prevMistakes) => {
      const next = { ...prevMistakes };
      const now = attempt.completedAt;

      for (const qId of attempt.questionIds) {
        const q = questionMap.get(qId);
        if (!q) continue;
        const chosen = attempt.answers[qId];
        const isFlagged = attempt.flaggedIds.includes(qId);
        const isPractice = attempt.mode === 'practice';
        // Bài luyện nộp giữa chừng: câu chưa làm không phải là câu sai.
        if (isPractice && chosen === undefined && !isFlagged) continue;
        const isWrong = isPractice
          ? chosen !== undefined && chosen !== q.correctIndex
          : chosen !== q.correctIndex;
        // Bài luyện đã ghi lỗi ngay lúc chọn đáp án, nên khi nộp không cộng thêm lần nữa.
        const alreadyCounted = isPractice && isWrong && Boolean(next[qId]?.wrongCount);

        if (isWrong || isFlagged) {
          const existing = next[qId];
          next[qId] = {
            questionId: qId,
            wrongCount: (existing?.wrongCount ?? 0) + (isWrong && !alreadyCounted ? 1 : 0),
            lastWrongAt: isWrong || !existing ? now : existing.lastWrongAt,
            flagged: Boolean(existing?.flagged || isFlagged),
            mastered: isWrong ? false : existing?.mastered ?? false,
            lastChoice: isWrong ? chosen : existing?.lastChoice,
          };
        } else if (session.sourceType === 'mistakes' && next[qId]) {
          // Answered right during mistake drill -> mark mastered!
          next[qId] = {
            ...next[qId],
            mastered: true,
          };
        }
      }
      return next;
    });
  };

  return (
    <TestRunnerView
      session={session}
      initialDraft={initialDraft}
      settings={settings}
      questionMap={questionMap}
      groupMap={groupMap}
      onExit={onExit}
      onComplete={handleComplete}
      onRecordPracticeMistake={onRecordPracticeMistake}
      onAskAi={onAskAi}
      onUpdateImportedAudio={onUpdateImportedAudio}
    />
  );
};

export default App;
