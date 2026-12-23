import React, { useEffect, useRef } from 'react';
import {
  Check,
  Cloud,
  Download,
  Ellipsis,
  EllipsisVertical,
  MonitorDown,
  RefreshCw,
  Share,
  SquarePlus,
  X,
} from 'lucide-react';
import {
  dismissUpdate,
  hideInstallBannerForever,
  installDeviceName,
  installPlatform,
  needsManualInstall,
  promptInstall,
  reloadToUpdate,
  snoozeInstallBanner,
  usePwa,
  type InstallPlatform,
} from '../utils/pwa';

interface InstallBannerProps {
  onOpenGuide: () => void;
}

/** Thanh mời cài app, nằm cố định ở đáy Tổng quan để không đẩy nội dung khi trình duyệt báo muộn. */
export const InstallBanner: React.FC<InstallBannerProps> = ({ onOpenGuide }) => {
  const { canPrompt, installed, bannerDismissed, updateReady } = usePwa();
  if (installed || bannerDismissed || updateReady || !(canPrompt || needsManualInstall)) return null;

  return (
    <section className="app-notice" aria-label="Cài app lên máy">
      <img className="app-notice-icon" src="/icons/icon-192.png" alt="" width={44} height={44} />
      <div className="app-notice-text">
        <div className="app-notice-title">Cài app lên {installDeviceName}</div>
        <p>Mở nhanh, học được cả khi mất mạng.</p>
      </div>
      {canPrompt ? (
        <button type="button" className="btn btn-primary btn-sm" onClick={() => void promptInstall()}>
          <Download size={15} />
          Cài app
        </button>
      ) : (
        <button type="button" className="btn btn-primary btn-sm" onClick={onOpenGuide}>
          Cách cài
        </button>
      )}
      <button
        type="button"
        className="btn btn-ghost btn-sm app-notice-close"
        onClick={snoozeInstallBanner}
        aria-label="Để sau, ẩn lời mời cài app"
      >
        <X size={18} />
      </button>
    </section>
  );
};

/** Báo có bản mới. Không hiện trong lúc làm đề vì khi đó khung app chính không được vẽ. */
export const UpdateToast: React.FC = () => {
  const { updateReady } = usePwa();
  return (
    <div role="status">
      {updateReady && (
        <div className="app-notice">
          <div className="app-notice-text">
            <div className="app-notice-title">App có bản mới</div>
            <p>Tải lại để dùng bản mới. Tiến độ của bạn được giữ nguyên.</p>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={reloadToUpdate}>
            <RefreshCw size={15} />
            Tải lại
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm app-notice-close"
            onClick={dismissUpdate}
            aria-label="Để sau"
          >
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

type GuideId = 'ios-safari' | 'ios-other' | 'android' | 'mac-safari' | 'desktop' | 'in-app';

const Key: React.FC<{ icon?: React.ReactNode; children: React.ReactNode }> = ({ icon, children }) => (
  <strong className="install-key">
    {icon}
    {children}
  </strong>
);

// Tên nút lấy theo trang hỗ trợ tiếng Việt của Apple và Google (12/2026).
const GUIDES: Record<GuideId, { title: string; steps: React.ReactNode[] }> = {
  'ios-safari': {
    title: 'iPhone, iPad (Safari)',
    steps: [
      <>
        Bấm <Key icon={<Share size={15} />}>Chia sẻ</Key> trên thanh Safari. Không thấy nút này thì bấm{' '}
        <Key icon={<Ellipsis size={15} />}>nút ba chấm</Key> trước.
      </>,
      <>
        Kéo xuống, chọn <Key icon={<SquarePlus size={15} />}>Thêm vào Màn hình chính</Key>.
      </>,
      <>
        Để bật <Key>Mở dưới dạng ứng dụng web</Key> (nếu có), rồi bấm <Key>Thêm</Key>.
      </>,
    ],
  },
  'ios-other': {
    title: 'iPhone, iPad (Chrome, Edge)',
    steps: [
      <>
        Bấm <Key icon={<Share size={15} />}>Chia sẻ</Key> ở thanh địa chỉ hoặc trong menu của trình duyệt.
      </>,
      <>
        Chọn <Key icon={<SquarePlus size={15} />}>Thêm vào Màn hình chính</Key>, rồi bấm <Key>Thêm</Key>.
      </>,
      <>Không thấy mục này thì mở trang bằng Safari và làm lại.</>,
    ],
  },
  android: {
    title: 'Điện thoại Android (Chrome)',
    steps: [
      <>
        Bấm <Key icon={<EllipsisVertical size={15} />}>nút ba chấm</Key> cạnh thanh địa chỉ.
      </>,
      <>
        Chọn <Key>Cài đặt và tạo lối tắt</Key>, rồi <Key>Cài đặt</Key>. Có máy ghi là{' '}
        <Key>Thêm vào màn hình chính</Key>.
      </>,
    ],
  },
  'mac-safari': {
    title: 'Máy Mac (Safari)',
    steps: [
      <>
        Trên thanh menu, chọn <Key>Tệp</Key>, rồi <Key>Thêm vào Dock</Key> (cần macOS 14 trở lên).
      </>,
      <>
        Bấm <Key>Thêm</Key>.
      </>,
    ],
  },
  desktop: {
    title: 'Máy tính (Chrome, Edge)',
    steps: [
      <>
        Bấm biểu tượng <Key icon={<MonitorDown size={15} />}>Cài đặt</Key> ở cuối thanh địa chỉ.
      </>,
      <>
        Không thấy thì bấm <Key icon={<EllipsisVertical size={15} />}>nút ba chấm</Key>, chọn{' '}
        <Key>Truyền, lưu và chia sẻ</Key>, rồi <Key>Cài đặt trang dưới dạng ứng dụng</Key>.
      </>,
    ],
  },
  'in-app': {
    title: 'Đang mở trong Zalo, Facebook...',
    steps: [
      <>
        Bấm <Key icon={<Ellipsis size={15} />}>nút ba chấm</Key> và chọn mở bằng trình duyệt (Safari hoặc Chrome).
      </>,
      <>Khi trang mở trong trình duyệt, bấm lại nút cài app.</>,
    ],
  },
};

const GUIDE_FOR_PLATFORM: Record<InstallPlatform, GuideId> = {
  'ios-safari': 'ios-safari',
  'ios-other': 'ios-other',
  android: 'android',
  'android-firefox': 'android',
  'mac-safari': 'mac-safari',
  desktop: 'desktop',
  'in-app': 'in-app',
};

const Steps: React.FC<{ id: GuideId }> = ({ id }) => (
  <ol className="install-steps">
    {GUIDES[id].steps.map((step, i) => (
      <li key={i}>
        <span>{step}</span>
      </li>
    ))}
  </ol>
);

interface InstallGuideDialogProps {
  open: boolean;
  onClose: () => void;
  signedIn: boolean;
  onSignInGoogle: () => void;
}

export const InstallGuideDialog: React.FC<InstallGuideDialogProps> = ({ open, onClose, signedIn, onSignInGoogle }) => {
  const ref = useRef<HTMLDialogElement>(null);
  const { canPrompt } = usePwa();

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (open && !dlg.open) dlg.showModal();
    else if (!open && dlg.open) dlg.close();
  }, [open]);

  const current = GUIDE_FOR_PLATFORM[installPlatform];
  const isIos = installPlatform === 'ios-safari' || installPlatform === 'ios-other';
  const others = (['ios-safari', 'android', 'desktop'] as GuideId[]).filter((id) => id !== current);

  return (
    <dialog ref={ref} aria-labelledby="install-guide-title" closedby="any" onClose={onClose}>
      <div className="dialog-header">
        <h2 id="install-guide-title" style={{ fontSize: '1.1rem', fontWeight: 800 }}>
          Cài app lên {installDeviceName}
        </h2>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Đóng hướng dẫn cài app">
          <X size={18} />
        </button>
      </div>

      <div className="dialog-body">
        {canPrompt ? (
          <p>Bấm “Cài app” bên dưới rồi xác nhận. App sẽ có biểu tượng riêng trên máy.</p>
        ) : (
          <Steps id={current} />
        )}

        {isIos && (
          <div className="install-note">
            <p>
              <strong>Giữ tiến độ:</strong> app cài trên {installDeviceName} có bộ nhớ riêng, không thấy bài đã làm trong
              trình duyệt.{' '}
              {signedIn
                ? 'Bạn đã đăng nhập Google ở đây, nên chỉ cần đăng nhập đúng tài khoản đó trong app là có lại tiến độ.'
                : 'Hãy đăng nhập Google ở đây trước, rồi đăng nhập lại trong app.'}
            </p>
            {!signedIn && (
              <button type="button" className="btn btn-secondary btn-sm" onClick={onSignInGoogle}>
                <Cloud size={14} />
                Đăng nhập Google
              </button>
            )}
            <p>
              Không đăng nhập được trong app thì vào Cài đặt, xuất file sao lưu ở trình duyệt và nhập vào app. File MP3, PDF
              và khóa AI cần nạp lại.
            </p>
          </div>
        )}

        <p className="install-hint">
          Khi mất mạng vẫn làm đề, xem lỗi sai và ôn từ vựng được. Gia sư AI và đồng bộ cần có mạng.
        </p>

        <details className="install-others">
          <summary>Cài trên máy khác</summary>
          {others.map((id) => (
            <div key={id}>
              <h3>{GUIDES[id].title}</h3>
              <Steps id={id} />
            </div>
          ))}
        </details>
      </div>

      <div className="dialog-footer">
        {canPrompt ? (
          <button
            type="button"
            className="btn btn-primary"
            autoFocus
            onClick={() => {
              onClose();
              void promptInstall();
            }}
          >
            <Download size={16} />
            Cài app
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              hideInstallBannerForever();
              onClose();
            }}
          >
            <Check size={16} />
            Đã cài xong
          </button>
        )}
      </div>
    </dialog>
  );
};
