import { useSyncExternalStore } from 'react';
import { registerSW } from 'virtual:pwa-register';

/** Sự kiện cài app của Chrome/Edge/Samsung Internet; Safari và Firefox không có. */
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<unknown>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export type InstallPlatform =
  | 'ios-safari'
  | 'ios-other'
  | 'android'
  | 'android-firefox'
  | 'mac-safari'
  | 'desktop'
  | 'in-app';

export interface PwaState {
  /** Trình duyệt cho phép mở hộp thoại cài đặt ngay từ nút của app. */
  canPrompt: boolean;
  /** Đang chạy trong app đã cài, hoặc vừa cài xong. */
  installed: boolean;
  bannerDismissed: boolean;
  updateReady: boolean;
}

const DISMISS_KEY = 'levtu_install_banner_hidden_until';
const SNOOZE_MS = 14 * 24 * 60 * 60 * 1000;
const UPDATE_CHECK_MS = 60 * 60 * 1000;

function isStandalone(): boolean {
  return (
    window.matchMedia('(display-mode: standalone), (display-mode: minimal-ui), (display-mode: fullscreen)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function isBannerDismissed(): boolean {
  try {
    return Number(localStorage.getItem(DISMISS_KEY) ?? 0) > Date.now();
  } catch {
    return false;
  }
}

function isTouchMac(): boolean {
  // iPadOS tự xưng là máy Mac; chỉ khác ở chỗ có màn hình cảm ứng.
  return /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1;
}

function detectPlatform(): InstallPlatform {
  const ua = navigator.userAgent;
  if (/FBAN|FBAV|Instagram|Zalo|\bLine\//i.test(ua)) return 'in-app';
  if (/iPhone|iPad|iPod/.test(ua) || isTouchMac()) {
    return /CriOS|FxiOS|EdgiOS/.test(ua) ? 'ios-other' : 'ios-safari';
  }
  if (/Android/.test(ua)) return /Firefox\//.test(ua) ? 'android-firefox' : 'android';
  if (/Macintosh/.test(ua) && /Safari\//.test(ua) && !/Chrome|Chromium|Edg\//.test(ua)) return 'mac-safari';
  return 'desktop';
}

export const installPlatform = detectPlatform();

export const installDeviceName =
  /iPad/.test(navigator.userAgent) || isTouchMac()
    ? 'iPad'
    : /iPhone|iPod/.test(navigator.userAgent)
      ? 'iPhone'
      : /Android/.test(navigator.userAgent)
        ? 'điện thoại'
        : 'máy tính';

/**
 * Trình duyệt không báo "cài được" nhưng vẫn cài tay được, nên banner phải tự hiện.
 * Android/máy tính dùng Chrome thì chờ sự kiện: không có sự kiện thường là vì app đã cài rồi.
 */
export const needsManualInstall = installPlatform !== 'android' && installPlatform !== 'desktop';

let state: PwaState = {
  canPrompt: false,
  installed: isStandalone(),
  bannerDismissed: isBannerDismissed(),
  updateReady: false,
};
let deferredPrompt: BeforeInstallPromptEvent | null = null;
let applyUpdate: (() => Promise<void>) | null = null;
const listeners = new Set<() => void>();

function setState(patch: Partial<PwaState>) {
  state = { ...state, ...patch };
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void): () => void {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

export function usePwa(): PwaState {
  return useSyncExternalStore(subscribe, () => state);
}

/** Gọi một lần trước khi React chạy, vì sự kiện cài đặt có thể tới rất sớm. */
export function initPwa() {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e as BeforeInstallPromptEvent;
    setState({ canPrompt: true });
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    setState({ canPrompt: false, installed: true });
  });

  applyUpdate = registerSW({
    onNeedRefresh: () => setState({ updateReady: true }),
    onRegisteredSW: (_url, registration) => {
      if (!registration) return;
      // App cài trên điện thoại có thể mở nhiều ngày không tải lại, nên tự hỏi bản mới mỗi khi quay lại app.
      let lastCheck = Date.now();
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState !== 'visible' || !navigator.onLine) return;
        if (Date.now() - lastCheck < UPDATE_CHECK_MS) return;
        lastCheck = Date.now();
        registration.update().catch(() => undefined);
      });
    },
  });
}

/** Mở hộp thoại cài của trình duyệt. Mỗi sự kiện chỉ dùng được một lần. */
export async function promptInstall(): Promise<void> {
  const event = deferredPrompt;
  if (!event) return;
  deferredPrompt = null;
  await event.prompt();
  const { outcome } = await event.userChoice;
  setState({ canPrompt: false });
  if (outcome === 'dismissed') snoozeInstallBanner();
}

function hideBannerUntil(timestamp: number) {
  try {
    localStorage.setItem(DISMISS_KEY, String(timestamp));
  } catch {
    /* Chế độ ẩn danh: chỉ ẩn trong phiên này. */
  }
  setState({ bannerDismissed: true });
}

export function snoozeInstallBanner() {
  hideBannerUntil(Date.now() + SNOOZE_MS);
}

/** Safari không báo khi cài xong, nên người học tự bấm "Đã cài xong" để banner không hiện lại. */
export function hideInstallBannerForever() {
  hideBannerUntil(Number.MAX_SAFE_INTEGER);
}

export function reloadToUpdate() {
  void applyUpdate?.();
}

export function dismissUpdate() {
  setState({ updateReady: false });
}
