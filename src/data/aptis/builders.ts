import type { AudioLine } from '../../types/toeic';
import type { ObjectiveItem, ObjectivePage, ObjectiveSet } from '../../types/aptis';

/** Câu trắc nghiệm viết gọn: đáp án đúng luôn đứng ngay sau câu hỏi, máy tự xáo thứ tự. */
type Choice3 = [prompt: string, correct: string, wrong1: string, wrong2: string, whyVi: string];
type Choice4 = [prompt: string, correct: string, wrong1: string, wrong2: string, wrong3: string, whyVi: string];
type Match = [prompt: string, answer: string, whyVi: string];

type VocabKind = 'synonym' | 'definition' | 'sentence' | 'pair';

export interface RawSet {
  id: string;
  title: string;
  grammar: Choice3[];
  vocab: { kind: VocabKind; rows: Match[]; extra: string[] }[];
  readingPeople: { topicVi: string; people: { name: string; text: string }[]; statements: Match[] };
  readingHeadings: { title: string; paragraphs: [text: string, heading: string, whyVi: string][]; extra: string };
  readingGaps: { title: string; text: string; gaps: Gap[] };
  readingTwoTexts: { topicVi: string; passages: { title: string; text: string }[]; gaps: Gap[] };
  listenShort: { contextVi: string; lines: AudioLine[]; q: Choice4 }[];
  listenTalks: { contextVi: string; lines: AudioLine[]; qs: [Choice3, Choice3] }[];
  listenOpinions: { contextVi: string; lines: AudioLine[]; statements: [text: string, who: 'Man' | 'Woman' | 'Both', whyVi: string][] };
  listenTables: { contextVi: string; title: string; lines: AudioLine[]; rows: Choice3[] }[];
}
type Gap = [correct: string, wrong1: string, wrong2: string, whyVi: string];

/** Xáo cố định theo id: mỗi lần mở app thứ tự vẫn như cũ, nên bài làm dở không bị lệch đáp án. */
function seededShuffle<T>(list: T[], seed: string): T[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const next = () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Vị trí đáp án đúng chia đều cho A, B, C (D) trong cả nhóm câu, để không đoán mò theo vị trí được. */
function choices(rows: { id: string; prompt: string; options: string[]; whyVi: string }[], seed: string): ObjectiveItem[] {
  const spots = seededShuffle(rows.map((r, i) => i % r.options.length), seed);
  return rows.map(({ id, prompt, options, whyVi }, i) => {
    const [correct, ...wrong] = options;
    const list = seededShuffle(wrong, id);
    list.splice(spots[i], 0, correct);
    return { id, prompt, options: list, answer: spots[i], whyVi };
  });
}

const byAlphabet = (a: string, b: string) => a.localeCompare(b, 'en');

const VOCAB_TEXT: Record<VocabKind, { title: string; instruction: string }> = {
  synonym: { title: 'Từ gần nghĩa', instruction: 'Chọn từ gần nghĩa nhất với mỗi từ bên trái. Có 5 từ thừa.' },
  definition: { title: 'Định nghĩa', instruction: 'Chọn từ khớp với mỗi định nghĩa. Có 5 từ thừa.' },
  sentence: { title: 'Hoàn thành câu', instruction: 'Chọn từ điền vào mỗi câu. Có 5 từ thừa.' },
  pair: { title: 'Cặp từ đi với nhau', instruction: 'Chọn từ hay đi ngay sau mỗi từ bên trái. Có 5 từ thừa.' },
};

const GRAMMAR_PER_PAGE = 5;

export function buildSet(raw: RawSet): ObjectiveSet {
  const { id } = raw;
  const grammarItems = choices(
    raw.grammar.map(([prompt, a, b, c, whyVi], i) => ({ id: `${id}-g${i + 1}`, prompt, options: [a, b, c], whyVi })),
    `${id}-g`
  );
  const core: ObjectivePage[] = [];
  for (let i = 0; i < grammarItems.length; i += GRAMMAR_PER_PAGE) {
    const no = i / GRAMMAR_PER_PAGE + 1;
    core.push({
      id: `${id}-gp${no}`,
      part: 1,
      kind: 'choice',
      titleVi: `Ngữ pháp, trang ${no}/${Math.ceil(grammarItems.length / GRAMMAR_PER_PAGE)}`,
      instructionVi: 'Chọn phương án đúng để hoàn thành câu.',
      items: grammarItems.slice(i, i + GRAMMAR_PER_PAGE),
    });
  }
  raw.vocab.forEach((v, vi) => {
    const options = [...v.rows.map((r) => r[1]), ...v.extra].sort(byAlphabet);
    core.push({
      id: `${id}-vp${vi + 1}`,
      part: 2,
      kind: 'match',
      titleVi: `Từ vựng ${vi + 1}/${raw.vocab.length}: ${VOCAB_TEXT[v.kind].title.toLowerCase()}`,
      instructionVi: VOCAB_TEXT[v.kind].instruction,
      items: v.rows.map(([prompt, answer, whyVi], i) => ({
        id: `${id}-v${vi + 1}-${i + 1}`,
        prompt,
        options,
        answer: options.indexOf(answer),
        whyVi,
      })),
    });
  });

  const names = raw.readingPeople.people.map((p) => p.name);
  const headingRows = raw.readingHeadings.paragraphs;
  const headings = seededShuffle([...headingRows.map((p) => p[1]), raw.readingHeadings.extra], `${id}-headings`);
  const gapItems = (prefix: string, gaps: Gap[]) =>
    choices(
      gaps.map(([a, b, c, whyVi], i) => ({ id: `${id}-${prefix}${i + 1}`, prompt: `Chỗ trống ${i + 1}`, options: [a, b, c], whyVi })),
      `${id}-${prefix}`
    );

  const reading: ObjectivePage[] = [
    {
      id: `${id}-r1`,
      part: 1,
      kind: 'people',
      titleVi: `Phần 1: ${raw.readingPeople.topicVi}`,
      instructionVi: 'Đọc ý kiến của bốn người, rồi chọn người ứng với mỗi câu. Một người có thể được chọn nhiều lần.',
      people: raw.readingPeople.people,
      items: raw.readingPeople.statements.map(([prompt, who, whyVi], i) => ({
        id: `${id}-r1-${i + 1}`,
        prompt,
        options: names,
        answer: names.indexOf(who),
        whyVi,
      })),
    },
    {
      id: `${id}-r2`,
      part: 2,
      kind: 'headings',
      titleVi: `Phần 2: ${raw.readingHeadings.title}`,
      instructionVi: 'Chọn tiêu đề cho mỗi đoạn. Có một tiêu đề thừa.',
      paragraphs: headingRows.map((p) => p[0]),
      items: headingRows.map(([, heading, whyVi], i) => ({
        id: `${id}-r2-${i + 1}`,
        prompt: `Đoạn ${i + 1}`,
        options: headings,
        answer: headings.indexOf(heading),
        whyVi,
      })),
    },
    {
      id: `${id}-r3`,
      part: 3,
      kind: 'gaps',
      titleVi: `Phần 3: ${raw.readingGaps.title}`,
      instructionVi: 'Chọn từ điền vào mỗi chỗ trống. Đọc cả câu trước và câu sau.',
      passages: [{ title: raw.readingGaps.title, text: raw.readingGaps.text }],
      items: gapItems('r3-', raw.readingGaps.gaps),
    },
    {
      id: `${id}-r4`,
      part: 4,
      kind: 'gaps',
      titleVi: `Phần 4: ${raw.readingTwoTexts.topicVi}`,
      instructionVi: 'Hai bài cùng chủ đề của hai người viết. Chọn cụm từ hợp với lập luận của từng người.',
      passages: raw.readingTwoTexts.passages,
      items: gapItems('r4-', raw.readingTwoTexts.gaps),
    },
  ];

  const shortItems = choices(
    raw.listenShort.map(({ q: [prompt, a, b, c, d, whyVi] }, i) => ({ id: `${id}-l1-${i + 1}q`, prompt, options: [a, b, c, d], whyVi })),
    `${id}-l1`
  );
  const talkItems = choices(
    raw.listenTalks.flatMap((t, i) =>
      t.qs.map(([prompt, a, b, c, whyVi], q) => ({ id: `${id}-l2-${i + 1}q${q + 1}`, prompt, options: [a, b, c], whyVi }))
    ),
    `${id}-l2`
  );
  const tableItems = choices(
    raw.listenTables.flatMap((t, i) =>
      t.rows.map(([prompt, a, b, c, whyVi], q) => ({ id: `${id}-l4-${i + 1}q${q + 1}`, prompt, options: [a, b, c], whyVi }))
    ),
    `${id}-l4`
  );

  const listening: ObjectivePage[] = [
    ...raw.listenShort.map((s, i): ObjectivePage => ({
      id: `${id}-l1-${i + 1}`,
      part: 1,
      kind: 'listen-choice',
      titleVi: `Phần 1: đoạn ${i + 1}/${raw.listenShort.length}`,
      instructionVi: 'Nghe và chọn đáp án đúng. Được nghe hai lần.',
      audio: { lines: s.lines, plays: 2, contextVi: s.contextVi },
      items: [shortItems[i]],
    })),
    ...raw.listenTalks.map((t, i): ObjectivePage => ({
      id: `${id}-l2-${i + 1}`,
      part: 2,
      kind: 'listen-choice',
      titleVi: `Phần 2: bài nói ${i + 1}/${raw.listenTalks.length}`,
      instructionVi: 'Nghe một người nói và trả lời hai câu hỏi. Được nghe hai lần.',
      audio: { lines: t.lines, plays: 2, contextVi: t.contextVi },
      items: talkItems.slice(i * 2, i * 2 + 2),
    })),
    {
      id: `${id}-l3`,
      part: 3,
      kind: 'listen-match',
      titleVi: 'Phần 3: ai nói ý này?',
      instructionVi: 'Đọc trước sáu ý trong khoảng 20 giây, rồi nghe. Chọn người đàn ông, người phụ nữ hoặc cả hai. Đề thật chỉ cho nghe một lần.',
      audio: { lines: raw.listenOpinions.lines, plays: 1, contextVi: raw.listenOpinions.contextVi },
      items: raw.listenOpinions.statements.map(([prompt, who, whyVi], i) => ({
        id: `${id}-l3-${i + 1}`,
        prompt,
        options: ['Man', 'Woman', 'Both'],
        answer: ['Man', 'Woman', 'Both'].indexOf(who),
        whyVi,
      })),
    },
    ...raw.listenTables.map((t, i): ObjectivePage => ({
      id: `${id}-l4-${i + 1}`,
      part: 4,
      kind: 'listen-table',
      titleVi: `Phần 4: ${t.title}`,
      instructionVi: 'Hoàn thành bảng. Thông tin trong bài không theo thứ tự của bảng. Đề thật chỉ cho nghe một lần.',
      audio: { lines: t.lines, plays: 1, contextVi: t.contextVi },
      items: tableItems.slice(i * 4, i * 4 + 4),
    })),
  ];

  return { id, title: raw.title, core, reading, listening };
}

/* Rút gọn khi viết lời thoại: giọng Anh, giống đề thật. */
export const man = (text: string): AudioLine => ({ speaker: 'Man', accent: 'UK', text });
export const woman = (text: string): AudioLine => ({ speaker: 'Woman', accent: 'UK', text });
