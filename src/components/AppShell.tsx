import React, { useState } from 'react';
import {
  Bell,
  BookOpen,
  CalendarDays,
  Compass,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Map,
  Menu,
  MessageSquare,
  Search,
  TrendingUp,
  User,
  X,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { AppRoute } from '../types/career';

const NAV_ITEMS: { id: AppRoute; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'discover', label: 'Discover Careers', icon: Compass },
  { id: 'roadmap', label: 'My Career Roadmap', icon: Map },
  { id: 'learning', label: 'Learning Hub', icon: BookOpen },
  { id: 'projects', label: 'Project Studio', icon: FolderKanban },
  { id: 'opportunities', label: 'Opportunities', icon: Search },
  { id: 'mentor', label: 'AI Career Mentor', icon: MessageSquare },
  { id: 'planner', label: 'Weekly Planner', icon: CalendarDays },
  { id: 'progress', label: 'My Progress', icon: TrendingUp },
  { id: 'profile', label: 'My Profile', icon: User },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    state,
    route,
    isDemoMode,
    navigate,
    exitDemoMode,
    markAllNotificationsRead,
    readiness,
  } = useCareer();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const unreadCount = state.notifications.filter((n) => !n.read).length;
  const activeNav = NAV_ITEMS.find((item) => item.id === route);

  const handleNavClick = (target: AppRoute) => {
    navigate(target);
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#090B18] text-[#F8FAFC] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-[260px] lg:flex-col lg:fixed lg:inset-y-0 bg-[#101329] border-r border-white/[0.08] z-30">
        <div className="h-16 px-5 flex items-center justify-between border-b border-white/[0.08]">
          <button
            onClick={() => navigate('dashboard')}
            className="text-lg font-display font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded"
          >
            CareerOS
          </button>
          <button
            onClick={() => navigate('landing')}
            className="text-xs text-[#94A3B8] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Home
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Primary Workspace Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = route === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left whitespace-nowrap ${
                  active
                    ? 'bg-gradient-to-r from-[#8B5CF6]/20 to-[#3B82F6]/15 text-white border border-[#8B5CF6]/35'
                    : 'text-[#94A3B8] hover:text-white hover:bg-white/[0.04] border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#22D3EE]' : 'text-[#94A3B8]'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/[0.08] space-y-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#94A3B8]">Career Readiness</span>
              <span className="font-mono tabular-nums text-[#F8FAFC] font-medium">
                {readiness.overallScore}%
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] transition-all duration-300"
                style={{ width: `${readiness.overallScore}%` }}
              />
            </div>
          </div>

          {isDemoMode ? (
            <button
              onClick={exitDemoMode}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-medium bg-white/[0.06] hover:bg-white/[0.1] text-[#F8FAFC] transition-colors whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" />
              <span>Exit Demo Mode</span>
            </button>
          ) : (
            <button
              onClick={() => navigate('profile')}
              className="w-full flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-white/[0.04] transition-colors text-left"
            >
              <div className="w-8 h-8 rounded-lg bg-[#8B5CF6]/20 border border-[#8B5CF6]/30 flex items-center justify-center text-xs font-semibold text-white shrink-0">
                {state.profile?.name?.slice(0, 1).toUpperCase() || 'S'}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-white truncate">{state.profile?.name || 'Student'}</p>
                <p className="text-[11px] text-[#94A3B8] truncate">
                  {state.profile?.targetCareer || state.profile?.educationLevel || 'Explorer'}
                </p>
              </div>
            </button>
          )}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/70" onClick={() => setMobileOpen(false)} />
          <aside className="relative w-72 max-w-[85vw] bg-[#101329] border-r border-white/10 flex flex-col z-10">
            <div className="h-16 px-5 flex items-center justify-between border-b border-white/[0.08]">
              <span className="text-lg font-display font-bold text-white">CareerOS</span>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation"
                className="p-2 rounded-lg text-[#94A3B8] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = route === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                      active
                        ? 'bg-[#8B5CF6]/20 text-white border border-[#8B5CF6]/35'
                        : 'text-[#94A3B8] hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-[260px] flex flex-col min-w-0">
        {/* Top Workspace Bar */}
        <header className="sticky top-0 z-20 h-16 bg-[#090B18]/90 backdrop-blur-md border-b border-white/[0.08] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              className="lg:hidden p-2 rounded-lg border border-white/10 text-[#94A3B8] hover:text-white"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-[#94A3B8] hidden sm:inline">CareerOS</span>
              <span className="text-[#94A3B8] hidden sm:inline" aria-hidden="true">/</span>
              <span className="font-semibold text-white truncate">{activeNav?.label || 'Workspace'}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 relative">
            {isDemoMode && (
              <div className="hidden md:flex items-center gap-3 text-xs text-[#22D3EE] bg-[#22D3EE]/10 border border-[#22D3EE]/25 rounded-lg px-3 py-1.5">
                <span className="whitespace-nowrap">Demo Profile: Rahul</span>
                <button
                  onClick={() => navigate('onboarding')}
                  className="underline text-white hover:text-[#22D3EE] whitespace-nowrap"
                >
                  Create Own Profile
                </button>
              </div>
            )}

            {/* Notifications button */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  setProfileMenuOpen(false);
                }}
                aria-label="Notifications"
                className="relative p-2 rounded-lg border border-white/10 bg-[#101329] text-[#94A3B8] hover:text-white transition-colors"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#8B5CF6] text-[10px] font-mono font-semibold text-white flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 max-w-[90vw] rounded-xl bg-[#101329] border border-white/12 shadow-xl p-4 space-y-3 z-40">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-white">Updates</h3>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllNotificationsRead}
                        className="text-xs text-[#22D3EE] hover:underline"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  {state.notifications.length === 0 ? (
                    <p className="text-xs text-[#94A3B8] py-2">No notifications yet.</p>
                  ) : (
                    <div className="space-y-2.5 max-h-64 overflow-y-auto">
                      {state.notifications.slice(0, 6).map((n) => (
                        <div
                          key={n.id}
                          className={`p-2.5 rounded-lg border text-xs space-y-1 ${
                            n.read
                              ? 'border-white/[0.06] bg-white/[0.02] text-[#94A3B8]'
                              : 'border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#F8FAFC]'
                          }`}
                        >
                          <p className="font-medium">{n.title}</p>
                          <p className="text-[#94A3B8] leading-relaxed">{n.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Profile menu */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileMenuOpen((prev) => !prev);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-[#101329] hover:border-white/20 transition-colors"
              >
                <span className="w-6 h-6 rounded-md bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] text-xs font-semibold text-white flex items-center justify-center">
                  {state.profile?.name?.slice(0, 1).toUpperCase() || 'S'}
                </span>
                <span className="text-xs font-medium text-white hidden sm:inline whitespace-nowrap">
                  {state.profile?.name || 'Student'}
                </span>
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl bg-[#101329] border border-white/12 shadow-xl p-2 space-y-1 z-40">
                  <div className="px-3 py-2 border-b border-white/[0.08]">
                    <p className="text-xs font-semibold text-white">{state.profile?.name}</p>
                    <p className="text-[11px] text-[#94A3B8] truncate">{state.profile?.educationLevel}</p>
                  </div>
                  <button
                    onClick={() => {
                      setProfileMenuOpen(false);
                      navigate('profile');
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs text-[#CBD5E1] hover:bg-white/[0.05] hover:text-white"
                  >
                    My Profile & Settings
                  </button>
                  <button
                    onClick={() => {
                      setProfileMenuOpen(false);
                      navigate('progress');
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs text-[#CBD5E1] hover:bg-white/[0.05] hover:text-white"
                  >
                    Progress Analytics
                  </button>
                  {isDemoMode ? (
                    <button
                      onClick={() => {
                        setProfileMenuOpen(false);
                        exitDemoMode();
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs text-amber-300 hover:bg-white/[0.05]"
                    >
                      Exit Demo Mode
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setProfileMenuOpen(false);
                        navigate('landing');
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs text-[#94A3B8] hover:bg-white/[0.05] hover:text-white"
                    >
                      Back to Landing Page
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </header>

        {isDemoMode && (
          <div className="bg-[#101329] border-b border-[#22D3EE]/20 px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <p className="text-[#CBD5E1]">
              <span className="font-semibold text-[#22D3EE]">Demonstration Mode:</span> Exploring Rahul’s 1st-year engineering journey. All edits remain separate from personal student profiles.
            </p>
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('onboarding')}
                className="text-white hover:text-[#22D3EE] font-medium whitespace-nowrap"
              >
                Start My Own Profile
              </button>
              <button
                onClick={exitDemoMode}
                className="text-[#94A3B8] hover:text-white whitespace-nowrap"
              >
                Exit Demo
              </button>
            </div>
          </div>
        )}

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 lg:py-8 max-w-[1320px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
