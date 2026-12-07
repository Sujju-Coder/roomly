import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import RoomlyLogo from '../common/RoomlyLogo';

export default function AuthPage({
  authMode,
  setAuthMode,
  authForm,
  setAuthForm,
  authError,
  handleAuthSubmit,
  onBackHome,
}) {
  return (
    <div className="min-h-screen bg-[#F6F3EC] text-[#1F2923] grid lg:grid-cols-2 selection:bg-[#1D3B2A] selection:text-white">
      {/* Left Editorial Architectural Showcase */}
      <div className="hidden lg:block relative p-6">
        <div className="relative h-full rounded-[2rem] overflow-hidden bg-[#1D3B2A] shadow-2xl border border-[#1D3B2A]/15">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=85"
            alt="Roomly Interior Architecture"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#152C1F]/95 via-[#1D3B2A]/30 to-transparent flex flex-col justify-end p-10 text-white">
            {/* Bottom Editorial Headline */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#E8B858] uppercase tracking-widest">
                <span>2D Floor Plan</span>
                <span>•</span>
                <span>Live 3D Stage</span>
                <span>•</span>
                <span>INR (₹) BOQ</span>
              </div>
              <h2 className="font-serif-display text-4xl font-normal leading-tight text-[#FAF8F4]">
                Design. Visualize.
                <br />
                <span className="text-[#DCE8D6]">Live Better.</span>
              </h2>
              <p className="text-sm text-[#F5F2EB]/80 max-w-md leading-relaxed">
                Transform empty or outdated rooms into personalized 3D spaces with real Indian retail pricing—completely free forever.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Editorial Form Column */}
      <div className="flex flex-col justify-between p-6 sm:p-10">
        {/* Top Bar with Forest Green Back to Home Pill Button */}
        <div className="w-full max-w-md mx-auto flex items-center">
          <button
            type="button"
            onClick={onBackHome}
            className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#1D3B2A] hover:bg-[#152C1F] text-[#FAF8F4] border border-[#1D3B2A] text-xs font-semibold shadow-sm transition-all duration-200"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#E8B858] group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to Home</span>
          </button>
        </div>
        {/* Auth Card */}
        <div className="w-full max-w-md mx-auto my-auto bg-white rounded-[2rem] p-8 sm:p-10 border border-[#E4DEC9] shadow-xl shadow-[#1D3B2A]/5">
          <div className="mb-6">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-block focus:outline-none hover:opacity-90 transition"
              title="Return to Roomly Home"
            >
              <RoomlyLogo variant="dark" className="h-12" />
            </button>
          </div>

          <h1 className="font-serif-display text-3xl font-normal text-[#1D3B2A]">
            {authMode === 'login' ? 'Welcome Back.' : 'Create Free Studio.'}
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1.5 mb-6 leading-relaxed">
            {authMode === 'login'
              ? 'Sign in with the pre-filled demo account or your credentials.'
              : 'Start designing your rooms in 2D & 3D today—100% free.'}
          </p>

          {authError && (
            <div className="mb-4 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
              {authError}
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            {authMode === 'register' && (
              <div>
                <label className="block text-xs font-bold text-[#1D3B2A] mb-1.5">Full Name</label>
                <input
                  type="text"
                  required
                  value={authForm.fullName || ''}
                  onChange={(e) => setAuthForm({ ...authForm, fullName: e.target.value })}
                  placeholder="Sujal Sharma"
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#DED7C8] text-sm focus:outline-none focus:border-[#1D3B2A] focus:bg-white transition"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#1D3B2A] mb-1.5">Email Address</label>
              <input
                type="email"
                required
                value={authForm.email || ''}
                onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#DED7C8] text-sm focus:outline-none focus:border-[#1D3B2A] focus:bg-white transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1D3B2A] mb-1.5">Password</label>
              <input
                type="password"
                required
                value={authForm.password || ''}
                onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#DED7C8] text-sm focus:outline-none focus:border-[#1D3B2A] focus:bg-white transition"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#1D3B2A] text-white font-bold text-sm hover:bg-[#152C1F] transition flex items-center justify-center gap-2 shadow-lg shadow-[#1D3B2A]/15 mt-2"
            >
              <span>{authMode === 'login' ? 'Sign In to Workspace' : 'Create Free Account'}</span>
              <ArrowRight className="w-4 h-4 text-[#E8B858]" />
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-stone-100 text-center text-xs text-stone-500">
            {authMode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button
              type="button"
              onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
              className="font-bold text-[#1D3B2A] hover:underline"
            >
              {authMode === 'login' ? 'Sign Up Free' : 'Log In'}
            </button>
          </div>
        </div>

        <div className="w-full max-w-md mx-auto text-center text-[11px] text-stone-400">
          Free 2D Floor Plan &amp; 3D Interior Architecture Platform
        </div>
      </div>
    </div>
  );
}