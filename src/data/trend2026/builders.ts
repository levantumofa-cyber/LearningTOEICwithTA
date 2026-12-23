import type {
  AudioLine,
  GraphicTable,
  KeyVocabItem,
  Question,
  QuestionGroup,
  QuestionTestId,
  ReadingDocument,
  SpeakerRole,
  ToeicPart,
  TrapType,
} from '../../types/toeic';
import { permutationFor } from '../../utils/answerBalance';

/**
 * Hàm dựng gọn cho bộ "Đề Xu Hướng 2026".
 *
 * Toàn bộ nội dung đề là nguyên bản (tự soạn), chỉ bám theo CẤU TRÚC và XU HƯỚNG
 * ra đề TOEIC L&R hiện hành: 200 câu, đánh số 1–200 như đề thật. Phương án được
 * viết với đáp án đúng ở vị trí bất kỳ; mockTests.ts sẽ xáo cố định qua balanceBank.
 */

export type Accent = 'US' | 'UK' | 'AU';
export type Sp = 'N' | 'M' | 'W' | 'M2' | 'W2';

const SPEAKER: Record<Sp, SpeakerRole> = {
  N: 'Narrator',
  M: 'Man',
  W: 'Woman',
  M2: 'Man 2',
  W2: 'Woman 2',
};

type Vocab = [term: string, meaningVi: string];

function vocab(list?: Vocab[]): KeyVocabItem[] | undefined {
  return list?.map(([term, meaningVi]) => ({ term, meaningVi }));
}

export interface TrendTest {
  testId: QuestionTestId;
  prefix: string;
}

function qid(t: TrendTest, part: ToeicPart, n: number): string {
  return `${t.prefix}-p${part}-${n}`;
}

function gid(t: TrendTest, first: number): string {
  return `${t.prefix}-g${first}`;
}

const LETTERS = ['A', 'B', 'C', 'D'];

// ---------------- Part 1 ----------------

export interface P1Spec {
  n: number;
  scene: string;
  accent: Accent;
  voice?: 'M' | 'W';
  opts: string[];
  ok: number;
  vi: string;
  trap: TrapType;
  note: string;
  vocab?: Vocab[];
}

export function part1(t: TrendTest, s: P1Spec): Question {
  const role = SPEAKER[s.voice ?? 'M'];
  return {
    id: qid(t, 1, s.n),
    testId: t.testId,
    part: 1,
    number: s.n,
    sceneId: s.scene,
    audioLines: [
      { speaker: 'Narrator', accent: s.accent, text: `Number ${s.n}. Look at the picture marked number ${s.n} in your test book.` },
      ...s.opts.map((o, i) => ({ speaker: role, accent: s.accent, text: `${LETTERS[i]}: ${o}` })),
    ],
    prompt: 'Nghe 4 câu mô tả (A–D) và chọn câu miêu tả đúng nhất bức tranh.',
    options: s.opts,
    correctIndex: s.ok,
    explanationVi: s.vi,
    trapType: s.trap,
    trapNoteVi: s.note,
    keyVocab: vocab(s.vocab),
  };
}

// ---------------- Part 2 ----------------

export interface P2Spec {
  n: number;
  /** Giọng người hỏi / người đáp, ví dụ ['W','UK','M','US'] */
  v: [Sp, Accent, Sp, Accent];
  q: string;
  opts: [string, string, string];
  ok: number;
  vi: string;
  trap: TrapType;
  note: string;
  vocab?: Vocab[];
}

export function part2(t: TrendTest, s: P2Spec): Question {
  const [qs, qa, as, aa] = s.v;
  return {
    id: qid(t, 2, s.n),
    testId: t.testId,
    part: 2,
    number: s.n,
    audioLines: [
      { speaker: 'Narrator', accent: qa, text: `Number ${s.n}.` },
      { speaker: SPEAKER[qs], accent: qa, text: s.q },
      ...s.opts.map((o, i) => ({ speaker: SPEAKER[as], accent: aa, text: `${LETTERS[i]}: ${o}` })),
    ],
    prompt: 'Nghe câu hỏi và 3 phương án phản hồi (A–C), chọn đáp án tự nhiên nhất.',
    options: s.opts,
    correctIndex: s.ok,
    explanationVi: s.vi,
    trapType: s.trap,
    trapNoteVi: s.note,
    keyVocab: vocab(s.vocab),
  };
}

// ---------------- Câu hỏi trong nhóm (Part 3, 4, 6, 7) ----------------

export interface GQ {
  q: string;
  opts: string[];
  ok: number;
  vi: string;
  trap: TrapType;
  note: string;
  vocab?: Vocab[];
}

function groupQuestions(
  t: TrendTest,
  part: ToeicPart,
  first: number,
  groupId: string,
  qs: GQ[]
): Question[] {
  return qs.map((g, i) => ({
    id: qid(t, part, first + i),
    testId: t.testId,
    part,
    number: first + i,
    groupId,
    // Part 6 dùng câu dẫn chuẩn của app (giống các đề có sẵn), số câu khớp chỗ trống [N].
    prompt:
      part === 6
        ? g.trap === 'Sentence Insertion'
          ? `Chọn câu phù hợp nhất để điền vào chỗ trống [${first + i}].`
          : `Chọn đáp án đúng điền vào chỗ trống [${first + i}].`
        : g.q,
    options: g.opts,
    correctIndex: g.ok,
    explanationVi: g.vi,
    trapType: g.trap,
    trapNoteVi: g.note,
    keyVocab: vocab(g.vocab),
  }));
}

export interface Built {
  groups: QuestionGroup[];
  questions: Question[];
}

export function merge(...parts: Built[]): Built {
  return {
    groups: parts.flatMap((p) => p.groups),
    questions: parts.flatMap((p) => p.questions),
  };
}

// ---------------- Part 3 / Part 4 ----------------

export interface TalkSpec {
  first: number;
  title: string;
  contextVi: string;
  /** Câu dẫn của Narrator, ví dụ 'conversation' hoặc 'conversation with three speakers' */
  intro: string;
  accents: Partial<Record<Sp, Accent>>;
  lines: [Sp, string][];
  graphic?: GraphicTable;
  qs: GQ[];
}

function buildLines(spec: TalkSpec): AudioLine[] {
  const last = spec.first + spec.qs.length - 1;
  const narrAccent = spec.accents.N ?? 'US';
  return [
    {
      speaker: 'Narrator',
      accent: narrAccent,
      text: `Questions ${spec.first} through ${last} refer to the following ${spec.intro}.`,
    },
    ...spec.lines.map(([sp, text]) => ({
      speaker: SPEAKER[sp],
      accent: spec.accents[sp] ?? 'US',
      text,
    })),
  ];
}

export function talk(t: TrendTest, part: 3 | 4, spec: TalkSpec): Built {
  const id = gid(t, spec.first);
  const questions = groupQuestions(t, part, spec.first, id, spec.qs);
  return {
    groups: [
      {
        id,
        testId: t.testId,
        part,
        title: spec.title,
        contextVi: spec.contextVi,
        audioLines: buildLines(spec),
        graphic: spec.graphic,
        questionIds: questions.map((q) => q.id),
      },
    ],
    questions,
  };
}

// ---------------- Part 5 ----------------

export interface P5Spec {
  n: number;
  s: string;
  opts: [string, string, string, string];
  ok: number;
  vi: string;
  trap: TrapType;
  note: string;
  vocab?: Vocab[];
}

export function part5(t: TrendTest, s: P5Spec): Question {
  return {
    id: qid(t, 5, s.n),
    testId: t.testId,
    part: 5,
    number: s.n,
    prompt: s.s,
    options: s.opts,
    correctIndex: s.ok,
    explanationVi: s.vi,
    trapType: s.trap,
    trapNoteVi: s.note,
    keyVocab: vocab(s.vocab),
  };
}

// ---------------- Part 6 / Part 7 ----------------

export interface DocSpec {
  type: ReadingDocument['docType'];
  title: string;
  meta?: string[];
  paragraphs: string[];
}

export interface ReadSpec {
  first: number;
  title: string;
  contextVi?: string;
  docs: DocSpec[];
  qs: GQ[];
}

export function reading(t: TrendTest, part: 6 | 7, spec: ReadSpec): Built {
  const id = gid(t, spec.first);
  const questions = groupQuestions(t, part, spec.first, id, spec.qs);
  return {
    groups: [
      {
        id,
        testId: t.testId,
        part,
        title: spec.title,
        contextVi: spec.contextVi,
        documents: spec.docs.map((d, i) => ({
          id: `${id}-doc-${i + 1}`,
          docType: d.type,
          title: d.title,
          meta: d.meta,
          paragraphs: d.paragraphs,
        })),
        questionIds: questions.map((q) => q.id),
      },
    ],
    questions,
  };
}

/** Phương án chuẩn của câu hỏi chèn câu Part 7 (giữ nguyên thứ tự, không xáo). */
export const INSERT_POSITIONS = ['[1]', '[2]', '[3]', '[4]'];

/**
 * Sắp đáp án đúng chia đều A/B/C/D trong TỪNG Part như đề thật.
 *
 * mockTests.ts luôn xáo phương án cố định theo id (balanceBank). Hàm này đặt trước
 * đáp án đúng vào đúng vị trí nguồn để SAU khi xáo nó rơi vào chữ cái mục tiêu; chữ
 * cái mục tiêu lấy từ một dãy cân bằng (mỗi chữ xuất hiện gần bằng nhau) được trộn cố định.
 * Câu chèn vị trí [1]–[4] không bị xáo nên giữ nguyên.
 */
export function arrangeAnswerKey(questions: Question[], seed: string): Question[] {
  const result = new Map<string, Question>();
  const parts = [...new Set(questions.map((q) => q.part))];
  for (const part of parts) {
    const list = questions
      .filter((q) => q.part === part && !q.options.every((o, i) => o === `[${i + 1}]`))
      .sort((a, b) => a.number - b.number);
    if (list.length === 0) continue;
    const n = list[0].options.length;
    const base = list.map((_, i) => i % n);
    const order = permutationFor(`${seed}-part-${part}`, list.length);
    list.forEach((q, i) => {
      const target = base[order[i]];
      const src = permutationFor(q.id, q.options.length)[target];
      const options = [...q.options];
      [options[q.correctIndex], options[src]] = [options[src], options[q.correctIndex]];
      const next: Question = { ...q, options, correctIndex: src };
      if (q.audioLines && (q.part === 1 || q.part === 2)) {
        let k = 0;
        next.audioLines = q.audioLines.map((line) =>
          /^[A-D]:/.test(line.text) ? { ...line, text: `${LETTERS[k]}: ${options[k++]}` } : line
        );
      }
      result.set(q.id, next);
    });
  }
  return questions.map((q) => result.get(q.id) ?? q);
}
