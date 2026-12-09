import React, { useState } from 'react';
import { Sparkles, SplitSquareHorizontal } from 'lucide-react';

const ROOM_FILTERS = ['All', 'LIVING_ROOM', 'BEDROOM', 'KITCHEN', 'BATHROOM', 'DINING_ROOM', 'OFFICE'];

export default function GalleryView({ designs = [], setActiveDesign, setPage, formatINR }) {
  const [filter, setFilter] = useState('All');

  const filteredDesigns = designs.filter(
    (d) => filter === 'All' || (d.roomType || 'LIVING_ROOM') === filter
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold text-[#4A6B56] uppercase tracking-[0.2em]">
            Saved Concepts ({designs.length})
          </div>
          <h1 className="font-serif-display text-3xl sm:text-4xl font-normal text-[#1D3B2A] mt-1">
            My Design Gallery
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setPage('create')}
          className="px-6 py-3 rounded-full bg-[#1D3B2A] hover:bg-[#152C1F] text-[#FAF8F4] text-xs font-semibold flex items-center gap-2 self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4 text-[#E8B858]" />
          <span>New Room Design</span>
        </button>
      </div>

      {/* Room Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {ROOM_FILTERS.map((cat) => (
          <button
            type="button"
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full text-xs font-semibold border transition ${
              filter === cat
                ? 'bg-[#1D3B2A] text-[#FAF8F4] border-[#1D3B2A]'
                : 'bg-white text-[#1D3B2A] border-[#E4DEC9] hover:border-[#1D3B2A]/40'
            }`}
          >
            {cat === 'All' ? 'All Spaces' : cat.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      {filteredDesigns.length === 0 ? (
        <div className="bg-white rounded-[2rem] p-14 border border-[#E4DEC9] text-center space-y-4">
          <p className="font-serif-display text-xl text-[#1D3B2A]">No designs in this category yet.</p>
          <button
            type="button"
            onClick={() => setPage('create')}
            className="px-6 py-3 rounded-full bg-[#1D3B2A] text-white text-xs font-semibold"
          >
            Create a Room Concept
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-7">
          {filteredDesigns.map((d) => (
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
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#152C1F]/85 backdrop-blur-md text-[#DCE8D6] text-[11px] font-semibold">
                  {d.matchScore}% Match
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-bold text-[#4A6B56] uppercase tracking-wider mb-1">
                    {(d.roomType || 'LIVING_ROOM').replace('_', ' ')}
                  </div>
                  <h3 className="font-serif-display text-xl font-normal text-[#1D3B2A] capitalize">
                    {d.title?.toLowerCase()}
                  </h3>
                </div>

                <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">
                      Est. BOQ
                    </div>
                    <div className="text-base font-bold text-[#1D3B2A]">
                      {formatINR(d.costEstimate?.grandTotal)}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveDesign(d);
                        setPage('compare');
                      }}
                      title="Before & After"
                      className="p-2.5 rounded-full bg-[#F6F3EC] hover:bg-[#DCE8D6] text-[#1D3B2A] transition"
                    >
                      <SplitSquareHorizontal className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveDesign(d);
                        setPage('editor');
                      }}
                      className="px-4 py-2.5 rounded-full bg-[#1D3B2A] hover:bg-[#152C1F] text-[#FAF8F4] text-xs font-semibold transition"
                    >
                      Open 2D/3D
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}