import React from 'react';
import { Sparkles, ArrowUpRight, Layers, ShoppingBag, IndianRupee } from 'lucide-react';

export default function DashboardView({
  user,
  designs = [],
  products = [],
  activeDesign,
  setActiveDesign,
  setPage,
  formatINR,
}) {
  return (
    <div className="space-y-10">
      {/* Editorial Architectural Hero Banner */}
      <div className="relative overflow-hidden rounded-[2rem] bg-[#152C1F] text-[#FAF8F4] border border-[#1D3B2A] shadow-2xl shadow-[#1D3B2A]/10">
        <img
          src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1400&q=85"
          alt="Roomly Editorial Interior"
          className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#152C1F] via-[#1D3B2A]/95 to-[#1D3B2A]/75" />

        <div className="relative z-10 p-8 sm:p-11 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-bold text-[#E8B858] uppercase tracking-[0.2em]">
              <span>2D Floor Plan</span>
              <span>•</span>
              <span>Live 3D Stage</span>
              <span>•</span>
              <span>INR (₹) BOQ</span>
            </div>

            <h1 className="font-serif-display text-3xl sm:text-5xl font-normal tracking-tight leading-[1.1] text-[#FAF8F4]">
              Welcome back,{' '}
              <span className="text-[#DCE8D6] italic">
                {user?.fullName?.split(' ')[0] || 'Sujal'}.
              </span>
            </h1>

            <p className="text-[#F5F2EB]/80 text-sm sm:text-base leading-relaxed max-w-xl">
              Transform empty or outdated spaces into personalized 3D rooms with real Indian retail
              pricing—ready whenever inspiration strikes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setPage('gallery')}
              className="px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/15 text-[#FAF8F4] font-semibold text-xs sm:text-sm transition"
            >
              Browse Gallery
            </button>
            <button
              type="button"
              onClick={() => setPage('create')}
              className="px-6 py-3.5 rounded-full bg-[#E8B858] hover:bg-[#dfb04d] text-[#1D3B2A] font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition"
            >
              <Sparkles className="w-4 h-4" />
              <span>Create New Design</span>
            </button>
          </div>
        </div>
      </div>

      {/* Editorial Metric Cards */}
      <div className="grid sm:grid-cols-3 gap-6">
        <div
          onClick={() => setPage('gallery')}
          className="group cursor-pointer bg-white p-7 rounded-[1.75rem] border border-[#E4DEC9] hover:border-[#1D3B2A]/40 shadow-sm hover:shadow-lg hover:shadow-[#1D3B2A]/5 transition-all"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold text-[#4A6B56] uppercase tracking-[0.15em]">
              <Layers className="w-3.5 h-3.5" />
              Saved Room Designs
            </span>
            <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-stone-400 group-hover:text-[#1D3B2A] transition">
              View <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="font-serif-display text-4xl sm:text-5xl font-normal text-[#1D3B2A] mt-3">
            {designs.length}
          </div>
          <p className="text-xs text-stone-500 mt-2">Active concepts in your studio archive</p>
        </div>

        <div
          onClick={() => setPage('store')}
          className="group cursor-pointer bg-white p-7 rounded-[1.75rem] border border-[#E4DEC9] hover:border-[#1D3B2A]/40 shadow-sm hover:shadow-lg hover:shadow-[#1D3B2A]/5 transition-all"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold text-[#4A6B56] uppercase tracking-[0.15em]">
              <ShoppingBag className="w-3.5 h-3.5" />
              Matched Retail Products
            </span>
            <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-stone-400 group-hover:text-[#1D3B2A] transition">
              Catalog <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="font-serif-display text-4xl sm:text-5xl font-normal text-[#1D3B2A] mt-3">
            {products.length}
          </div>
          <p className="text-xs text-stone-500 mt-2">Curated Indian furniture &amp; lighting SKUs</p>
        </div>

        <div
          onClick={() => setPage('budget')}
          className="group cursor-pointer bg-white p-7 rounded-[1.75rem] border border-[#E4DEC9] hover:border-[#1D3B2A]/40 shadow-sm hover:shadow-lg hover:shadow-[#1D3B2A]/5 transition-all"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold text-[#4A6B56] uppercase tracking-[0.15em]">
              <IndianRupee className="w-3.5 h-3.5" />
              Active Design Estimate
            </span>
            <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-stone-400 group-hover:text-[#1D3B2A] transition">
              BOQ <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="font-serif-display text-4xl sm:text-5xl font-normal text-[#1D3B2A] mt-3">
            {formatINR(activeDesign?.costEstimate?.grandTotal || 122486)}
          </div>
          <p className="text-xs text-stone-500 mt-2">Live itemized INR (₹) cost breakdown</p>
        </div>
      </div>

      {/* Recent Designs Section */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-[11px] font-bold text-[#4A6B56] uppercase tracking-[0.2em]">
              Studio Archive
            </div>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-normal text-[#1D3B2A] mt-1">
              Recent Designs
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setPage('gallery')}
            className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-white hover:bg-[#1D3B2A] text-[#1D3B2A] hover:text-[#FAF8F4] border border-[#E4DEC9] hover:border-[#1D3B2A] text-xs font-semibold transition"
          >
            View All Gallery
          </button>
        </div>

        {designs.length === 0 ? (
          <div className="bg-white rounded-[2rem] p-14 border border-[#E4DEC9] text-center space-y-4">
            <p className="font-serif-display text-xl text-[#1D3B2A]">Your studio canvas is empty.</p>
            <p className="text-stone-500 text-xs sm:text-sm max-w-md mx-auto">
              Upload a room photo or enter dimensions to generate your first 2D floor plan and 3D
              render.
            </p>
            <button
              type="button"
              onClick={() => setPage('create')}
              className="px-6 py-3 rounded-full bg-[#1D3B2A] hover:bg-[#152C1F] text-white text-xs font-bold transition"
            >
              Generate Your First Room
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-7">
            {designs.slice(0, 3).map((d) => (
              <div
                key={d.id}
                className="group bg-white rounded-[1.75rem] overflow-hidden border border-[#E4DEC9] shadow-sm hover:shadow-xl hover:shadow-[#1D3B2A]/5 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-52 overflow-hidden bg-[#1D3B2A]">
                  <img
                    src={
                      d.previewImgUrl ||
                      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80'
                    }
                    alt={d.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#152C1F]/60 via-transparent to-transparent" />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#152C1F]/85 backdrop-blur-md border border-white/10 text-[#DCE8D6] text-[11px] font-semibold">
                    {d.matchScore}% Match
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-bold text-[#4A6B56] uppercase tracking-wider mb-1">
                      {d.roomType || 'Living Room'}
                    </div>
                    <h3 className="font-serif-display text-xl font-normal text-[#1D3B2A] leading-snug capitalize">
                      {d.title?.toLowerCase()}
                    </h3>
                  </div>

                  <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">
                        Est. BOQ
                      </div>
                      <div className="text-base font-bold text-[#1D3B2A]">
                        {formatINR(d.costEstimate?.grandTotal)}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveDesign(d);
                        setPage('editor');
                      }}
                      className="px-4 py-2.5 rounded-full bg-[#1D3B2A] hover:bg-[#152C1F] text-[#FAF8F4] text-xs font-semibold transition"
                    >
                      Open 2D/3D Editor
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}