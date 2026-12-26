import type { AudioLine } from '../types/toeic';

/**
 * Khóa của một bài nghe, tính từ chính lời thoại: sửa một chữ là khóa đổi, nên app không bao giờ
 * phát file ghi âm lệch với lời thoại đang hiện (bài chưa có file thì dùng giọng máy).
 */
export function clipKey(lines: AudioLine[]): string {
  const text = lines.map((l) => `${l.speaker}|${l.accent ?? ''}|${l.text}`).join('\n');
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36).padStart(11, '0');
}

/** Giọng Anh tạo sẵn đọc nhanh, khoảng 200 từ mỗi phút. Phát ở mức này còn khoảng 180. */
export const APTIS_RATE = 0.9;

/** Bài mẫu, câu hỏi và ví dụ Aptis: một giọng nữ Anh, mỗi đoạn một dòng. App và script tạo giọng đọc dùng chung để khớp khóa. */
export function modelLines(text: string): AudioLine[] {
  return text
    .split(/\n+/)
    .filter((t) => t.trim())
    .map((t) => ({ speaker: 'Woman', accent: 'UK', text: t }));
}
