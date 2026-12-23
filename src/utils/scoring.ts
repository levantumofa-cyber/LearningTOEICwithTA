import type { Question, TestAttempt, ToeicPart } from '../types/toeic';

export interface PartStat {
  part: ToeicPart;
  label: string;
  answered: number;
  correct: number;
  accuracy: number | null;
}

export interface PartMetadata {
  part: ToeicPart;
  title: string;
  section: 'Listening' | 'Reading';
  examTotalCount: number;
  targetPaceLabel: string;
  strategyVi: string;
}

export const PART_METADATA: PartMetadata[] = [
  {
    part: 1,
    title: 'Part 1: Mô tả tranh',
    section: 'Listening',
    examTotalCount: 6,
    targetPaceLabel: 'Nhận diện động tác & vật thể ngay',
    strategyVi: 'Soi trước chủ thể, vị trí đồ vật và phân biệt bẫy đồng âm (vd: work/walk) hoặc bị động (being + V3 vs đã xong).',
  },
  {
    part: 2,
    title: 'Part 2: Hỏi - Đáp ngắn',
    section: 'Listening',
    examTotalCount: 25,
    targetPaceLabel: 'Bắt từ để hỏi 0.5s đầu tiên',
    strategyVi: 'Nghe thật kỹ Wh-word đầu câu; ở mức 800+, đáp án đúng thường là câu trả lời gián tiếp ("I haven\'t checked yet").',
  },
  {
    part: 3,
    title: 'Part 3: Hội thoại ngắn',
    section: 'Listening',
    examTotalCount: 39,
    targetPaceLabel: 'Đọc trước 3 câu hỏi trước khi băng chạy',
    strategyVi: 'Gạch chân từ khóa của 3 câu hỏi trước; chú ý từ đồng nghĩa paraphrase và nhìn bảng biểu ở các cụm câu có hình.',
  },
  {
    part: 4,
    title: 'Part 4: Bài nói chuyện ngắn',
    section: 'Listening',
    examTotalCount: 30,
    targetPaceLabel: 'Xác định ngữ cảnh trong 2 câu đầu',
    strategyVi: 'Xác định ngay người nói là ai (thông báo sân bay, voicemail, họp nội bộ) và nghe mốc thời gian/con số thay đổi.',
  },
  {
    part: 5,
    title: 'Part 5: Điền câu đơn',
    section: 'Reading',
    examTotalCount: 30,
    targetPaceLabel: '< 20 giây / câu (tổng ~9 phút)',
    strategyVi: 'Nhìn 4 đáp án trước để phân loại: Word Form (chỉ cần soi quanh chỗ trống ~3s) hay Từ vựng/Ngữ pháp sâu.',
  },
  {
    part: 6,
    title: 'Part 6: Điền đoạn văn',
    section: 'Reading',
    examTotalCount: 16,
    targetPaceLabel: '< 8 phút cho 4 đoạn',
    strategyVi: 'Đọc cả câu trước và sau chỗ trống cho câu điền câu (Sentence Insertion); chú ý từ nối logic và thì động từ xuyên đoạn.',
  },
  {
    part: 7,
    title: 'Part 7: Đọc hiểu đoạn đơn & kép',
    section: 'Reading',
    examTotalCount: 54,
    targetPaceLabel: '< 55 giây / câu (~50 phút)',
    strategyVi: 'Đọc câu hỏi trước rồi scan từ khóa; với đoạn kép/ba, luôn đối chiếu chéo dữ kiện (email sửa giờ + lịch trình gốc).',
  },
];

function roundToFive(value: number): number {
  const clamped = Math.max(5, Math.min(495, value));
  return Math.round(clamped / 5) * 5;
}

/**
 * Maps raw accuracy ratio (0..1) through an ETS-inspired curve to 5..495.
 */
export function scaleSectionScore(correct: number, total: number): number {
  if (total <= 0) return 5;
  const ratio = Math.max(0, Math.min(1, correct / total));
  if (ratio === 0) return 5;
  if (ratio >= 0.96) return 495;
  // Slightly generous middle band, steeper at the 900+ tail
  const curved = Math.pow(ratio, 0.92) * 490 + 5;
  return roundToFive(curved);
}

export function calculateAttemptScores(
  questionIds: string[],
  answers: Record<string, number>,
  questionMap: Map<string, Question>
) {
  let listeningCorrect = 0;
  let listeningTotal = 0;
  let readingCorrect = 0;
  let readingTotal = 0;

  for (const id of questionIds) {
    const q = questionMap.get(id);
    if (!q) continue;
    const isCorrect = answers[id] === q.correctIndex;
    if (q.part <= 4) {
      listeningTotal += 1;
      if (isCorrect) listeningCorrect += 1;
    } else {
      readingTotal += 1;
      if (isCorrect) readingCorrect += 1;
    }
  }

  const listeningScore = listeningTotal > 0 ? scaleSectionScore(listeningCorrect, listeningTotal) : 0;
  const readingScore = readingTotal > 0 ? scaleSectionScore(readingCorrect, readingTotal) : 0;

  return {
    listeningCorrect,
    listeningTotal,
    readingCorrect,
    readingTotal,
    listeningScore,
    readingScore,
    totalScore: listeningScore + readingScore,
  };
}

export function getScoreBandInfo(score: number): { label: string; cefr: string; commentVi: string } {
  if (score >= 905) {
    return {
      label: 'Xuất sắc (Top 5%)',
      cefr: 'C1+',
      commentVi: 'Làm chủ tốt bẫy suy luận, từ vựng học thuật và tốc độ đọc hiểu áp lực cao.',
    };
  }
  if (score >= 785) {
    return {
      label: 'Rất khá — Đạt chuẩn B2+',
      cefr: 'B2+',
      commentVi: 'Nền tảng vững! Cần siết thêm bẫy gián tiếp Part 2 và đối chiếu chéo Part 7 để chạm mốc 900+.',
    };
  }
  if (score >= 650) {
    return {
      label: 'Khá — Mục tiêu bứt phá',
      cefr: 'B2',
      commentVi: 'Nền tảng ổn. Muốn lên nhanh, hãy giảm lỗi bất cẩn ở Part 3/4 và làm Part 5 nhanh hơn để dành giờ cho Part 7.',
    };
  }
  return {
    label: 'Cần củng cố nền tảng',
    cefr: 'B1',
    commentVi: 'Ưu tiên làm chắc Part 1, 2, 5 và ôn kỹ Sổ tay lỗi sai mỗi ngày.',
  };
}

export function computePartStats(
  attempts: TestAttempt[],
  questionMap: Map<string, Question>
): PartStat[] {
  const counts = new Map<ToeicPart, { answered: number; correct: number }>();
  for (const meta of PART_METADATA) {
    counts.set(meta.part, { answered: 0, correct: 0 });
  }

  for (const attempt of attempts) {
    for (const qId of attempt.questionIds) {
      const q = questionMap.get(qId);
      if (!q) continue;
      const bucket = counts.get(q.part);
      if (!bucket) continue;
      // Bài luyện nộp giữa chừng: chỉ tính câu đã làm. Thi thật thì bỏ trống vẫn là sai.
      if (attempt.mode === 'practice' && attempt.answers[qId] === undefined) continue;
      bucket.answered += 1;
      if (attempt.answers[qId] === q.correctIndex) {
        bucket.correct += 1;
      }
    }
  }

  return PART_METADATA.map((meta) => {
    const bucket = counts.get(meta.part) ?? { answered: 0, correct: 0 };
    return {
      part: meta.part,
      label: meta.title,
      answered: bucket.answered,
      correct: bucket.correct,
      accuracy: bucket.answered > 0 ? Math.round((bucket.correct / bucket.answered) * 100) : null,
    };
  });
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
