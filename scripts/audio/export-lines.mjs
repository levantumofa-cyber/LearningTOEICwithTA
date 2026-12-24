// Xuất mọi lời thoại phần Nghe ra JSON để generate.py đọc. Chạy: node scripts/audio/export-lines.mjs <file.json>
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
      export { clipKey } from './utils/audioClips';`,
    resolveDir: src,
    loader: 'ts',
  },
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: bundle,
  logLevel: 'warning',
});

const { ALL_QUESTIONS, ALL_GROUPS, LOCAL_ADAPTIVE_BANK, clipKey } = await import(pathToFileURL(bundle).href);
const blocks = new Map();
for (const item of [...ALL_QUESTIONS, ...LOCAL_ADAPTIVE_BANK, ...ALL_GROUPS]) {
  if (!item.audioLines?.length) continue;
  const key = clipKey(item.audioLines);
  if (!blocks.has(key)) blocks.set(key, { key, id: item.id, part: item.part, lines: item.audioLines });
}
writeFileSync(out, JSON.stringify([...blocks.values()]));
console.log(`${blocks.size} bài nghe -> ${out}`);
