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
  Crown,
  LogOut,
} from 'lucide-react';
import { useRoomlyStore } from '../../store/useRoomlyStore';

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
    <div className="min-h-screen flex bg-[#F6F3EC] text-[#1F2923]">
      {/* Fixed Left Deep Forest Green Sidebar */}
      <aside className="w-64 bg-[#1D3B2A] text-white flex flex-col justify-between shrink-0 sticky top-0 h-screen">
        <div>
          {/* Brand Logo */}
          <div
            onClick={() => setActivePage('home')}
            className="px-6 py-5 flex items-center gap-2.5 cursor-pointer border-b border-white/10"
          >
            <div className="w-8 h-8 rounded-lg bg-[#E8B858] text-[#1D3B2A] flex items-center justify-center font-bold text-lg">
              R
            </div>
            <div>
              <div className="font-serif-display font-bold text-xl tracking-tight leading-none">Roomly</div>
              <div className="text-[10px] text-emerald-200/70 tracking-wider uppercase mt-0.5">
                Design. Visualize. Live Better.
              </div>
            </div>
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

        {/* Bottom Upgrade to Pro Card */}
        <div className="p-4 space-y-3">
          <div className="bg-[#264B36] border border-white/10 rounded-2xl p-4">
            <div className="flex items-center gap-2 text-[#E8B858] font-semibold text-sm mb-1">
              <Crown className="w-4 h-4" />
              <span>Upgrade to Pro</span>
            </div>
            <p className="text-xs text-emerald-100/75 leading-relaxed mb-3">
              Unlock unlimited 4K AI renders, 360° VR walkthroughs, and priority product matching.
            </p>
            <button
              onClick={() => setActivePage('settings')}
              className="w-full py-2 rounded-lg bg-[#E8B858] text-[#1D3B2A] font-semibold text-xs hover:brightness-105 transition"
            >
              Upgrade Now
            </button>
          </div>

          <button
            onClick={() => {
              logout();
              setActivePage('home');
            }}
            className="w-full flex items-center justify-center gap-2 py-2 text-xs text-emerald-200/75 hover:text-white transition"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Right Main Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Utility Header */}
        <header className="h-16 bg-[#F6F3EC] border-b border-[#E5DFD2] px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="relative w-80">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search designs, furniture, or styles..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#E5DFD2] text-sm focus:outline-none focus:border-[#1D3B2A]"
            />
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setActivePage('assistant')}
              className="p-2 rounded-full bg-white border border-[#E5DFD2] text-stone-600 hover:text-[#1D3B2A]"
              title="AI Design Help"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-full bg-white border border-[#E5DFD2] text-stone-600 hover:text-[#1D3B2A] relative">
              <Bell className="w-4 h-4" />
              <span className="w-2 h-2 rounded-full bg-[#E8B858] absolute top-1.5 right-1.5" />
            </button>
            <div
              onClick={() => setActivePage('settings')}
              className="flex items-center gap-2.5 pl-2 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-full bg-[#1D3B2A] text-white flex items-center justify-center font-semibold text-sm">
                {(user?.fullName || 'S')[0].toUpperCase()}
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-sm font-semibold leading-tight">{user?.fullName || 'Sujal Bhostekar'}</div>
                <div className="text-[11px] text-stone-500">{user?.plan || 'FREE'} Plan</div>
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