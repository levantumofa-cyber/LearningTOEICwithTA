import React from 'react';
import {
  AlertTriangle,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  Cloud,
  CloudOff,
  LayoutDashboard,
  LogOut,
  Menu,
  RefreshCw,
  Settings,
  Sparkles,
  X,
} from 'lucide-react';
import type { CloudSyncStatus, CloudUserInfo } from '../utils/cloudSync';

export type NavSection = 'dashboard' | 'roadmap' | 'exams' | 'mistakes' | 'vocab' | 'ai';

interface SidebarProps {
  activeTab: NavSection;
  onSelectTab: (tab: NavSection) => void;
  onOpenSettings: () => void;
  daysLeft: number;
  targetScore: number;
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
  daysLeft,
  targetScore,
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
  const navItems: { id: NavSection; label: string; icon: React.ReactNode; badge?: string | number }[] = [
    { id: 'dashboard', label: 'Tổng quan tiến độ', icon: <LayoutDashboard size={18} /> },
    { id: 'roadmap', label: 'Lộ trình 14 ngày', icon: <CalendarDays size={18} /> },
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

  const handleClickNav = (tab: NavSection) => {
    onSelectTab(tab);
    if (mobileOpen) onToggleMobile();
  };

  return (
    <>
      <header className="mobile-topbar">
        <div className="brand-box">
          <div className="brand-mark">T14</div>
          <div>
            <div className="brand-title">TOEIC Sprint 14</div>
            <div className="brand-sub">Còn {daysLeft} ngày • Mục tiêu {targetScore}</div>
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
          <div className="brand-mark">T14</div>
          <div>
            <div className="brand-title">TOEIC Sprint 14</div>
            <div className="brand-sub">Tự luyện Offline • Không cần API Key</div>
          </div>
        </div>

        <div className="countdown-pill">
          <div className="countdown-row">
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
              ĐẾM NGƯỢC NGÀY THI
            </span>
            <span className="badge badge-brand mono-num">{targetScore} pts</span>
          </div>
          <div className="countdown-row">
            <span className="countdown-days mono-num">{daysLeft} ngày</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>tăng tốc thực chiến</span>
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
