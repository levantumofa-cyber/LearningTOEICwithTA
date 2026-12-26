import React from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  Cloud,
  CloudOff,
  Download,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Mic,
  PenLine,
  RefreshCw,
  Settings,
  Sparkles,
  X,
} from 'lucide-react';
import type { CloudSyncStatus, CloudUserInfo } from '../utils/cloudSync';
import type { StudyTrack } from '../types/toeic';
import { usePwa } from '../utils/pwa';
import { APTIS_DAYS } from '../data/aptis/roadmap';
import { EXAM } from '../data/aptis/exam';

export type NavSection =
  | 'dashboard'
  | 'roadmap'
  | 'lessons'
  | 'exams'
  | 'mistakes'
  | 'vocab'
  | 'ai'
  | 'aptis-writing'
  | 'aptis-speaking'
  | 'aptis-tests'
  | 'aptis-lessons';

interface SidebarProps {
  activeTab: NavSection;
  onSelectTab: (tab: NavSection) => void;
  onOpenSettings: () => void;
  onOpenInstallGuide: () => void;
  track: StudyTrack;
  onSwitchTrack: (track: StudyTrack) => void;
  daysLeft: number;
  goalLabel: string;
  unmasteredMistakesCount: number;
  aiModeBadge: string;
  mobileOpen: boolean;
  onToggleMobile: () => void;
  cloudUser: CloudUserInfo | null;
  cloudSyncStatus: CloudSyncStatus;
  cloudError: string | null;
  onSignInGoogle: () => void;
  onSignOutCloud: () => void;
  onManualSync: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  onOpenSettings,
  onOpenInstallGuide,
  track,
  onSwitchTrack,
  daysLeft,
  goalLabel,
  unmasteredMistakesCount,
  aiModeBadge,
  mobileOpen,
  onToggleMobile,
  cloudUser,
  cloudSyncStatus,
  cloudError,
  onSignInGoogle,
  onSignOutCloud,
  onManualSync,
}) => {
  const { installed } = usePwa();

  type NavItem = { id: NavSection; label: string; icon: React.ReactNode; badge?: string | number };
  const toeicItems: NavItem[] = [
    { id: 'dashboard', label: 'Tổng quan tiến độ', icon: <LayoutDashboard size={18} /> },
    { id: 'roadmap', label: 'Lộ trình 28 ngày', icon: <CalendarDays size={18} /> },
    { id: 'lessons', label: 'Bài học ngắn', icon: <GraduationCap size={18} /> },
    { id: 'exams', label: 'Phòng thi thử & Luyện Part', icon: <ClipboardCheck size={18} /> },
    {
      id: 'mistakes',
      label: 'Sổ tay lỗi sai',
      icon: <AlertTriangle size={18} />,
      badge: unmasteredMistakesCount > 0 ? unmasteredMistakesCount : undefined,
    },
    { id: 'vocab', label: 'Từ vựng trọng tâm 800+', icon: <BookOpen size={18} /> },
    {
      id: 'ai',
      label: 'Trợ lý AI TOEIC',
      icon: <Sparkles size={18} />,
      badge: aiModeBadge,
    },
  ];
  const aptisItems: NavItem[] = [
    { id: 'dashboard', label: 'Tổng quan tiến độ', icon: <LayoutDashboard size={18} /> },
    { id: 'roadmap', label: `Lộ trình ${APTIS_DAYS.length} buổi`, icon: <CalendarDays size={18} /> },
    { id: 'aptis-lessons', label: 'Bài học', icon: <GraduationCap size={18} /> },
    { id: 'aptis-writing', label: 'Luyện Viết', icon: <PenLine size={18} /> },
    { id: 'aptis-speaking', label: 'Luyện Nói', icon: <Mic size={18} /> },
    { id: 'aptis-tests', label: 'Ngữ pháp, Đọc, Nghe', icon: <ClipboardCheck size={18} /> },
    { id: 'vocab', label: 'Từ vựng C1', icon: <BookOpen size={18} /> },
  ];
  const navItems = track === 'aptis' ? aptisItems : toeicItems;

  const countdownLabel =
    daysLeft > 0 ? `Còn ${daysLeft} ngày` : daysLeft === 0 ? 'Hôm nay thi' : 'Kỳ thi đã qua';

  const handleClickNav = (tab: NavSection) => {
    onSelectTab(tab);
    if (mobileOpen) onToggleMobile();
  };

  return (
    <>
      <header className="mobile-topbar">
        <div className="brand-box">
          <img className="brand-mark" src="/icons/icon-192.png" alt="" />
          <div>
            <div className="brand-title">Learning with LevTu</div>
            <div className="brand-sub">{countdownLabel} • Mục tiêu {goalLabel}</div>
          </div>
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={onToggleMobile}
          aria-expanded={mobileOpen}
          aria-label="Mở menu điều hướng"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>

      <div
        className={`drawer-backdrop ${mobileOpen ? 'open' : ''}`}
        onClick={onToggleMobile}
        aria-hidden="true"
      />

      <aside className={`app-sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Điều hướng chính">
        <div className="brand-box">
          <img className="brand-mark" src="/icons/icon-192.png" alt="" />
          <div>
            <div className="brand-title">Learning with LevTu</div>
            <div className="brand-sub">{countdownLabel} • Mục tiêu {goalLabel}</div>
          </div>
        </div>

        <nav className="nav-list" aria-label="Các mục học tập">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className="nav-btn"
              aria-current={activeTab === item.id ? 'page' : undefined}
              onClick={() => handleClickNav(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge !== undefined && <span className="nav-count mono-num">{item.badge}</span>}
            </button>
          ))}
          <button
            type="button"
            className="nav-btn nav-switch"
            onClick={() => {
              onSwitchTrack(track === 'aptis' ? 'toeic' : 'aptis');
              if (mobileOpen) onToggleMobile();
            }}
          >
            <ArrowLeftRight size={18} />
            <span>{track === 'aptis' ? 'Mở kho luyện TOEIC' : `Về lộ trình ${EXAM.shortName}`}</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="cloud-sync-card">
            {cloudUser ? (
              <>
                <div className="cloud-sync-header">
                  {cloudUser.photoURL ? (
                    <img
                      src={cloudUser.photoURL}
                      alt=""
                      className="cloud-avatar"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="cloud-avatar-fallback" aria-hidden="true">
                      {(cloudUser.displayName || cloudUser.email || 'U').slice(0, 1).toUpperCase()}
                    </div>
                  )}
                  <div className="cloud-user-meta">
                    <div className="cloud-user-name" title={cloudUser.email || undefined}>
                      {cloudUser.displayName || cloudUser.email || 'Tài khoản Google'}
                    </div>
                    <div className="cloud-status-row" title={cloudError || undefined}>
                      <span
                        className={`cloud-dot ${
                          cloudSyncStatus === 'synced'
                            ? 'cloud-dot-synced'
                            : cloudSyncStatus === 'error'
                              ? 'cloud-dot-error'
                              : 'cloud-dot-syncing'
                        }`}
                      />
                      <span>
                        {cloudSyncStatus === 'syncing'
                          ? 'Đang đồng bộ...'
                          : cloudSyncStatus === 'error'
                            ? 'Lỗi đồng bộ'
                            : 'Đã đồng bộ Cloud'}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="cloud-sync-actions">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={onManualSync}
                    disabled={cloudSyncStatus === 'syncing'}
                    title="Đồng bộ tiến độ ngay"
                  >
                    <RefreshCw size={13} />
                    Đồng bộ
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={onSignOutCloud}
                    title="Đăng xuất tài khoản Google"
                  >
                    <LogOut size={13} />
                    Thoát
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="cloud-status-row" style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>
                  {cloudSyncStatus === 'error' ? <CloudOff size={14} /> : <Cloud size={14} />}
                  <span>Đồng bộ tiến độ đa thiết bị</span>
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ inlineSize: '100%', justifyContent: 'center' }}
                  onClick={onSignInGoogle}
                  disabled={cloudSyncStatus === 'syncing'}
                >
                  <Cloud size={14} />
                  {cloudSyncStatus === 'syncing' ? 'Đang kết nối...' : 'Đăng nhập Google'}
                </button>
                {cloudError && (
                  <p style={{ fontSize: '0.72rem', color: 'var(--danger)', lineHeight: 1.3 }}>
                    {cloudError}
                  </p>
                )}
              </>
            )}
          </div>

          {!installed && (
            <button
              type="button"
              className="nav-btn"
              onClick={() => {
                onOpenInstallGuide();
                if (mobileOpen) onToggleMobile();
              }}
            >
              <Download size={18} />
              <span>Cài app lên máy</span>
            </button>
          )}

          <button
            type="button"
            className="nav-btn"
            onClick={() => {
              onOpenSettings();
              if (mobileOpen) onToggleMobile();
            }}
          >
            <Settings size={18} />
            <span>Cài đặt & Giao diện</span>
          </button>
        </div>
      </aside>
    </>
  );
};
