import React from 'react';
import {
  LayoutDashboard,
  Sparkles,
  Image as ImageIcon,
  ShoppingBag,
  IndianRupee,
  Bot,
  Settings,
  Search,
  Bell,
  HelpCircle,
  LogOut,
} from 'lucide-react';
import { useRoomlyStore } from '../../store/useRoomlyStore';
import RoomlyLogo from '../common/RoomlyLogo';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'create', label: 'Create Design', icon: Sparkles },
  { id: 'gallery', label: 'My Gallery', icon: ImageIcon },
  { id: 'store', label: 'Product Store', icon: ShoppingBag },
  { id: 'budget', label: 'Budget Estimator', icon: IndianRupee },
  { id: 'assistant', label: 'AI Assistant', icon: Bot },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function WorkspaceShell({ activePage, setActivePage, children }) {
  const { user, logout } = useRoomlyStore();

  return (
    <div className="min-h-screen flex bg-[#F6F3EC] text-[#1F2923] selection:bg-[#1D3B2A] selection:text-white">
      {/* Fixed Left Deep Forest Green Sidebar */}
      <aside className="w-64 bg-[#1D3B2A] text-white flex flex-col justify-between shrink-0 sticky top-0 h-screen border-r border-white/10">
        <div>
          {/* Custom Pendant-Lamp Roomly Logo (Click to return to Landing Page) */}
          <div
            onClick={() => setActivePage('home')}
            title="Back to Landing Page"
            className="px-6 py-4 flex items-center cursor-pointer border-b border-white/10 hover:bg-white/5 transition"
          >
            <RoomlyLogo variant="light" className="h-11" />
          </div>

          {/* Navigation Links */}
          <nav className="px-3 py-5 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                activePage === item.id ||
                (item.id === 'create' && ['results', 'editor', 'compare'].includes(activePage));
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActivePage(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#4A6B56] text-white shadow-sm'
                      : 'text-emerald-100/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Sign Out */}
        <div className="p-4 border-t border-white/10">
          <button
            type="button"
            onClick={() => {
              logout();
              setActivePage('home');
            }}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-medium text-emerald-100/80 hover:bg-white/10 hover:text-white transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Right Main Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Utility Header */}
        <header className="h-16 bg-[#F6F3EC]/90 backdrop-blur-md border-b border-[#E4DEC9] px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="relative w-80">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search designs, furniture, or styles..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#E4DEC9] text-sm focus:outline-none focus:border-[#1D3B2A] transition"
            />
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActivePage('assistant')}
              className="p-2 rounded-full bg-white border border-[#E4DEC9] text-stone-600 hover:text-[#1D3B2A] transition"
              title="AI Design Help"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="p-2 rounded-full bg-white border border-[#E4DEC9] text-stone-600 hover:text-[#1D3B2A] relative transition"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="w-2 h-2 rounded-full bg-[#E8B858] absolute top-1.5 right-1.5" />
            </button>
            <div
              onClick={() => setActivePage('settings')}
              className="flex items-center gap-2.5 pl-2 cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-full bg-[#1D3B2A] text-[#FAF8F4] flex items-center justify-center font-semibold text-sm group-hover:bg-[#152C1F] transition">
                {(user?.fullName || 'S')[0].toUpperCase()}
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-sm font-semibold leading-tight text-[#1D3B2A]">
                  {user?.fullName || 'Sujal Bhostekar'}
                </div>
                <div className="text-[11px] text-[#4A6B56] font-medium">Open Studio</div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 lg:p-8 max-w-[1440px] w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}