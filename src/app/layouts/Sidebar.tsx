import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, BookOpen, FileText,
  CheckSquare, Settings, LogOut, Radio, School, Menu, X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/auth.store';
import { useLogout } from '@/hooks/useAuth';

interface NavItem { label: string; to: string; icon: React.ElementType; }

const principalNav: NavItem[] = [
  { label: 'Dashboard', to: '/dashboard/principal', icon: LayoutDashboard },
  { label: 'Setup Wizard', to: '/dashboard/principal/setup', icon: Settings },
  { label: 'Content Approval', to: '/dashboard/principal/approval', icon: CheckSquare },
];

const teacherNav: NavItem[] = [
  { label: 'Dashboard', to: '/dashboard/teacher', icon: LayoutDashboard },
  { label: 'My Classes', to: '/dashboard/teacher/classes', icon: BookOpen },
  { label: 'Upload Content', to: '/dashboard/teacher/upload', icon: FileText },
  { label: 'My Content', to: '/dashboard/teacher/content', icon: Radio },
];

const studentNav: NavItem[] = [
  { label: 'Dashboard', to: '/dashboard/student', icon: LayoutDashboard },
  { label: 'My Class', to: '/dashboard/student/class', icon: BookOpen },
  { label: 'Content Feed', to: '/dashboard/student/feed', icon: Radio },
];

export const Sidebar = () => {
  const { user, school } = useAuthStore();
  const logout = useLogout();
  const [open, setOpen] = useState(false);

  const navItems = user?.role === 'PRINCIPAL' ? principalNav
    : user?.role === 'TEACHER' ? teacherNav
      : studentNav;

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-5 border-b border-gray-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Radio className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-bold text-lg">EduCast</span>
        </div>
        {/* Close button — mobile only */}
        <button onClick={() => setOpen(false)} className="lg:hidden text-gray-400 hover:text-white">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* School badge */}
      {school && (
        <div className="px-4 py-3 border-b border-gray-800">
          <div className="flex items-center gap-2 p-2 bg-gray-800 rounded-lg">
            <School className="w-4 h-4 text-blue-400 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs text-gray-400 truncate">{school.name}</p>
              <p className="text-xs font-mono text-blue-400">{school.schoolCode}</p>
            </div>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ label, to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to.split('/').length === 3}
            onClick={() => setOpen(false)}
            className={({ isActive }) => cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
              isActive ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800'
            )}
          >
            <Icon className="w-4 h-4" />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* User + logout */}
      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-semibold shrink-0">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-sm text-white font-medium truncate">{user?.name}</p>
            <p className="text-xs text-gray-400 capitalize">{user?.role?.toLowerCase()}</p>
          </div>
        </div>
        <button
          onClick={() => logout.mutate()}
          className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-gray-900 border-b border-gray-800 px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
            <Radio className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-white font-bold">EduCast</span>
        </div>
        <button onClick={() => setOpen(true)} className="text-gray-400 hover:text-white p-1">
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile overlay */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/60"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile drawer */}
      <div className={cn(
        'lg:hidden fixed top-0 left-0 h-full w-64 bg-gray-900 z-50 transition-transform duration-300',
        open ? 'translate-x-0' : '-translate-x-full'
      )}>
        <SidebarContent />
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 h-screen bg-gray-900 fixed left-0 top-0 z-40">
        <SidebarContent />
      </aside>
    </>
  );
};