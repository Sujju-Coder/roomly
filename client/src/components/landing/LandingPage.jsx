import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import RoomlyLogo from '../common/RoomlyLogo';

const HERO_STAGES = [
  {
    id: '01',
    label: 'Empty Shell',
    title: 'An empty room on Monday.',
    subtitle: '3D blueprint in minutes.',
    caption: 'Upload a single photo and enter your room dimensions. Roomly maps your floor plan and lighting automatically.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1600&q=85',
    filter: 'brightness(0.92) contrast(1.02) saturate(0.85)',
    overlayTint: 'rgba(29, 59, 42, 0.35)',
  },
  {
    id: '02',
    label: 'Oak & Walnut',
    title: 'Oak underfoot.',
    subtitle: 'Walnut on the wall.',
    caption: 'Test satin oak planks, matte alabaster plaster, and architectural wall finishes with physically based shading.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=85',
    filter: 'brightness(0.9) contrast(1.05) saturate(0.95)',
    overlayTint: 'rgba(29, 59, 42, 0.38)',
  },
  {
    id: '03',
    label: 'Built-In Shelving',
    title: 'Shelves built',
    subtitle: 'into the room.',
    caption: 'Snap cabinetry, media consoles, and wall units directly onto your 2D floor plan with 0.5ft grid precision.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=85',
    filter: 'brightness(0.9) contrast(1.06)',
    overlayTint: 'rgba(29, 59, 42, 0.4)',
  },
  {
    id: '04',
    label: 'Sofa & Seating',
    title: 'Somewhere',
    subtitle: 'to sink into.',
    caption: 'Drop modular sofas and accent lounge chairs from IKEA, Amazon, and Livabliss straight into your 3D room.',
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1600&q=85',
    filter: 'brightness(0.92) contrast(1.05)',
    overlayTint: 'rgba(29, 59, 42, 0.36)',
  },
  {
    id: '05',
    label: 'Warm Lighting',
    title: 'Soft pendant glow,',
    subtitle: 'layered textures.',
    caption: 'Balance afternoon window daylight with warm 3000K brass floor lamps and handwoven area rugs.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1600&q=85',
    filter: 'brightness(0.92) contrast(1.06)',
    overlayTint: 'rgba(29, 59, 42, 0.34)',
  },
  {
    id: '06',
    label: 'Lived-In Room',
    title: 'Books on the shelves,',
    subtitle: 'tea on the table.',
    caption: 'Every item in your finished 3D room is itemized in INR (₹) and ready to shop—100% free forever.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=85',
    filter: 'brightness(0.94) contrast(1.05)',
    overlayTint: 'rgba(29, 59, 42, 0.3)',
  },
];

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.14 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function LandingPage({ token, onStartDesigning, onOpenLogin, onOpenRegister }) {
  const heroTrackRef = useRef(null);
  const [activeStage, setActiveStage] = useState(0);
  const [stageProgress, setStageProgress] = useState(0);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroTrackRef.current) return;
      const rect = heroTrackRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;

      const scrolled = Math.min(Math.max(-rect.top, 0), totalScrollable);
      const ratio = scrolled / totalScrollable;
      setStageProgress(ratio);
      setPastHero(rect.bottom <= 80);

      const idx = Math.min(HERO_STAGES.length - 1, Math.floor(ratio * HERO_STAGES.length));
      setActiveStage(idx);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const jumpToStage = (idx) => {
    if (!heroTrackRef.current) return;
    const rect = heroTrackRef.current.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const totalScrollable = rect.height - window.innerHeight;
    const targetScroll = trackTop + (idx / (HERO_STAGES.length - 1)) * totalScrollable;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  const current = HERO_STAGES[activeStage];

  return (
    <div className="min-h-screen bg-[#F6F3EC] text-[#1F2923] selection:bg-[#1D3B2A] selection:text-white">
      {/* ==================== STICKY FOREST GREEN HEADER ==================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 px-6 sm:px-10 py-3.5 flex items-center justify-between transition-all duration-300 ${
          pastHero
            ? 'bg-[#1D3B2A]/95 backdrop-blur-md shadow-md border-b border-white/10'
            : 'bg-gradient-to-b from-[#152C1F]/85 via-[#1D3B2A]/45 to-transparent backdrop-blur-[4px]'
        }`}
      >
        <div className="flex items-center">
          <RoomlyLogo variant="light" showTagline={true} className="h-11 sm:h-12" />
        </div>

        <nav className="hidden md:flex items-center gap-8 text-xs font-medium tracking-wide text-white/90">
          <a href="#philosophy" className="hover:text-[#E8B858] transition">Studio</a>
          <a href="#materials" className="hover:text-[#E8B858] transition">Materials</a>
          <a href="#process" className="hover:text-[#E8B858] transition">How It Works</a>
          <a href="#rooms" className="hover:text-[#E8B858] transition">Living Rooms</a>
        </nav>

        <div className="flex items-center gap-3">
          {!token && (
            <button
              onClick={onOpenLogin}
              className="text-xs font-semibold text-white/90 hover:text-white px-3 py-2 transition"
            >
              Log In
            </button>
          )}
          <button
            onClick={token ? onStartDesigning : onOpenRegister || onStartDesigning}
            className="px-4 py-2 rounded-full bg-[#E8B858] text-[#1D3B2A] text-xs font-bold tracking-wide hover:brightness-105 transition shadow-lg"
          >
            {token ? 'Open Studio' : 'Sign Up'}
          </button>
        </div>
      </header>

      {/* ==================== 1. PINNED SCROLLYTELLING HERO (6 STAGES) ==================== */}
      <section ref={heroTrackRef} className="relative h-[440vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#1D3B2A]">
          {/* Crossfading Full-Bleed Architectural Room Stages */}
          {HERO_STAGES.map((stage, index) => {
            const isActive = index === activeStage;
            return (
              <div
                key={stage.id}
                className={`absolute inset-0 transition-all duration-1000 ease-out ${
                  isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.04]'
                }`}
              >
                <img
                  src={stage.image}
                  alt={stage.label}
                  style={{ filter: stage.filter }}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(to top, rgba(21,44,31,0.88) 0%, ${stage.overlayTint} 48%, rgba(21,44,31,0.5) 100%)`,
                  }}
                />
              </div>
            );
          })}

          {/* Bottom-Left Editorial Kinetic Typography */}
          <div className="relative z-20 h-full max-w-7xl mx-auto px-6 sm:px-10 pb-14 sm:pb-20 flex flex-col justify-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1D3B2A]/80 backdrop-blur-md border border-[#E8B858]/35 text-[11px] font-semibold text-[#E8B858] mb-5">
                <span>STAGE {current.id} / 06</span>
                <span>•</span>
                <span>{current.label.toUpperCase()}</span>
              </div>

              <h1
                key={current.id}
                className="font-serif-display text-4xl sm:text-6xl lg:text-[68px] font-normal text-[#FAF8F4] leading-[1.05] tracking-tight transition-all duration-500"
              >
                {current.title}
                <br />
                <span className="text-[#DCE8D6]">{current.subtitle}</span>
              </h1>

              <p className="text-sm sm:text-base text-[#F5F2EB]/85 max-w-md mt-5 leading-relaxed">
                {current.caption}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  onClick={onStartDesigning}
                  className="px-6 py-3.5 rounded-full bg-[#E8B858] text-[#1D3B2A] text-xs sm:text-sm font-bold tracking-wide hover:brightness-105 transition flex items-center gap-2 shadow-xl"
                >
                  <span>Start Designing Free</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={onOpenLogin}
                  className="px-5 py-3.5 rounded-full bg-[#1D3B2A]/80 hover:bg-[#1D3B2A] backdrop-blur-md border border-white/25 text-white text-xs sm:text-sm font-semibold transition"
                >
                  Try Live Demo Room
                </button>
              </div>
            </div>
          </div>

          {/* Right-Edge Vertical Room Progress Rail */}
          <div className="hidden lg:flex flex-col items-end justify-center gap-3.5 absolute right-8 top-1/2 -translate-y-1/2 z-30 bg-[#152C1F]/65 backdrop-blur-md px-4 py-4 rounded-2xl border border-white/10">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#DCE8D6]/80 mb-0.5">
              Room Progress
            </span>
            {HERO_STAGES.map((st, idx) => {
              const active = idx === activeStage;
              return (
                <button
                  key={st.id}
                  onClick={() => jumpToStage(idx)}
                  className="group flex items-center gap-3 text-right focus:outline-none"
                >
                  <span
                    className={`text-[11px] font-medium transition ${
                      active ? 'text-[#E8B858] font-bold' : 'text-white/65 group-hover:text-white'
                    }`}
                  >
                    {st.label}
                  </span>
                  <span
                    className={`h-[2px] transition-all duration-300 ${
                      active ? 'w-7 bg-[#E8B858]' : 'w-3 bg-white/35 group-hover:w-5'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Bottom Scroll Progress Hairline */}
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/15 z-30">
            <div
              className="h-full bg-[#E8B858] transition-all duration-150"
              style={{ width: `${Math.max(8, stageProgress * 100)}%` }}
            />
          </div>
        </div>
      </section>

      {/* ==================== 2. FOREST GREEN EDITORIAL PHILOSOPHY + METRICS ==================== */}
      <section id="philosophy" className="bg-[#1D3B2A] py-28 px-6 sm:px-10 border-t border-white/10 text-[#FAF8F4]">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="font-serif-display text-3xl sm:text-5xl lg:text-[54px] font-normal text-[#FAF8F4] leading-[1.12] max-w-3xl">
              Architects, 2D floor plans, and 3D lighting in one free studio.
            </h2>
          </Reveal>

          <div className="mt-14 grid lg:grid-cols-12 gap-12 items-start">
            <Reveal delay={120} className="lg:col-span-6 space-y-8">
              <p className="text-sm sm:text-base text-[#DCE8D6]/85 leading-relaxed max-w-lg">
                Roomly replaces guesswork with an interactive 2D + 3D spatial workspace. Drag furniture with 0.5ft
                grid snapping, test oak and walnut finishes, and see real Indian retail prices update live—without
                paying a rupee.
              </p>

              <div className="divide-y divide-white/15 border-y border-white/15">
                {[
                  { label: 'Platform access & 3D exports', value: '100% Free' },
                  { label: '2D floor plan to 3D sync speed', value: 'Real-Time' },
                  { label: 'Curated styles & retail furniture', value: 'INR (₹) Live' },
                ].map((stat) => (
                  <div key={stat.label} className="py-4 flex items-center justify-between">
                    <span className="text-xs sm:text-sm text-[#DCE8D6]/75">{stat.label}</span>
                    <span className="font-serif-display text-2xl sm:text-3xl text-[#E8B858]">{stat.value}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={220} className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1000&q=85"
                  alt="Warm minimalist interior joinery"
                  className="w-full h-[360px] object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================== 3. FULL-BLEED WARM GOLD STATEMENT BANNER ==================== */}
      <section className="bg-[#E8B858] text-[#1D3B2A] py-24 sm:py-32 px-6 sm:px-10">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="font-serif-display text-4xl sm:text-6xl lg:text-[66px] font-normal leading-[1.06] tracking-tight max-w-3xl">
              You see every piece in 3D before you order it.
            </h2>
            <p className="mt-6 text-sm sm:text-base text-[#1D3B2A]/85 max-w-xl leading-relaxed font-medium">
              Every sofa, coffee table, rug, and floor lamp in your 3D room is matched to real products from IKEA,
              Amazon, and Livabliss with exact dimensions and live INR pricing.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ==================== 4. "WHAT YOUR LIVING ROOM IS MADE OF" (CREAM PAPER SECTION) ==================== */}
      <section id="materials" className="bg-[#F6F3EC] text-[#1F2923] py-28 px-6 sm:px-10">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-widest text-[#4A6B56]">PBR Surface Shaders</span>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-normal text-[#1D3B2A] mt-2 mb-14">
              What your living room is made of.
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Walnut & Satin Oak',
                desc: 'Procedural hardwood plank shaders and walnut joinery tuned to natural daylight reflections.',
                image: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=800&q=85',
              },
              {
                title: 'Woven Linen & Bouclé',
                desc: 'Tactile upholstery weaves in warm cream, forest green, and terracotta across modular seating.',
                image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=85',
              },
              {
                title: 'Warm 3000K Light',
                desc: 'Soft pendant globes and brushed brass floor lamps balanced against sunlit window drapery.',
                image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&q=85',
              },
            ].map((mat, i) => (
              <Reveal key={mat.title} delay={i * 120}>
                <div className="group space-y-4">
                  <div className="overflow-hidden rounded-2xl bg-[#EAE4D7] border border-[#E2DBD0] aspect-[4/4.3]">
                    <img
                      src={mat.image}
                      alt={mat.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                    />
                  </div>
                  <h3 className="font-serif-display text-2xl text-[#1D3B2A] pt-1">{mat.title}</h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{mat.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 5. 4-STEP HORIZONTAL PROCESS + RECENT ROOMS (DEEP FOREST) ==================== */}
      <section id="process" className="bg-[#152C1F] text-[#FAF8F4] py-28 px-6 sm:px-10">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-normal text-[#FAF8F4] max-w-2xl leading-tight mb-16">
              How it goes, from empty photo to first evening in.
            </h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-24 border-b border-white/15">
            {[
              {
                num: '1',
                title: 'Upload & measure',
                desc: 'Snap your room photo and enter exact length, width, and target INR budget.',
              },
              {
                num: '2',
                title: 'Pick your 3D concept',
                desc: 'Compare 3 tailored room layouts with synchronized 2D plans and 3D views.',
              },
              {
                num: '3',
                title: 'Customize every finish',
                desc: 'Drag furniture on a 0.5ft grid, swap wall paint colors, and preview eye-level angles.',
              },
              {
                num: '4',
                title: 'Shop your exact BOQ',
                desc: 'Review your itemized INR cost summary and buy every piece directly from partner stores.',
              },
            ].map((step, i) => (
              <Reveal key={step.num} delay={i * 90}>
                <div className="space-y-3">
                  <div className="font-serif-display text-4xl text-[#E8B858]">{step.num}</div>
                  <h3 className="font-bold text-base text-white">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-[#DCE8D6]/75 leading-relaxed">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Recent Living Rooms Gallery */}
          <div id="rooms" className="pt-20">
            <Reveal>
              <h3 className="font-serif-display text-2xl sm:text-4xl text-[#FAF8F4] mb-10">
                Recent living rooms.
              </h3>
            </Reveal>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  location: 'Bandra • 14ft × 12ft',
                  desc: 'Walnut acoustic wall, cream boucle sofa, and warm pendant lighting • ₹1,14,486',
                  image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=85',
                },
                {
                  location: 'Powai • 16ft × 13ft',
                  desc: 'Scandinavian oak flooring, linen drapery, and reading corner • ₹98,500',
                  image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800&q=85',
                },
                {
                  location: 'Worli • 18ft × 14ft',
                  desc: 'Contemporary executive lounge with brass accents and plush seating • ₹1,54,900',
                  image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=85',
                },
              ].map((room, i) => (
                <Reveal key={room.location} delay={i * 100}>
                  <div
                    onClick={onStartDesigning}
                    className="group cursor-pointer space-y-3"
                  >
                    <div className="overflow-hidden rounded-2xl aspect-[16/10] bg-[#1D3B2A] border border-white/10">
                      <img
                        src={room.image}
                        alt={room.location}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                      />
                    </div>
                    <div className="font-serif-display text-xl text-white">{room.location}</div>
                    <p className="text-xs text-[#DCE8D6]/75 leading-relaxed">{room.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 6. WARM CREAM FINAL CTA (100% FREE) ==================== */}
      <section className="bg-[#FAF8F4] text-[#1F2923] py-24 sm:py-32 px-6 sm:px-10 border-t border-[#E5DFD2]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCE8D6] text-xs font-bold uppercase tracking-widest text-[#1D3B2A]">
              <Sparkles className="w-3.5 h-3.5" /> 100% Free Forever • No Plans
            </span>
            <h2 className="font-serif-display text-4xl sm:text-6xl font-normal text-[#1D3B2A] leading-[1.06] tracking-tight">
              Start with your room today.
            </h2>
            <p className="text-sm sm:text-base text-stone-600 max-w-md leading-relaxed">
              Every 2D floor plan tool, 3D material shader, and INR cost estimator is completely unlocked for free.
              Jump straight into the workspace.
            </p>
            <div className="pt-2 space-y-2 text-xs text-stone-700 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1D3B2A]" /> Unlimited 2D & 3D room projects
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1D3B2A]" /> No credit card or subscription required
              </div>
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-6">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E4DEC9] shadow-xl space-y-6">
              <div>
                <h3 className="font-serif-display text-2xl text-[#1D3B2A]">Launch Roomly Studio</h3>
                <p className="text-xs text-stone-500 mt-1">
                  Create a free account to save your designs, or open the pre-loaded demo room immediately.
                </p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={onStartDesigning}
                  className="w-full py-4 px-6 rounded-full bg-[#1D3B2A] text-white text-sm font-bold hover:bg-[#152C1F] transition flex items-center justify-center gap-2 shadow-lg shadow-[#1D3B2A]/15"
                >
                  <span>Start Designing Free</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={onOpenLogin}
                  className="w-full py-3.5 px-6 rounded-full bg-[#F6F3EC] border border-[#DED7C8] text-[#1D3B2A] text-sm font-semibold hover:bg-[#EAE4D7] transition"
                >
                  Open Pre-Loaded Demo Workspace
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Minimal Editorial Footer with Custom Roomly Logo */}
        <footer className="max-w-6xl mx-auto mt-20 pt-8 border-t border-[#E5DFD2] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <RoomlyLogo variant="dark" showTagline={true} className="h-11" />
          <div>Free 2D Floor Plan & 3D Interior Architecture Platform</div>
        </footer>
      </section>
    </div>
  );
}