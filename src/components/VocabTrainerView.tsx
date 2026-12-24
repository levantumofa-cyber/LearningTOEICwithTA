import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { VOCAB_CARDS, VOCAB_CATEGORIES } from '../data/vocabulary';
import type { AiConfig, SrsCardState, VocabCard } from '../types/toeic';
import { generateVocabAiDeepDive, hasActiveCloudAi } from '../utils/aiClient';
import { toeicSpeech } from '../utils/speech';
import { formatNextDueLabel, getDueVocabIds, isCardDue, isNewCard } from '../utils/srs';
import { RichText } from './RichText';
import { MISTAKE_VOCAB_CATEGORY } from '../utils/mistakeVocab';

type MasteryFilter = 'all' | 'due' | 'new' | 'learning' | 'mastered';

interface VocabTrainerViewProps {
  masteredVocabIds: string[];
  vocabSrs: Record<string, SrsCardState>;
  aiConfig: AiConfig;
  initialCategory?: string;
  /** Số thẻ mới nên học khi mở từ một ngày trong lộ trình. */
  newCardGoal?: number;
  onToggleMastered: (cardId: string, mastered: boolean) => void;
  onRateSrs: (cardId: string, quality: 1 | 2 | 3 | 4) => void;
  /** Thẻ sinh từ câu làm sai (không trùng bộ có sẵn). */
  mistakeExtraCards?: VocabCard[];
  /** Id mọi thẻ thuộc bộ "Từ câu làm sai". */
  mistakeCardIds?: Set<string>;
  /** Bộ thẻ riêng của lộ trình đang học; không có thì dùng bộ TOEIC. */
  deck?: VocabDeck;
}

export interface VocabDeck {
  title: string;
  subtitle: string;
  cards: VocabCard[];
  categories: readonly string[];
  tipLabel: string;
  accent: 'US' | 'UK';
}

const TOEIC_DECK: VocabDeck = {
  title: 'Từ Vựng Trọng Tâm TOEIC 800+',
  subtitle: `${VOCAB_CARDS.length} thẻ theo ${VOCAB_CATEGORIES.length} chủ đề hay gặp trong đề, có phát âm, câu ví dụ và cách dùng.`,
  cards: VOCAB_CARDS,
  categories: VOCAB_CATEGORIES,
  tipLabel: 'Bẫy & Cách dùng TOEIC',
  accent: 'US',
};

const NO_EXTRA_CARDS: VocabCard[] = [];
const NO_MISTAKE_IDS = new Set<string>();

export const VocabTrainerView: React.FC<VocabTrainerViewProps> = ({
  masteredVocabIds,
  vocabSrs,
  aiConfig,
  initialCategory,
  newCardGoal,
  onToggleMastered,
  onRateSrs,
  mistakeExtraCards = NO_EXTRA_CARDS,
  mistakeCardIds = NO_MISTAKE_IDS,
  deck = TOEIC_DECK,
}) => {
  const allCards = useMemo(() => [...deck.cards, ...mistakeExtraCards], [deck, mistakeExtraCards]);
  const inCategory = (c: VocabCard, cat: string) =>
    cat === 'all' || (cat === MISTAKE_VOCAB_CATEGORY ? mistakeCardIds.has(c.id) : c.category === cat);

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory ?? 'all');
  const [mode, setMode] = useState<'flashcards' | 'quiz'>('flashcards');
  // Mở từ một ngày trong lộ trình thì vào thẻ mới của nhóm trước; mở từ nơi khác thì ôn thẻ đến hạn trước.
  const pickFilter = (cat: string): MasteryFilter => {
    const cards = allCards.filter((c) => inCategory(c, cat));
    const hasNew = cards.some((c) => isNewCard(c, vocabSrs));
    const hasDue = cards.some((c) => isCardDue(c, vocabSrs));
    if (cat !== 'all' && hasNew) return 'new';
    if (hasDue) return 'due';
    return hasNew ? 'new' : 'all';
  };
  const [filterMastery, setFilterMastery] = useState<MasteryFilter>(() => pickFilter(initialCategory ?? 'all'));
  const [learnedNow, setLearnedNow] = useState(0);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [aiDeepDive, setAiDeepDive] = useState<{ cardId: string; text: string; provider: string } | null>(null);
  const [aiDeepBusy, setAiDeepBusy] = useState(false);

  // Quiz state
  const [quizDeck, setQuizDeck] = useState<{ card: VocabCard; options: string[]; correctIdx: number }[]>([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
      setFilterMastery(pickFilter(initialCategory));
      setLearnedNow(0);
      setCardIndex(0);
      setFlipped(false);
    }
    // Chỉ chọn lại bộ lọc khi đổi nhóm từ bên ngoài, không phải sau mỗi lần chấm thẻ.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCategory]);

  // Trên điện thoại hàng chủ đề phải cuộn ngang: kéo chủ đề đang chọn vào giữa để luôn nhìn thấy.
  const tabsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const list = tabsRef.current;
    const active = list?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (list && active) list.scrollLeft = active.offsetLeft - list.offsetLeft - (list.clientWidth - active.offsetWidth) / 2;
  }, [selectedCategory]);

  const dueIds = useMemo(
    () => getDueVocabIds(allCards.filter((c) => inCategory(c, selectedCategory)), vocabSrs),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [allCards, mistakeCardIds, selectedCategory, vocabSrs]
  );
  const newCount = useMemo(
    () => allCards.filter((c) => inCategory(c, selectedCategory) && isNewCard(c, vocabSrs)).length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [allCards, mistakeCardIds, selectedCategory, vocabSrs]
  );

  const filteredCards = useMemo(() => {
    return allCards.filter((c) => {
      if (!inCategory(c, selectedCategory)) return false;
      const isMastered = masteredVocabIds.includes(c.id);
      if (filterMastery === 'due' && !isCardDue(c, vocabSrs)) return false;
      if (filterMastery === 'new' && !isNewCard(c, vocabSrs)) return false;
      if (filterMastery === 'learning' && isMastered) return false;
      if (filterMastery === 'mastered' && !isMastered) return false;
      return true;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allCards, filterMastery, masteredVocabIds, mistakeCardIds, selectedCategory, vocabSrs]);

  const safeIndex = Math.min(cardIndex, Math.max(0, filteredCards.length - 1));
  const currentCard = filteredCards[safeIndex];

  const startQuiz = () => {
    const pool = allCards.filter((c) => inCategory(c, selectedCategory));
    // Hỏi thẻ đã học trước, thiếu mới lấy thêm thẻ chưa học.
    const shuffle = (cards: VocabCard[]) => [...cards].sort(() => Math.random() - 0.5);
    const isSeen = (c: VocabCard) => Boolean(vocabSrs[c.id]) || masteredVocabIds.includes(c.id);
    const shuffled = [...shuffle(pool.filter(isSeen)), ...shuffle(pool.filter((c) => !isSeen(c)))].slice(0, 10);

    const built = shuffled.map((target) => {
      const distractors = allCards
        .filter((c) => c.id !== target.id && c.meaningVi !== target.meaningVi)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map((c) => c.meaningVi);
      const allOptions = [target.meaningVi, ...distractors].sort(() => Math.random() - 0.5);
      return {
        card: target,
        options: allOptions,
        correctIdx: allOptions.indexOf(target.meaningVi),
      };
    });

    setQuizDeck(built);
    setQuizIndex(0);
    setQuizAnswers({});
    setMode('quiz');
  };

  const masteredCount = allCards.filter((c) => masteredVocabIds.includes(c.id)).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">{deck.title}</h1>
          <p className="page-subtitle">
            {deck.subtitle}
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
          <span className="badge badge-success mono-num">Đã thuộc {masteredCount}/{allCards.length}</span>
          {mode === 'flashcards' ? (
            <button type="button" className="btn btn-primary btn-sm" onClick={startQuiz}>
              <HelpCircle size={15} />
              Trắc nghiệm nhanh 10 câu
            </button>
          ) : (
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setMode('flashcards')}>
              Quay lại Flashcards
            </button>
          )}
        </div>
      </div>

      {/* Accessible Category Tabs */}
      <div ref={tabsRef} className="tablist vocab-topics" role="tablist" aria-label="Chủ đề từ vựng">
        <button
          type="button"
          role="tab"
          className="tab-btn"
          aria-selected={selectedCategory === 'all'}
          onClick={() => {
            setSelectedCategory('all');
            setCardIndex(0);
            setFlipped(false);
          }}
        >
          Tất cả ({allCards.length})
        </button>
        {mistakeCardIds.size > 0 && (
          <button
            type="button"
            role="tab"
            className="tab-btn"
            aria-selected={selectedCategory === MISTAKE_VOCAB_CATEGORY}
            onClick={() => {
              setSelectedCategory(MISTAKE_VOCAB_CATEGORY);
              setCardIndex(0);
              setFlipped(false);
            }}
          >
            Từ câu làm sai ({mistakeCardIds.size})
          </button>
        )}
        {deck.categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            className="tab-btn"
            aria-selected={selectedCategory === cat}
            onClick={() => {
              setSelectedCategory(cat);
              setCardIndex(0);
              setFlipped(false);
            }}
          >
            {cat.replace(/^C1: /, '')}
          </button>
        ))}
      </div>

      {mode === 'flashcards' ? (
        <>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem' }}>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              {(
                [
                  { id: 'all', label: 'Tất cả thẻ' },
                  { id: 'due', label: `Cần ôn hôm nay (${dueIds.length})` },
                  { id: 'new', label: `Thẻ mới (${newCount})` },
                  { id: 'learning', label: 'Chưa thuộc' },
                  { id: 'mastered', label: 'Đã thuộc' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`btn btn-sm ${filterMastery === f.id ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => {
                    setFilterMastery(f.id);
                    setCardIndex(0);
                    setFlipped(false);
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <span className="mono-num" style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              {filteredCards.length > 0 ? `Thẻ ${safeIndex + 1} / ${filteredCards.length}` : '0 thẻ'}
            </span>
          </div>

          {filterMastery === 'new' && learnedNow > 0 && (
            <p role="status" style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {newCardGoal && learnedNow >= newCardGoal ? (
                <>Đã học <strong className="mono-num">{learnedNow}</strong> thẻ mới, đủ phần của ngày này. Bạn có thể dừng ở đây.</>
              ) : (
                <>
                  Đã học <strong className="mono-num">{newCardGoal ? `${learnedNow}/${newCardGoal}` : learnedNow}</strong> thẻ mới.
                </>
              )}
            </p>
          )}

          {!currentCard ? (
            <div className="surface-card section-card" style={{ textAlign: 'center', padding: '2rem' }}>
              <p style={{ color: 'var(--text-secondary)' }}>
                {filterMastery === 'new'
                  ? 'Nhóm này không còn thẻ mới.'
                  : filterMastery === 'due'
                    ? 'Chưa có thẻ nào tới lịch ôn.'
                    : 'Không có thẻ nào khớp bộ lọc hiện tại.'}
              </p>
              {((filterMastery === 'new' && dueIds.length > 0) || (filterMastery === 'due' && newCount > 0)) && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ marginBlockStart: '0.75rem' }}
                  onClick={() => {
                    setFilterMastery(filterMastery === 'new' ? 'due' : 'new');
                    setCardIndex(0);
                    setFlipped(false);
                  }}
                >
                  {filterMastery === 'new' ? `Ôn ${dueIds.length} thẻ đến hạn` : `Học thẻ mới (${newCount})`}
                </button>
              )}
            </div>
          ) : (
            <div className="flashcard-wrap">
              <div
                className="flashcard-inner"
                role="button"
                tabIndex={0}
                onClick={() => setFlipped((v) => !v)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFlipped((v) => !v);
                  }
                }}
                aria-label="Thẻ từ vựng, nhấn để lật xem nghĩa và ví dụ"
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <span className="badge badge-brand">{currentCard.category}</span>
                    <span className="badge badge-neutral">
                      SRS: {formatNextDueLabel(vocabSrs[currentCard.id])}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
                    {masteredVocabIds.includes(currentCard.id) && (
                      <span className="badge badge-success">Đã thuộc</span>
                    )}
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        toeicSpeech.speakWord(currentCard.term, deck.accent);
                      }}
                    >
                      <Volume2 size={15} />
                      Phát âm
                    </button>
                  </div>
                </div>

                {!flipped ? (
                  <div style={{ textAlign: 'center', marginBlock: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 800, letterSpacing: '-0.02em' }}>
                      {currentCard.term}
                    </div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.96rem' }}>
                      {currentCard.ipa && <span className="mono-num">{currentCard.ipa}</span>}
                      {currentCard.ipa && currentCard.pos && ' • '}
                      {currentCard.pos && <em>{currentCard.pos}</em>}
                    </div>
                    <p style={{ fontSize: '0.84rem', color: 'var(--brand)', marginBlockStart: '0.8rem', fontWeight: 600 }}>
                      Nhấn vào thẻ (hoặc phím Space) để lật xem nghĩa và cách dùng
                    </p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBlock: 'auto' }}>
                    <div>
                      <div style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                        {currentCard.term}{' '}
                        {currentCard.pos && (
                          <em style={{ fontSize: '0.86rem', fontWeight: 400, color: 'var(--text-muted)' }}>{currentCard.pos}</em>
                        )}
                      </div>
                      <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--brand)' }}>
                        {currentCard.meaningVi}
                      </div>
                    </div>
                    <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)' }}>
                      <p style={{ fontWeight: 600 }}>{currentCard.exampleEn}</p>
                      {currentCard.exampleVi && (
                        <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBlockStart: '0.2rem' }}>
                          {currentCard.exampleVi}
                        </p>
                      )}
                    </div>
                    <div className="tip-box">
                      <strong>{deck.tipLabel}:</strong> {currentCard.toeicTipVi}
                    </div>

                    <div onClick={(e) => e.stopPropagation()} style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                      {/* Gợi ý trên máy viết cho đề TOEIC, nên bộ thẻ khác chỉ hiện nút này khi có AI thật. */}
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        style={{ alignSelf: 'flex-start' }}
                        hidden={deck !== TOEIC_DECK && !hasActiveCloudAi(aiConfig)}
                        disabled={aiDeepBusy}
                        onClick={async () => {
                          setAiDeepBusy(true);
                          try {
                            const res = await generateVocabAiDeepDive(currentCard, aiConfig);
                            setAiDeepDive({ cardId: currentCard.id, text: res.text, provider: res.providerLabel });
                          } finally {
                            setAiDeepBusy(false);
                          }
                        }}
                      >
                        <Sparkles size={14} />
                        {aiDeepBusy ? 'AI đang phân tích...' : 'AI mở rộng ví dụ & bẫy'}
                      </button>
                      {aiDeepDive && aiDeepDive.cardId === currentCard.id && (
                        <div style={{ padding: '0.7rem 0.85rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--brand-soft)', fontSize: '0.85rem' }}>
                          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--brand)', marginBlockEnd: '0.25rem' }}>
                            {aiDeepDive.provider}
                          </div>
                          <RichText content={aiDeepDive.text} />
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <div
                  style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', paddingBlockStart: '0.75rem', borderBlockStart: '1px solid var(--border)' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="srs-rating-grid">
                    {(
                      [
                        { q: 1, label: 'Quên • 10p', cls: 'btn-secondary' },
                        { q: 2, label: 'Khó • 1 ngày', cls: 'btn-secondary' },
                        { q: 3, label: 'Ổn • 2–4 ngày', cls: 'btn-primary' },
                        { q: 4, label: 'Dễ • 4+ ngày', cls: 'btn-primary' },
                      ] as const
                    ).map((btn) => (
                      <button
                        key={btn.q}
                        type="button"
                        className={`btn btn-sm ${btn.cls}`}
                        onClick={() => {
                          if (isNewCard(currentCard, vocabSrs)) setLearnedNow((n) => n + 1);
                          onRateSrs(currentCard.id, btn.q);
                          onToggleMastered(currentCard.id, btn.q >= 3);
                          setFlipped(false);
                          // Thẻ vừa chấm có thể rời khỏi danh sách đang lọc; khi đó thẻ kế tiếp
                          // tự thế chỗ, tăng chỉ số nữa sẽ bỏ sót một thẻ.
                          const staysInList =
                            filterMastery === 'all' ||
                            (filterMastery === 'learning' && btn.q < 3) ||
                            (filterMastery === 'mastered' && btn.q >= 3);
                          if (staysInList && safeIndex < filteredCards.length - 1) {
                            setCardIndex(safeIndex + 1);
                          }
                        }}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>

                  <div className="flashcard-nav">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={safeIndex === 0}
                      onClick={() => {
                        setCardIndex((i) => Math.max(0, i - 1));
                        setFlipped(false);
                      }}
                    >
                      <ArrowLeft size={15} />
                      Trước
                    </button>

                    <div className="flashcard-nav-marks">
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => onToggleMastered(currentCard.id, false)}
                      >
                        <RotateCcw size={14} />
                        Chưa thuộc
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => onToggleMastered(currentCard.id, true)}
                      >
                        <CheckCircle2 size={14} />
                        Đã thuộc
                      </button>
                    </div>

                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={safeIndex >= filteredCards.length - 1}
                      onClick={() => {
                        setCardIndex((i) => Math.min(filteredCards.length - 1, i + 1));
                        setFlipped(false);
                      }}
                    >
                      Sau
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        /* Quick Quiz Mode */
        <section className="surface-card section-card" style={{ maxInlineSize: '42rem', marginInline: 'auto', inlineSize: '100%' }}>
          {quizDeck[quizIndex] && (() => {
            const qItem = quizDeck[quizIndex];
            const chosen = quizAnswers[quizIndex];
            const totalDone = Object.keys(quizAnswers).length;
            const correctTotal = quizDeck.reduce(
              (sum, item, idx) => sum + (quizAnswers[idx] === item.correctIdx ? 1 : 0),
              0
            );

            return (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="badge badge-brand mono-num">
                    Câu {quizIndex + 1} / {quizDeck.length}
                  </span>
                  <span className="badge badge-success mono-num">
                    Đúng: {correctTotal}/{totalDone}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{qItem.card.term}</h2>
                    <span className="mono-num" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      {qItem.card.ipa} • {qItem.card.pos}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => toeicSpeech.speakWord(qItem.card.term, deck.accent)}
                  >
                    <Volume2 size={15} />
                    Nghe
                  </button>
                </div>

                <div className="options-stack">
                  {qItem.options.map((opt, idx) => {
                    const isPicked = chosen === idx;
                    const isRight = qItem.correctIdx === idx;
                    let cls = '';
                    if (chosen !== undefined) {
                      if (isRight) cls = 'correct';
                      else if (isPicked) cls = 'wrong';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        className={`option-btn ${cls}`}
                        disabled={chosen !== undefined}
                        onClick={() => {
                          setQuizAnswers((prev) => ({ ...prev, [quizIndex]: idx }));
                          if (idx === qItem.correctIdx) {
                            onToggleMastered(qItem.card.id, true);
                          }
                        }}
                      >
                        <span className="option-letter">{['A', 'B', 'C', 'D'][idx]}</span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {chosen !== undefined && (
                  <div className="tip-box">
                    <strong>Ví dụ:</strong> {qItem.card.exampleEn} ({qItem.card.toeicTipVi})
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={quizIndex === 0}
                    onClick={() => setQuizIndex((i) => Math.max(0, i - 1))}
                  >
                    Câu trước
                  </button>
                  {quizIndex < quizDeck.length - 1 ? (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => setQuizIndex((i) => i + 1)}
                    >
                      Câu tiếp theo
                    </button>
                  ) : (
                    <button type="button" className="btn btn-primary btn-sm" onClick={startQuiz}>
                      <Sparkles size={15} />
                      Tạo bộ 10 câu mới
                    </button>
                  )}
                </div>
              </>
            );
          })()}
        </section>
      )}
    </div>
  );
};
