import type { Question, SessionDraft, TestAttempt } from '../types/toeic';

/**
 * Cân bằng vị trí đáp án đúng (A/B/C/D).
 *
 * Ngân hàng câu hỏi gốc dồn đáp án đúng vào A/B (chỉ ~2% là D), nên đoán A/B cũng
 * được điểm cao. Mỗi câu được hoán vị phương án theo một thứ tự CỐ ĐỊNH sinh từ id
 * (luôn giống nhau giữa các lần tải trang và các thiết bị), đồng thời cập nhật:
 * - options + correctIndex
 * - nhãn "A:/B:/C:/D:" trong audioLines (giọng đọc Part 1–2)
 * - chữ cái đáp án nhắc tới trong explanationVi / trapNoteVi
 *
 * KHÔNG dùng cho đề ETS tự nhập: file MP3 thật đọc phương án theo thứ tự cố định.
 */

/** Phiên bản thứ tự đáp án. Bài làm / nháp lưu trước phiên bản này cần chuyển đổi. */
export const ANSWER_ORDER_VERSION = 2;

const LETTERS = ['A', 'B', 'C', 'D'];

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function xorshift(seed: number): () => number {
  let s = seed || 1;
  return () => {
    s ^= s << 13;
    s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5;
    s >>>= 0;
    return s / 4294967296;
  };
}

/** perm[newIndex] = oldIndex */
export function permutationFor(id: string, n: number): number[] {
  const rand = xorshift(hash(id));
  const p = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  return p;
}

// Một chữ cái A–D đứng riêng (không thuộc từ khác, không phải "A.M.", "8°C"...)
const LET = "(?<![\\p{L}\\p{N}'’&°-])[A-D](?![\\p{L}\\p{N}'’°-]|\\.M\\.)";
// Danh sách chữ cái: "B", "B, C", "B, C, D", "B và C", "B/C"
const LIST = `${LET}(?:\\s*(?:,|và|/)\\s*${LET})*`;
const KW = '(?:[Đđ]áp án|[Pp]hương án|[Cc]âu|[Cc]ác câu|[Ll]oại|[Cc]họn|với|[Bb]ẫy|ở|->)';
const PATTERNS = [
  new RegExp(`(${KW}\\s+)(${LIST})`, 'gu'), // "Câu B", "đáp án C", "loại A", "ở D"
  new RegExp(`(\\((?:loại\\s+)?)(${LIST})(?=\\))`, 'gu'), // "(A)", "(loại B)", "(B, C)"
  new RegExp(`((?:^|[.;!?),]\\s+))(${LIST})(?=\\s+\\p{Ll})`, 'gu'), // đầu câu: "B lặp từ…"
];
const LET_RE = new RegExp(LET, 'gu');
const MARK = '\u0000';

function remapLetters(text: string | undefined, oldToNew: number[]): string | undefined {
  if (!text) return text;
  let out = text;
  for (const re of PATTERNS) {
    out = out.replace(re, (_m, pre: string, list: string) =>
      pre + list.replace(LET_RE, (ch) => MARK + LETTERS[oldToNew[LETTERS.indexOf(ch)]])
    );
  }
  return out.split(MARK).join('');
}

/** Câu chèn vị trí Part 7 ("[1]", "[2]", "[3]", "[4]") giữ nguyên thứ tự như đề thật. */
function isPositionInsertion(q: Question): boolean {
  return q.options.length === 4 && q.options.every((o, i) => o === `[${i + 1}]`);
}

export function balanceQuestion(q: Question): Question {
  const n = q.options.length;
  if (n < 3 || n > 4) return q;
  if (isPositionInsertion(q)) return q;
  const perm = permutationFor(q.id, n);
  const oldToNew: number[] = [];
  perm.forEach((oldIdx, newIdx) => {
    oldToNew[oldIdx] = newIdx;
  });

  const next: Question = {
    ...q,
    options: perm.map((i) => q.options[i]),
    correctIndex: oldToNew[q.correctIndex] ?? q.correctIndex,
    explanationVi: remapLetters(q.explanationVi, oldToNew) ?? q.explanationVi,
    trapNoteVi: remapLetters(q.trapNoteVi, oldToNew) ?? q.trapNoteVi,
  };

  if (Array.isArray(q.audioLines)) {
    const optionLines = q.audioLines.filter((a) => /^[A-D]:/.test(a.text));
    if (optionLines.length === n) {
      const byOld = new Map(optionLines.map((a) => [LETTERS.indexOf(a.text[0]), a]));
      const intro = q.audioLines.filter((a) => !/^[A-D]:/.test(a.text));
      next.audioLines = [
        ...intro,
        ...perm.map((oldIdx, newIdx) => {
          const line = byOld.get(oldIdx)!;
          return { ...line, text: LETTERS[newIdx] + line.text.slice(1) };
        }),
      ];
    }
  }
  return next;
}

export function balanceBank(questions: Question[]): Question[] {
  return questions.map(balanceQuestion);
}

// ---- Chuyển đổi bài làm cũ (lưu chỉ số phương án theo thứ tự cũ) ----

type OptionCountLookup = (questionId: string) => number | undefined;

function remapAnswer(qid: string, ans: number, optionCount: OptionCountLookup): number {
  const n = optionCount(qid);
  if (!n || ans < 0 || ans >= n) return ans;
  return permutationFor(qid, n).indexOf(ans);
}

export function migrateAttempt(attempt: TestAttempt, optionCount: OptionCountLookup): TestAttempt {
  if ((attempt.answerOrderVersion ?? 1) >= ANSWER_ORDER_VERSION) return attempt;
  const answers: Record<string, number> = {};
  for (const [qid, ans] of Object.entries(attempt.answers ?? {})) {
    answers[qid] = typeof ans === 'number' ? remapAnswer(qid, ans, optionCount) : ans;
  }
  return { ...attempt, answers, answerOrderVersion: ANSWER_ORDER_VERSION };
}

export function migrateDraft(draft: SessionDraft, optionCount: OptionCountLookup): SessionDraft {
  if ((draft.answerOrderVersion ?? 1) >= ANSWER_ORDER_VERSION) return draft;
  // Đề ETS tự nhập không bị xáo nên giữ nguyên.
  if (draft.session.importedExamId) return { ...draft, answerOrderVersion: ANSWER_ORDER_VERSION };
  const answers: Record<string, number> = {};
  for (const [qid, ans] of Object.entries(draft.answers ?? {})) {
    answers[qid] = typeof ans === 'number' ? remapAnswer(qid, ans, optionCount) : ans;
  }
  const eliminated: Record<string, number[]> = {};
  for (const [qid, list] of Object.entries(draft.eliminated ?? {})) {
    eliminated[qid] = Array.isArray(list) ? list.map((i) => remapAnswer(qid, i, optionCount)) : list;
  }
  return { ...draft, answers, eliminated, answerOrderVersion: ANSWER_ORDER_VERSION };
}
