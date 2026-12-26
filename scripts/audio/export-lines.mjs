// Xuất mọi lời cần giọng đọc (TOEIC và Aptis) ra JSON để generate.py đọc. Chạy: node scripts/audio/export-lines.mjs <file.json>
import { build } from 'esbuild';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const out = process.argv[2];
if (!out) throw new Error('Thiếu đường dẫn file JSON đầu ra.');
const src = resolve(import.meta.dirname, '../../src');
const bundle = join(mkdtempSync(join(tmpdir(), 'toeic-audio-')), 'lines.mjs');

await build({
  stdin: {
    contents: `
      export { ALL_QUESTIONS, ALL_GROUPS } from './data/mockTests';
      export { LOCAL_ADAPTIVE_BANK } from './utils/aiCoach';
      export { APTIS_SETS } from './data/aptis/sets';
      export { APTIS_LESSONS, LESSON_SETS } from './data/aptis/lessons';
      export { SPEAKING_PROMPTS } from './data/aptis/speaking';
      export { clipKey, modelLines } from './utils/audioClips';`,
    resolveDir: src,
    loader: 'ts',
  },
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: bundle,
  logLevel: 'warning',
});

const { ALL_QUESTIONS, ALL_GROUPS, LOCAL_ADAPTIVE_BANK, APTIS_SETS, APTIS_LESSONS, LESSON_SETS, SPEAKING_PROMPTS, clipKey, modelLines } =
  await import(pathToFileURL(bundle).href);
const blocks = new Map();
const add = (id, part, lines, extra) => {
  if (!lines?.length) return;
  const key = clipKey(lines);
  if (!blocks.has(key)) blocks.set(key, { key, id, part, lines, ...extra });
};
for (const item of [...ALL_QUESTIONS, ...LOCAL_ADAPTIVE_BANK, ...ALL_GROUPS]) add(item.id, item.part, item.audioLines);

// Aptis: `part` ở đây chỉ để chọn khoảng nghỉ giữa các dòng (3 là hội thoại, 2 là từng đoạn hay từng câu rời).
for (const set of [...APTIS_SETS, ...LESSON_SETS]) {
  for (const page of set.listening) add(page.id, 3, page.audio?.lines, { rotate: true });
}
for (const lesson of APTIS_LESSONS) {
  lesson.blocks.flatMap((b) => b.examples ?? []).forEach((ex, i) => add(`${lesson.id}-ex${i + 1}`, 2, modelLines(ex.en)));
  if (lesson.drills && lesson.drills.kind !== 'write') {
    lesson.drills.items.forEach((d, i) => add(`${lesson.id}-d${i + 1}`, 2, modelLines(d.model)));
  }
}
for (const p of SPEAKING_PROMPTS) {
  const asked = p.part === 1 ? p.questions : [p.questions.join('\n'), p.followUp ?? ''];
  asked.forEach((q, i) => add(`${p.id}-q${i + 1}`, 2, modelLines(q)));
  p.models.forEach((m, i) => add(`${p.id}-m${i + 1}`, 2, modelLines(m)));
}
writeFileSync(out, JSON.stringify([...blocks.values()]));
console.log(`${blocks.size} bài nghe -> ${out}`);
