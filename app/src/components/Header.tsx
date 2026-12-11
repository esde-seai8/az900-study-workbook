import {
  AlertTriangle,
  BookOpen,
  ClipboardCheck,
  Flame,
  Gamepad2,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Sparkles,
  Zap,
} from 'lucide-react';
import type { AppView, ThemeMode } from '../types/quiz';
import { getArcadeRank } from '../utils/storage';

interface HeaderProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  themeMode: ThemeMode;
  onToggleTheme: (mode: ThemeMode) => void;
  xp: number;
  currentStreak: number;
  weakSpotCount: number;
  disabledNav?: boolean;
}

const NAV_ITEMS: { id: AppView; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'mock', label: 'Mock Exam', icon: ClipboardCheck },
  { id: 'practice', label: 'Practice', icon: BookOpen },
  { id: 'flashcards', label: 'Flashcards', icon: Layers },
  { id: 'weakspots', label: 'Weak Spots', icon: AlertTriangle },
  { id: 'blitz', label: 'Quick Blitz', icon: Zap },
];

export function Header({
  activeView,
  onNavigate,
  themeMode,
  onToggleTheme,
  xp,
  currentStreak,
  weakSpotCount,
  disabledNav = false,
}: HeaderProps) {
  const isArcade = themeMode === 'arcade';
  const rank = getArcadeRank(xp);

  return (
    <header
      className={
        isArcade
          ? 'sticky top-0 z-30 border-b border-indigo-200/80 bg-white/90 backdrop-blur-md shadow-xs'
          : 'sticky top-0 z-30 border-b border-blue-900 bg-[#0078D4] text-white shadow-xs'
      }
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <button
          type="button"
          disabled={disabledNav}
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-2.5 text-left transition-opacity hover:opacity-90 disabled:cursor-not-allowed"
        >
          <div
            className={
              isArcade
                ? 'flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm'
                : 'flex h-9 w-9 items-center justify-center rounded-md bg-white/15 text-white'
            }
          >
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <div
              className={`text-sm font-bold tracking-tight sm:text-base ${
                isArcade ? 'text-slate-900' : 'text-white'
              }`}
            >
              AZ-900 Trainer
            </div>
            <div className={`text-xs ${isArcade ? 'text-slate-500' : 'text-blue-100'}`}>
              Azure Fundamentals Prep
            </div>
          </div>
        </button>

        {/* Navigation Tabs */}
        <nav className="order-3 flex w-full items-center gap-1 overflow-x-auto pb-1 lg:order-2 lg:w-auto lg:pb-0">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={disabledNav}
                onClick={() => onNavigate(item.id)}
                className={`relative flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-all disabled:cursor-not-allowed disabled:opacity-60 ${
                  isArcade
                    ? active
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-700'
                    : active
                      ? 'bg-white text-[#0078D4] shadow-xs'
                      : 'text-blue-50 hover:bg-white/15'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
                {item.id === 'weakspots' && weakSpotCount > 0 && (
                  <span
                    className={`ml-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-bold leading-none ${
                      active
                        ? isArcade
                          ? 'bg-white/20 text-white'
                          : 'bg-blue-100 text-[#0078D4]'
                        : 'bg-amber-500 text-white'
                    }`}
                  >
                    {weakSpotCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Arcade Stats + Vibe Toggle */}
        <div className="order-2 flex items-center gap-2.5 lg:order-3">
          {isArcade && (
            <div className="hidden items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-3 py-1 text-xs font-semibold text-indigo-800 sm:flex">
              <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
              <span>{xp} XP</span>
              <span className="text-indigo-300">•</span>
              <span>Lvl {rank.level}</span>
              {currentStreak > 0 && (
                <>
                  <span className="text-indigo-300">•</span>
                  <span className="flex items-center gap-0.5 text-amber-600">
                    <Flame className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                    {currentStreak}
                  </span>
                </>
              )}
            </div>
          )}

          <div
            className={`flex items-center rounded-lg p-0.5 text-xs font-semibold ${
              isArcade
                ? 'border border-slate-200 bg-slate-100 text-slate-600'
                : 'border border-white/25 bg-black/15 text-blue-100'
            }`}
            role="group"
            aria-label="Theme Vibe Toggle"
          >
            <button
              type="button"
              onClick={() => onToggleTheme('arcade')}
              className={`flex items-center gap-1 rounded-md px-2.5 py-1 transition-all ${
                isArcade
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'hover:text-white'
              }`}
            >
              <Gamepad2 className="h-3.5 w-3.5" />
              <span>Arcade</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleTheme('exam')}
              className={`flex items-center gap-1 rounded-md px-2.5 py-1 transition-all ${
                !isArcade
                  ? 'bg-white text-[#0078D4] shadow-xs'
                  : 'hover:text-slate-900'
              }`}
            >
              <ClipboardCheck className="h-3.5 w-3.5" />
              <span>Exam</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
