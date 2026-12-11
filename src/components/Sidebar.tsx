import React from 'react';
import {
  AlertTriangle,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  LayoutDashboard,
  Menu,
  Settings,
  Sparkles,
  X,
} from 'lucide-react';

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
