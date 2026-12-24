import manifest from '../data/audioManifest.json';
import type { AudioLine } from '../types/toeic';
import { clipKey } from './audioClips';

/**
 * File giọng đọc tạo sẵn cho phần Nghe (public/audio, tạo bằng scripts/audio).
 * Mỗi bài nghe là một file MP3; manifest ghi giây bắt đầu của từng dòng thoại, số cuối là độ dài file.
 * File đã nghe được giữ trong Cache Storage nên lần sau nghe được cả khi mất mạng.
 */
export interface RecordedClip {
  key: string;
  starts: number[];
}

const CLIPS = manifest as Record<string, number[]>;
const CLIP_KEYS = Object.keys(CLIPS);
const CACHE_NAME = 'levtu-audio';
const BASE_URL = `${import.meta.env.BASE_URL}audio/v1/`;
const BYTES_PER_SECOND = 48_000 / 8;
const MAX_READY = 8;
const PARALLEL_DOWNLOADS = 4;

export const CLIP_TOTAL = CLIP_KEYS.length;
export const CLIP_TOTAL_MB = Math.round(
  (Object.values(CLIPS).reduce((sum, times) => sum + times[times.length - 1], 0) * BYTES_PER_SECOND) / 1e6
);

const found = new WeakMap<AudioLine[], RecordedClip | null>();

export function findClip(lines: AudioLine[]): RecordedClip | null {
  let clip = found.get(lines);
  if (clip === undefined) {
    const key = clipKey(lines);
    const times = CLIPS[key];
    clip = times?.length === lines.length + 1 ? { key, starts: times.slice(0, -1) } : null;
    found.set(lines, clip);
  }
  return clip;
}

const clipUrl = (key: string) => `${BASE_URL}${key}.mp3`;

async function openCache(): Promise<Cache | null> {
  try {
    return await caches.open(CACHE_NAME);
  } catch {
    // Trang không chạy https hoặc trình duyệt chặn lưu trữ: vẫn nghe được khi có mạng.
    return null;
  }
}

async function download(key: string, signal?: AbortSignal): Promise<Response> {
  const res = await fetch(clipUrl(key), { signal });
  if (!res.ok || !res.headers.get('content-type')?.startsWith('audio/')) {
    throw new Error(`Không tải được file âm thanh ${key} (${res.status}).`);
  }
  return res;
}

/** Bài đã nạp vào bộ nhớ, bấm là phát ngay. Chỉ giữ vài bài gần nhất. */
const ready = new Map<string, string>();
const loading = new Map<string, Promise<string>>();

export function readyClipUrl(key: string): string | undefined {
  return ready.get(key);
}

export function loadClip(key: string): Promise<string> {
  const url = ready.get(key);
  if (url) return Promise.resolve(url);
  let job = loading.get(key);
  if (!job) {
    job = (async () => {
      const cache = await openCache();
      let res = await cache?.match(clipUrl(key));
      if (!res) {
        res = await download(key);
        // Hết chỗ lưu thì thôi, không chặn việc nghe.
        await cache?.put(clipUrl(key), res.clone()).catch(() => undefined);
      }
      const objectUrl = URL.createObjectURL(await res.blob());
      ready.set(key, objectUrl);
      for (const [oldKey, oldUrl] of ready) {
        if (ready.size <= MAX_READY) break;
        ready.delete(oldKey);
        URL.revokeObjectURL(oldUrl);
      }
      return objectUrl;
    })().finally(() => loading.delete(key));
    loading.set(key, job);
  }
  return job;
}

/** Nạp trước các bài sắp nghe để bấm là phát, không phải chờ mạng. */
export function preloadClips(list: AudioLine[][]): void {
  for (const lines of list) {
    const clip = findClip(lines);
    if (clip) loadClip(clip.key).catch(() => undefined);
  }
}

async function savedKeys(cache: Cache): Promise<Set<string>> {
  const requests = await cache.keys();
  return new Set(requests.map((r) => new URL(r.url).pathname.split('/').pop()!.replace('.mp3', '')));
}

export async function countSavedClips(): Promise<number> {
  const cache = await openCache();
  if (!cache) return 0;
  const saved = await savedKeys(cache);
  return CLIP_KEYS.filter((key) => saved.has(key)).length;
}

/** Tải mọi bài nghe còn thiếu về máy. Dừng giữa chừng thì lần sau tải tiếp. */
export async function downloadAllClips(onProgress: (saved: number) => void, signal: AbortSignal): Promise<void> {
  const cache = await openCache();
  if (!cache) throw new Error('Trình duyệt này không cho lưu file âm thanh trên máy.');
  // Xin trình duyệt đừng tự dọn khi máy đầy; bị từ chối cũng không sao.
  await navigator.storage?.persist?.().catch(() => false);

  const saved = await savedKeys(cache);
  for (const key of saved) if (!(key in CLIPS)) await cache.delete(clipUrl(key));
  const missing = CLIP_KEYS.filter((key) => !saved.has(key));
  let done = CLIP_TOTAL - missing.length;
  onProgress(done);

  const worker = async () => {
    for (let key = missing.shift(); key; key = missing.shift()) {
      await cache.put(clipUrl(key), await download(key, signal));
      done += 1;
      onProgress(done);
    }
  };
  await Promise.all(Array.from({ length: PARALLEL_DOWNLOADS }, worker));
}

export async function removeSavedClips(): Promise<void> {
  await caches.delete(CACHE_NAME);
}
