import { VOCAB_CARDS } from '../data/vocabulary';
import type { MistakeRecord, Question, QuestionGroup, VocabCard } from '../types/toeic';

export const MISTAKE_VOCAB_CATEGORY: VocabCard['category'] = 'Từ câu làm sai';

export interface MistakeVocabDeck {
  /** Thẻ mới sinh từ keyVocab của câu làm sai (không trùng bộ 60 từ có sẵn). */
  extraCards: VocabCard[];
  /** Id mọi thẻ thuộc bộ "Từ câu làm sai" (gồm cả thẻ có sẵn trùng từ). */
  mistakeCardIds: Set<string>;
}

function normalizeTerm(term: string): string {
  return term.trim().toLowerCase().replace(/\s+/g, ' ');
}

function slug(term: string): string {
  return normalizeTerm(term)
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .slice(0, 60);
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Tìm một câu tiếng Anh có chứa từ (ưu tiên câu trong chính đề bài/transcript/văn bản). */
function findExampleSentence(term: string, question: Question, group?: QuestionGroup): string | undefined {
  const sources: string[] = [
    question.prompt,
    ...question.options,
    ...(question.audioLines ?? []).map((l) => l.text.replace(/^[A-D]:\s*/, '')),
    ...(group?.audioLines ?? []).map((l) => l.text),
    ...(group?.documents ?? []).flatMap((d) => d.paragraphs),
  ];
  // Khớp cả dạng chia (rearrange -> rearranging) bằng cách so phần gốc của từ cuối.
  const words = normalizeTerm(term).split(' ');
  const last = words[words.length - 1];
  const stem = last.length > 4 ? last.slice(0, Math.max(4, last.length - 2)) : last;
  const pattern = new RegExp(
    `\\b${[...words.slice(0, -1).map(escapeRegExp), `${escapeRegExp(stem)}\\w*`].join('\\s+')}`,
    'i'
  );
  for (const text of sources) {
    if (!text) continue;
    const sentences = text.split(/(?<=[.!?])\s+/);
    // Bỏ qua phương án chỉ gồm đúng từ đó (vd. Part 5 "considerably") vì không phải câu ví dụ.
    const hit = sentences.find((s) => pattern.test(s) && s.trim().length > term.length + 12);
    if (hit) return hit.trim().replace(/^"|"$/g, '');
  }
  return undefined;
}

/**
 * Dựng bộ thẻ "Từ câu làm sai" từ Sổ tay lỗi sai: lấy keyVocab của các câu chưa nắm vững
 * (câu mới sai gần đây đứng trước). Thẻ có id ổn định theo từ nên lịch ôn SRS được giữ lại.
 */
export function buildMistakeVocabDeck(
  mistakes: Record<string, MistakeRecord>,
  questionMap: Map<string, Question>,
  groupMap?: Map<string, QuestionGroup>
): MistakeVocabDeck {
  const baseByTerm = new Map(VOCAB_CARDS.map((c) => [normalizeTerm(c.term), c]));
  const extraByTerm = new Map<string, VocabCard>();
  const mistakeCardIds = new Set<string>();

  const records = Object.values(mistakes)
    .filter((r) => !r.mastered && r.wrongCount > 0)
    .sort((a, b) => (b.lastWrongAt || '').localeCompare(a.lastWrongAt || ''));

  for (const rec of records) {
    const q = questionMap.get(rec.questionId);
    if (!q?.keyVocab) continue;
    const group = q.groupId ? groupMap?.get(q.groupId) : undefined;
    for (const kv of q.keyVocab) {
      const key = normalizeTerm(kv.term);
      if (!key || !kv.meaningVi) continue;
      const base = baseByTerm.get(key);
      if (base) {
        mistakeCardIds.add(base.id);
        continue;
      }
      if (extraByTerm.has(key)) continue;
      const card: VocabCard = {
        id: `mv-${slug(kv.term)}`,
        category: MISTAKE_VOCAB_CATEGORY,
        term: kv.term.trim(),
        ipa: '',
        pos: '',
        meaningVi: kv.meaningVi.trim(),
        exampleEn: findExampleSentence(kv.term, q, group) ?? q.prompt,
        exampleVi: '',
        toeicTipVi: `Gặp ở Part ${q.part} trong một câu bạn làm sai (bẫy ${q.trapType}). ${q.trapNoteVi}`,
      };
      extraByTerm.set(key, card);
      mistakeCardIds.add(card.id);
    }
  }

  return { extraCards: [...extraByTerm.values()], mistakeCardIds };
}
