import type { SpeakingPart, WritingPart } from '../types/aptis';

/** Bản nháp và bài đã làm của phần Viết, Nói. Chỉ lưu trên máy này vì là văn bản dài. */

const DRAFTS_KEY = 'aptis_drafts_v1';
const WORK_KEY = 'aptis_work_v1';
const WORK_MAX = 40;

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Hết bộ nhớ: bài đang viết vẫn còn trên màn hình.
  }
}

export function loadDraft(promptId: string): string[] {
  const all = read<Record<string, string[]>>(DRAFTS_KEY, {});
  return Array.isArray(all[promptId]) ? all[promptId] : [];
}

export function saveDraft(promptId: string, answers: string[]): void {
  const all = read<Record<string, string[]>>(DRAFTS_KEY, {});
  if (answers.some((a) => a.trim())) all[promptId] = answers;
  else delete all[promptId];
  write(DRAFTS_KEY, all);
}

export interface WorkEntry {
  id: string;
  at: string;
  skill: 'writing' | 'speaking';
  promptId: string;
  part: WritingPart | SpeakingPart;
  title: string;
  answers: string[];
  /** Không có khi chưa bật AI. */
  score?: number;
  max: number;
  improved?: string;
}

export function loadWork(skill: WorkEntry['skill']): WorkEntry[] {
  const all = read<WorkEntry[]>(WORK_KEY, []);
  return Array.isArray(all) ? all.filter((w) => w.skill === skill) : [];
}

export function addWork(entries: Omit<WorkEntry, 'id' | 'at'>[]): void {
  const all = read<WorkEntry[]>(WORK_KEY, []);
  const at = new Date().toISOString();
  const stamped = entries.map((e, i) => ({ ...e, id: `${Date.now().toString(36)}-${i}`, at }));
  write(WORK_KEY, [...stamped, ...(Array.isArray(all) ? all : [])].slice(0, WORK_MAX));
}
