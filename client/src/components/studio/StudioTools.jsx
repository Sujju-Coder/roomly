import React, { useState } from 'react';
import {
  Download,
  ExternalLink,
  Star,
  Send,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  SlidersHorizontal,
} from 'lucide-react';

// ==================== BEFORE & AFTER COMPARISON ====================
export function CompareView({ activeDesign, onBackToEditor }) {
  const [compareSlider, setCompareSlider] = useState(52);

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold text-[#4A6B56] uppercase tracking-[0.2em]">
            Spatial Transformation
          </div>
          <h1 className="font-serif-display text-3xl font-normal text-[#1D3B2A] mt-0.5">
            Before &amp; After Comparison
          </h1>
        </div>
        <button
          type="button"
          onClick={onBackToEditor}
          className="px-5 py-2.5 rounded-full bg-[#1D3B2A] hover:bg-[#152C1F] text-[#FAF8F4] text-xs font-semibold flex items-center gap-2 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to 2D/3D Studio</span>
        </button>
      </div>

      <div className="relative h-[480px] rounded-[2rem] overflow-hidden border border-[#E4DEC9] shadow-lg select-none bg-[#EAE5D9]">
        <img
          src={
            activeDesign?.previewImgUrl ||
            'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=85'
          }
          alt="After AI Redesign"
          className="w-full h-full object-cover"
        />

        <div
          style={{ width: `${compareSlider}%` }}
          className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-[#E3B554]"
        >
          <img
            src={
              activeDesign?.originalImgUrl ||
              'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&q=80'
            }
            alt="Before Original Room"
            className="w-full h-full object-cover max-w-none"
            style={{ width: '1024px' }}
          />
        </div>

        {/* Divider Handle */}
        <div
          style={{ left: `${compareSlider}%` }}
          className="absolute inset-y-0 -translate-x-1/2 pointer-events-none flex items-center justify-center"
        >
          <div className="w-9 h-9 rounded-full bg-[#1D3B2A] border-2 border-[#E3B554] text-[#FAF8F4] shadow-xl flex items-center justify-center">
            <SlidersHorizontal className="w-4 h-4" />
          </div>
        </div>

        <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md text-white text-xs font-semibold">
          Before (Original)
        </span>
        <span className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-[#1D3B2A]/90 backdrop-blur-md text-[#E3B554] text-xs font-semibold">
          After ({activeDesign?.styleName || 'AI Redesigned'})
        </span>

        <input
          type="range"
          min={5}
          max={95}
          value={compareSlider}
          onChange={(e) => setCompareSlider(Number(e.target.value))}
          aria-label="Before and after comparison slider"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>
    </div>
  );
}

// ==================== CURATED PRODUCT STORE ====================
export function StoreView({ products = [], activeDesign, onAddToScene, formatINR }) {
  const [storeCategory, setStoreCategory] = useState('All');
  const [addedId, setAddedId] = useState(null);

  const categories = ['All', 'Sofa', 'Table', 'Chair', 'Lighting', 'Decor'];
  const filtered = products.filter(
    (p) => storeCategory === 'All' || p.category?.name === storeCategory
  );

  const handleAdd = (product) => {
    onAddToScene?.(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1600);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold text-[#4A6B56] uppercase tracking-[0.2em]">
            Indian Retail Catalog
          </div>
          <h1 className="font-serif-display text-3xl font-normal text-[#1D3B2A] mt-0.5">
            Curated Furniture &amp; Decor
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Add real-world pieces directly into your 2D/3D studio scene or shop retail partners.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setStoreCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition ${
                storeCategory === cat
                  ? 'bg-[#1D3B2A] text-[#FAF8F4] border-[#1D3B2A]'
                  : 'bg-white text-[#1D3B2A] border-[#E4DEC9] hover:border-[#1D3B2A]/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="group bg-white rounded-[1.75rem] overflow-hidden border border-[#E4DEC9] shadow-sm hover:shadow-xl hover:shadow-[#1D3B2A]/5 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="relative h-52 overflow-hidden bg-[#FAF8F4]">
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-xs font-semibold text-amber-700 flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-500 text-amber-500" /> {p.rating}
                </span>
              </div>

              <div className="p-5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#4A6B56]">
                  {p.brand}
                </div>
                <h3 className="font-serif-display text-lg font-normal text-[#1D3B2A] mt-0.5">
                  {p.name}
                </h3>
                <p className="text-xs text-stone-500 mt-1">{p.dimensions}</p>
                <div className="text-lg font-bold text-[#1D3B2A] mt-3">
                  {formatINR(p.priceInr)}
                </div>
              </div>
            </div>

            <div className="px-5 pb-5 space-y-2.5">
              {activeDesign && (
                <button
                  type="button"
                  onClick={() => handleAdd(p)}
                  className="w-full py-2.5 rounded-full bg-[#1D3B2A] hover:bg-[#152C1F] text-[#FAF8F4] text-xs font-semibold transition flex items-center justify-center gap-1.5"
                >
                  {addedId === p.id ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#E3B554]" />
                      <span>Added to {activeDesign.title}</span>
                    </>
                  ) : (
                    <span>+ Place in Active Room</span>
                  )}
                </button>
              )}

              <div className="flex flex-wrap gap-1.5">
                {p.shoppingLinks?.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F6F3EC] text-[11px] font-semibold text-[#1D3B2A] hover:bg-[#DCE8D6] transition"
                  >
                    Buy on {link.retailer} <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==================== BUDGET & BOQ ESTIMATOR ====================
export function BudgetView({ activeDesign, formatINR }) {
  const objects = activeDesign?.roomData?.objects || [];
  const materialsTotal = activeDesign?.costEstimate?.materialsTotal || 18500;
  const laborTotal = activeDesign?.costEstimate?.laborTotal || 12000;
  const grandTotal = activeDesign?.costEstimate?.grandTotal || 114486;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold text-[#4A6B56] uppercase tracking-[0.2em]">
            Bill of Quantities
          </div>
          <h1 className="font-serif-display text-3xl font-normal text-[#1D3B2A] mt-0.5">
            Interior Cost &amp; BOQ Estimator
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Itemized Indian Rupee (₹) breakdown for{' '}
            <span className="font-semibold text-[#1D3B2A]">
              {activeDesign?.title || 'Active Concept'}
            </span>
            .
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="px-5 py-2.5 rounded-full bg-[#1D3B2A] hover:bg-[#152C1F] text-[#FAF8F4] text-xs font-semibold flex items-center gap-2 transition"
        >
          <Download className="w-4 h-4 text-[#E3B554]" />
          <span>Export PDF Quote</span>
        </button>
      </div>

      <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-[#E4DEC9] shadow-sm space-y-5">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#EAE4D7] text-[11px] uppercase tracking-wider text-stone-500">
              <th className="py-3">Item / Specification</th>
              <th className="py-3">Category</th>
              <th className="py-3 text-right">Estimated Price (INR)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0EBE1]">
            {objects.map((obj) => (
              <tr key={obj.id}>
                <td className="py-3.5 font-semibold text-[#1D3B2A]">{obj.name}</td>
                <td className="py-3.5 text-stone-500">{obj.category}</td>
                <td className="py-3.5 text-right font-semibold">{formatINR(obj.priceInr)}</td>
              </tr>
            ))}
            <tr>
              <td className="py-3.5 font-medium text-[#1D3B2A]">
                Wall Paint &amp; Flooring Materials
              </td>
              <td className="py-3.5 text-stone-500">Civil &amp; Finishes</td>
              <td className="py-3.5 text-right font-semibold">{formatINR(materialsTotal)}</td>
            </tr>
            <tr>
              <td className="py-3.5 font-medium text-[#1D3B2A]">
                Installation &amp; Carpenter Labor
              </td>
              <td className="py-3.5 text-stone-500">Execution</td>
              <td className="py-3.5 text-right font-semibold">{formatINR(laborTotal)}</td>
            </tr>
          </tbody>
        </table>

        <div className="bg-[#DCE8D6] rounded-2xl p-5 flex items-center justify-between text-[#1D3B2A]">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#4A6B56]">
              All-Inclusive Project Estimate
            </div>
            <div className="font-bold text-base mt-0.5">Grand Total BOQ</div>
          </div>
          <span className="font-serif-display text-3xl font-normal">
            {formatINR(grandTotal)}
          </span>
        </div>
      </div>
    </div>
  );
}

// ==================== AI INTERIOR ASSISTANT CHAT ====================
export function AssistantView({ chatMessages, chatInput, setChatInput, handleSendChat }) {
  const prompts = [
    'Suggest a sofa under ₹20,000',
    'Best curtain color for this palette',
    'How to make a compact bathroom feel larger?',
  ];

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-[2rem] border border-[#E4DEC9] shadow-sm overflow-hidden flex flex-col h-[calc(100vh-120px)]">
      <div className="bg-[#1D3B2A] text-[#FAF8F4] px-6 py-4 flex items-center justify-between">
        <div>
          <h2 className="font-serif-display text-xl font-normal flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#E3B554]" />
            <span>Roomly AI Interior Consultant</span>
          </h2>
          <p className="text-xs text-[#DCE8D6]/80 mt-0.5">
            Ask about layouts, palette pairings, lighting temperatures, or budget swaps.
          </p>
        </div>
      </div>

      <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-[#FAF8F4]">
        {chatMessages.map((m, idx) => (
          <div
            key={idx}
            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-md px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                m.role === 'user'
                  ? 'bg-[#1D3B2A] text-white rounded-br-none'
                  : 'bg-white border border-[#E4DEC9] text-[#1D3B2A] rounded-bl-none shadow-2xs'
              }`}
            >
              {m.message}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-white border-t border-[#E4DEC9] space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {prompts.map((chip) => (
            <button
              type="button"
              key={chip}
              onClick={() => handleSendChat(chip)}
              className="px-3 py-1 rounded-full bg-[#F6F3EC] text-xs font-medium text-[#1D3B2A] hover:bg-[#DCE8D6] transition"
            >
              {chip}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
            placeholder="Ask your AI interior designer..."
            className="flex-1 px-4 py-2.5 rounded-full bg-[#FAF8F4] border border-[#E2DBD0] text-sm focus:outline-none focus:border-[#1D3B2A]"
          />
          <button
            type="button"
            onClick={() => handleSendChat()}
            className="px-5 py-2.5 rounded-full bg-[#1D3B2A] hover:bg-[#152C1F] text-white flex items-center gap-1.5 text-xs font-semibold transition"
          >
            <Send className="w-3.5 h-3.5 text-[#E3B554]" />
            <span>Send</span>
          </button>
        </div>
      </div>
    </div>
  );
}