import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Pipette, Sparkles, Plus } from 'lucide-react';

const STYLES = [
  'Modern',
  'Minimalist',
  'Luxury',
  'Scandinavian',
  'Industrial',
  'Bohemian',
  'Traditional Indian',
  'Japandi',
];

const PALETTES = [
  { name: 'Forest & Cream', c: ['#F3EEDF', '#1F4A37', '#C9A57B', '#E3B554'] },
  { name: 'Terracotta & Sand', c: ['#F1E4D3', '#B5543C', '#D9B99A', '#2F3F36'] },
  { name: 'Sage & Walnut', c: ['#E8EDE3', '#5C7F67', '#6B4A3A', '#E8C27A'] },
  { name: 'Charcoal & Brass', c: ['#ECEBE6', '#23282B', '#B8924F', '#7FA79A'] },
  { name: 'Coastal Linen', c: ['#F3F0E8', '#4E7488', '#D8C7AE', '#8FB3C4'] },
  { name: 'Midnight & Ochre', c: ['#EDE7DA', '#18233E', '#D1962F', '#6E8DB8'] },
  { name: 'Blush & Travertine', c: ['#F6E9E4', '#D69C94', '#DCCDB6', '#5B4A44'] },
];

const MANUAL_SWATCHES = [
  '#F5F2EB', '#EAE3D2', '#D9CBB8', '#B8B0A2',
  '#1D3B2A', '#4A6B56', '#6B7755', '#8FA395',
  '#4B6B7C', '#1B263B', '#C8A782', '#9C523B',
  '#C48B7F', '#6E4E37', '#8D5B3C', '#C98A3E',
  '#E8B858', '#B5945B', '#232825', '#4A4E4C',
];

const SLOT_LABELS = ['Walls', 'Primary', 'Wood', 'Accent'];

const SPACE_OPTIONS = [
  { value: 'LIVING_ROOM', label: 'Living Room' },
  { value: 'BEDROOM', label: 'Bedroom' },
  { value: 'KITCHEN', label: 'Kitchen' },
  { value: 'BATHROOM', label: 'Bathroom' },
  { value: 'DINING_ROOM', label: 'Dining Room' },
  { value: 'OFFICE', label: 'Home Office' },
];

const PIPELINE = [
  'Reading your room',
  'Laying out furniture',
  'Building 3D scene',
  'Pricing every item',
];

const css = `
.rm-cd {
  --bg: #F6F3EC;
  --panel: rgba(255, 255, 255, 0.88);
  --surface: #FAF8F3;
  --line: rgba(29, 59, 42, 0.22);
  --line2: #E4DEC9;
  --gold: #E3B554;
  --ink: #1D3B2A;
  --mut: #6A756E;
  --green: #1D3B2A;
  height: calc(100vh - 96px);
  max-height: 820px;
  min-height: 600px;
  border-radius: 26px;
  padding: 20px 26px 22px;
  color: var(--ink);
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border: 1px solid var(--line2);
  background:
    radial-gradient(820px 440px at 8% -10%, rgba(220, 232, 214, 0.72), transparent 62%),
    radial-gradient(680px 420px at 100% 100%, rgba(227, 181, 84, 0.16), transparent 60%),
    var(--bg);
}
.rm-cd:before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.65;
  background-image:
    linear-gradient(rgba(29, 59, 42, 0.045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(29, 59, 42, 0.045) 1px, transparent 1px);
  background-size: 40px 40px;
  -webkit-mask-image: radial-gradient(ellipse at 30% 20%, #000 0%, transparent 75%);
  mask-image: radial-gradient(ellipse at 30% 20%, #000 0%, transparent 75%);
}
.rm-cd * { box-sizing: border-box; }
.rm-cd > * { position: relative; }
.rm-cd h1 {
  font-family: 'Playfair Display', Georgia, serif;
  font-weight: 500;
  font-size: 30px;
  line-height: 1.08;
  margin: 0;
  letter-spacing: -0.01em;
  color: var(--ink);
}
.rm-cd .sub {
  color: var(--mut);
  margin: 3px 0 0;
  font-size: 12.5px;
}
.rm-cd .head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 14px;
  flex-shrink: 0;
}
.rm-cd .live {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px 15px;
  border: 1px solid var(--line2);
  border-radius: 999px;
  background: #FFFFFF;
  box-shadow: 0 4px 14px -4px rgba(29, 59, 42, 0.08);
  font-size: 12px;
  font-weight: 600;
  color: var(--ink);
  white-space: nowrap;
}
.rm-cd .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #2E6E50;
  box-shadow: 0 0 0 0 rgba(46, 110, 80, 0.45);
  animation: rmping 2s infinite;
}
@keyframes rmping {
  70% { box-shadow: 0 0 0 8px rgba(46, 110, 80, 0); }
  100% { box-shadow: 0 0 0 0 rgba(46, 110, 80, 0); }
}
.rm-cd .grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 0.96fr) minmax(0, 1.08fr);
  gap: 18px;
}
.rm-cd .glass {
  background: var(--panel);
  border: 1px solid var(--line2);
  border-radius: 24px;
  backdrop-filter: blur(18px);
  box-shadow: 0 20px 50px -24px rgba(29, 59, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.9);
  min-height: 0;
}
.rm-cd .stage {
  padding: 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
}
.rm-cd .view {
  position: relative;
  flex: 1;
  min-height: 0;
  border-radius: 16px;
  overflow: hidden;
  background: #EAE5D9 center/cover no-repeat;
  cursor: pointer;
  border: 1px solid var(--line2);
}
.rm-cd .view:after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(16, 40, 28, 0.12), rgba(16, 40, 28, 0.48));
  pointer-events: none;
}
.rm-cd .corner {
  position: absolute;
  width: 22px;
  height: 22px;
  border: 2px solid var(--gold);
  z-index: 3;
  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.35));
}
.rm-cd .c1 { top: 12px; left: 12px; border-right: 0; border-bottom: 0; }
.rm-cd .c2 { top: 12px; right: 12px; border-left: 0; border-bottom: 0; }
.rm-cd .c3 { bottom: 12px; left: 12px; border-right: 0; border-top: 0; }
.rm-cd .c4 { bottom: 12px; right: 12px; border-left: 0; border-top: 0; }
.rm-cd .scan {
  position: absolute;
  left: 0;
  right: 0;
  height: 75px;
  z-index: 2;
  pointer-events: none;
  background: linear-gradient(180deg, transparent, rgba(227, 181, 84, 0.3), transparent);
  border-bottom: 1.5px solid rgba(227, 181, 84, 0.9);
  animation: rmscan 4.5s ease-in-out infinite;
}
@keyframes rmscan {
  0% { top: -75px; }
  100% { top: 100%; }
}
.rm-cd .tag {
  position: absolute;
  z-index: 4;
  padding: 7px 11px;
  border-radius: 11px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(29, 59, 42, 0.14);
  backdrop-filter: blur(10px);
  font-size: 10.5px;
  color: var(--mut);
  line-height: 1.25;
  box-shadow: 0 6px 16px -6px rgba(0, 0, 0, 0.2);
}
.rm-cd .tag b {
  display: block;
  font-size: 13.5px;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}
.rm-cd .tag.a { top: 22px; left: 22px; }
.rm-cd .tag.b { top: 22px; right: 22px; text-align: right; }
.rm-cd .swap {
  position: absolute;
  z-index: 4;
  right: 22px;
  bottom: 22px;
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: var(--ink);
  color: #FAF8F4;
  font: 600 12px 'Plus Jakarta Sans', sans-serif;
  cursor: pointer;
  box-shadow: 0 8px 20px -6px rgba(16, 40, 28, 0.55);
  transition: transform 0.15s, background 0.15s;
}
.rm-cd .swap:hover {
  transform: scale(1.03);
  background: #142B1E;
}
.rm-cd .row2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  flex-shrink: 0;
}
.rm-cd label.f {
  display: block;
  font-size: 11px;
  font-weight: 600;
  color: var(--mut);
  margin-bottom: 5px;
}
.rm-cd .in {
  width: 100%;
  height: 40px;
  padding: 0 13px;
  border-radius: 12px;
  border: 1px solid var(--line2);
  background: var(--surface);
  color: var(--ink);
  font: 600 13px 'Plus Jakarta Sans', sans-serif;
  outline: 0;
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
}
.rm-cd .in:focus {
  border-color: var(--ink);
  background: #FFFFFF;
  box-shadow: 0 0 0 3px rgba(29, 59, 42, 0.08);
}
.rm-cd .console {
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
}
.rm-cd .dims {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.rm-cd .sec {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--mut);
  margin-bottom: 7px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.rm-cd .chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.rm-cd .chip {
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid var(--line2);
  background: var(--surface);
  color: var(--ink);
  font: 500 12px 'Plus Jakarta Sans', sans-serif;
  cursor: pointer;
  transition: all 0.2s;
}
.rm-cd .chip:hover {
  border-color: var(--line);
  background: #FFFFFF;
}
.rm-cd .chip.on {
  background: var(--ink);
  color: #FAF8F4;
  border-color: var(--ink);
  box-shadow: 0 6px 16px -6px rgba(29, 59, 42, 0.55);
  font-weight: 600;
}

/* Circular Swatch Palette Cards */
.rm-cd .pal {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 9px;
}
.rm-cd .sw {
  position: relative;
  padding: 10px 10px 11px;
  border-radius: 18px;
  border: 1px solid var(--line2);
  background: linear-gradient(180deg, #FFFFFF 0%, #FAF8F3 100%);
  color: var(--ink);
  text-align: left;
  font: 600 11px 'Plus Jakarta Sans', sans-serif;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  box-shadow: 0 2px 8px -2px rgba(29, 59, 42, 0.06);
}
.rm-cd .sw:hover {
  transform: translateY(-2px);
  border-color: rgba(29, 59, 42, 0.35);
  box-shadow: 0 12px 24px -10px rgba(29, 59, 42, 0.22);
}
.rm-cd .sw.on {
  border-color: var(--ink);
  background: #FFFFFF;
  transform: translateY(-1px);
  box-shadow:
    0 0 0 1.5px var(--ink),
    0 12px 24px -10px rgba(29, 59, 42, 0.28);
}
.rm-cd .circles {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  padding-left: 2px;
}
.rm-cd .circle-sw {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid #FFFFFF;
  margin-left: -7px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.16);
  transition: transform 0.2s ease, margin 0.2s ease;
  flex-shrink: 0;
}
.rm-cd .circle-sw:first-child {
  margin-left: 0;
}
.rm-cd .sw:hover .circle-sw {
  margin-left: -3px;
}
.rm-cd .sw:hover .circle-sw:first-child {
  margin-left: 0;
}
.rm-cd .sw-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.rm-cd .sw-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--gold);
  box-shadow: 0 0 0 2.5px rgba(227, 181, 84, 0.38);
  flex-shrink: 0;
}
.rm-cd .sw-custom {
  border-style: dashed;
  border-color: rgba(29, 59, 42, 0.35);
  background: linear-gradient(135deg, #FAF8F3 0%, #F1ECE1 100%);
}
.rm-cd .circle-wheel {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid #FFFFFF;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.16);
  background: conic-gradient(
    from 45deg,
    #1D3B2A,
    #4A6B56,
    #E8B858,
    #9C523B,
    #4B6B7C,
    #1D3B2A
  );
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
}

/* Custom Palette Inline Studio */
.rm-cd .custom-box {
  padding: 11px 12px;
  border-radius: 16px;
  border: 1px solid var(--line);
  background: #FAF8F3;
  display: flex;
  flex-direction: column;
  gap: 9px;
  box-shadow: inset 0 1px 3px rgba(29, 59, 42, 0.05);
}
.rm-cd .slots {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 7px;
}
.rm-cd .slot-btn {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 8px;
  border-radius: 999px;
  border: 1px solid var(--line2);
  background: #FFFFFF;
  color: var(--ink);
  text-align: left;
  cursor: pointer;
  transition: all 0.15s;
}
.rm-cd .slot-btn.on {
  border-color: var(--ink);
  box-shadow: 0 0 0 1px var(--ink);
  background: #DCE8D6;
}
.rm-cd .swatches {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}
.rm-cd .dot-sw {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 1.5px solid #FFFFFF;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);
  cursor: pointer;
  transition: transform 0.15s, box-shadow 0.15s;
}
.rm-cd .dot-sw:hover { transform: scale(1.18); }
.rm-cd .dot-sw.on {
  border: 2px solid var(--ink);
  box-shadow: 0 0 0 2px var(--gold);
  transform: scale(1.18);
}

/* Primary CTA */
.rm-cd .go {
  position: relative;
  height: 48px;
  border: 0;
  border-radius: 999px;
  cursor: pointer;
  overflow: hidden;
  color: #FAF8F4;
  font: 700 14px 'Plus Jakarta Sans', sans-serif;
  background: linear-gradient(90deg, #1D3B2A, #28513A);
  box-shadow: 0 10px 26px -8px rgba(29, 59, 42, 0.55);
  transition: transform 0.2s, box-shadow 0.2s;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
.rm-cd .go:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 14px 32px -8px rgba(29, 59, 42, 0.7);
}
.rm-cd .go:disabled { cursor: default; }
.rm-cd .go .prog {
  position: absolute;
  inset: 0 auto 0 0;
  background: rgba(227, 181, 84, 0.28);
  transition: width 0.5s ease;
}
.rm-cd .go span {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 7px;
}
.rm-cd .steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  font-size: 11px;
  font-weight: 500;
  color: var(--mut);
  flex-shrink: 0;
}
.rm-cd .steps div {
  padding-top: 7px;
  border-top: 2px solid var(--line2);
  transition: all 0.3s;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.rm-cd .steps .done {
  border-color: var(--ink);
  color: var(--ink);
  font-weight: 600;
}
@media (max-width: 1024px) {
  .rm-cd { height: auto; max-height: none; overflow: visible; padding: 20px 16px; }
  .rm-cd .grid { grid-template-columns: 1fr; }
  .rm-cd .view { min-height: 240px; }
  .rm-cd .pal { grid-template-columns: repeat(2, 1fr); }
  .rm-cd .head { flex-direction: column; align-items: flex-start; }
}
@media (prefers-reduced-motion: reduce) {
  .rm-cd .scan, .rm-cd .dot { animation: none; }
}
`;

export function CreateDesignView({ roomForm, setRoomForm, handleGenerateDesign, generating }) {
  const [stage, setStage] = useState(-1);
  const [isCustomizingPalette, setIsCustomizingPalette] = useState(false);
  const [activeSlot, setActiveSlot] = useState(0);
  const fileRef = useRef(null);
  const timer = useRef(null);

  const area = Math.max(0, Number(roomForm.lengthFt || 0) * Number(roomForm.widthFt || 0));
  const running = generating || (stage >= 0 && stage < PIPELINE.length);

  const matchedPalette = PALETTES.find(
    (p) => JSON.stringify(p.c) === JSON.stringify(roomForm.palette)
  );
  const activePaletteName = matchedPalette ? matchedPalette.name : 'Custom Palette';

  useEffect(() => () => clearInterval(timer.current), []);

  const pickPhoto = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setRoomForm({
        ...roomForm,
        photo: file,
        photoPreview: URL.createObjectURL(file),
      });
    }
  };

  const updateSlotColor = (hex) => {
    const next = [...(roomForm.palette || PALETTES[0].c)];
    next[activeSlot] = hex;
    setRoomForm({ ...roomForm, palette: next });
  };

  const onFormSubmit = (e) => {
    e.preventDefault();
    if (running) return;
    setStage(0);
    let s = 0;
    timer.current = setInterval(() => {
      s += 1;
      setStage(Math.min(s, PIPELINE.length - 1));
      if (s >= PIPELINE.length) {
        clearInterval(timer.current);
      }
    }, 900);
    handleGenerateDesign(e);
  };

  return (
    <form onSubmit={onFormSubmit} className="rm-cd">
      <style>{css}</style>

      <div className="head">
        <div>
          <h1>New room design</h1>
          <p className="sub">
            Add a photo, set your room and budget, and Roomly builds 2D and 3D concepts with a priced item list.
          </p>
        </div>
        <div className="live">
          <span className="dot" />
          <span>
            {area} sq.ft · {roomForm.styleName} · {activePaletteName}
          </span>
        </div>
      </div>

      <div className="grid">
        {/* Left Stage: Room Photo with Scanner HUD */}
        <section className="glass stage" aria-label="Room photo">
          <div
            className="view"
            style={roomForm.photoPreview ? { backgroundImage: `url(${roomForm.photoPreview})` } : undefined}
            onClick={() => fileRef.current?.click()}
          >
            <i className="corner c1" />
            <i className="corner c2" />
            <i className="corner c3" />
            <i className="corner c4" />
            <div className="scan" />
            <div className="tag a">
              Floor area<b>{area} sq.ft</b>
            </div>
            <div className="tag b">
              Room size<b>{roomForm.lengthFt} × {roomForm.widthFt} ft</b>
            </div>
            <button
              type="button"
              className="swap"
              onClick={(e) => {
                e.stopPropagation();
                fileRef.current?.click();
              }}
            >
              {roomForm.photoPreview ? 'Change room photo' : 'Upload room photo'}
            </button>
            <input ref={fileRef} type="file" accept="image/*" hidden onChange={pickPhoto} />
          </div>

          <div className="row2">
            <div>
              <label className="f" htmlFor="rn">Room name</label>
              <input
                id="rn"
                className="in"
                value={roomForm.name}
                onChange={(e) => setRoomForm({ ...roomForm, name: e.target.value })}
              />
            </div>
            <div>
              <label className="f" htmlFor="st">Space type</label>
              <select
                id="st"
                className="in"
                value={roomForm.roomType}
                onChange={(e) => setRoomForm({ ...roomForm, roomType: e.target.value })}
              >
                {SPACE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Right Console: Dimensions, Style, Circular Palettes & Generate */}
        <section className="glass console" aria-label="Design settings">
          <div className="dims">
            <div>
              <label className="f">Length (ft)</label>
              <input
                className="in"
                type="number"
                min="4"
                value={roomForm.lengthFt}
                onChange={(e) => setRoomForm({ ...roomForm, lengthFt: Number(e.target.value) })}
              />
            </div>
            <div>
              <label className="f">Width (ft)</label>
              <input
                className="in"
                type="number"
                min="4"
                value={roomForm.widthFt}
                onChange={(e) => setRoomForm({ ...roomForm, widthFt: Number(e.target.value) })}
              />
            </div>
            <div>
              <label className="f">Budget (₹ INR)</label>
              <input
                className="in"
                type="number"
                step="5000"
                min="0"
                value={roomForm.budgetInr}
                onChange={(e) => setRoomForm({ ...roomForm, budgetInr: Number(e.target.value) })}
              />
            </div>
          </div>

          <div>
            <div className="sec">Interior style</div>
            <div className="chips">
              {STYLES.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={'chip' + (roomForm.styleName === s ? ' on' : '')}
                  onClick={() => setRoomForm({ ...roomForm, styleName: s })}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="sec">
              <span>Color palette</span>
              {isCustomizingPalette && (
                <button
                  type="button"
                  onClick={() => setIsCustomizingPalette(false)}
                  style={{
                    background: 'none',
                    border: 0,
                    color: 'var(--ink)',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  ← Back to themes
                </button>
              )}
            </div>

            {!isCustomizingPalette ? (
              <div className="pal">
                {PALETTES.map((p) => {
                  const isOn = JSON.stringify(roomForm.palette) === JSON.stringify(p.c);
                  return (
                    <button
                      key={p.name}
                      type="button"
                      className={'sw' + (isOn ? ' on' : '')}
                      onClick={() => setRoomForm({ ...roomForm, palette: p.c })}
                    >
                      <div className="circles">
                        {p.c.map((c) => (
                          <span
                            key={c}
                            className="circle-sw"
                            style={{ backgroundColor: c }}
                          />
                        ))}
                      </div>
                      <div className="sw-label">
                        <span>{p.name}</span>
                        {isOn && <span className="sw-dot" />}
                      </div>
                    </button>
                  );
                })}

                <button
                  type="button"
                  className={'sw sw-custom' + (!matchedPalette ? ' on' : '')}
                  onClick={() => setIsCustomizingPalette(true)}
                >
                  <div className="circles">
                    {!matchedPalette ? (
                      (roomForm.palette || []).map((c, idx) => (
                        <span
                          key={idx}
                          className="circle-sw"
                          style={{ backgroundColor: c }}
                        />
                      ))
                    ) : (
                      <span className="circle-wheel">
                        <Plus style={{ width: 13, height: 13 }} />
                      </span>
                    )}
                  </div>
                  <div className="sw-label">
                    <span>Custom palette</span>
                    {!matchedPalette && <span className="sw-dot" />}
                  </div>
                </button>
              </div>
            ) : (
              <div className="custom-box">
                <div className="slots">
                  {(roomForm.palette || PALETTES[0].c).map((hex, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={'slot-btn' + (activeSlot === idx ? ' on' : '')}
                      onClick={() => setActiveSlot(idx)}
                    >
                      <span
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: '50%',
                          background: hex,
                          border: '1.5px solid #FFFFFF',
                          boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
                          flexShrink: 0,
                        }}
                      />
                      <div>
                        <div style={{ fontSize: 10, fontWeight: 700 }}>{SLOT_LABELS[idx]}</div>
                        <div style={{ fontSize: 8.5, color: 'var(--mut)' }}>{hex}</div>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="swatches">
                  {MANUAL_SWATCHES.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      className={
                        'dot-sw' +
                        (roomForm.palette?.[activeSlot]?.toUpperCase() === hex ? ' on' : '')
                      }
                      style={{ background: hex }}
                      onClick={() => updateSlotColor(hex)}
                    />
                  ))}
                  <label
                    title="Pick custom hex color"
                    className="dot-sw"
                    style={{
                      background: '#FFFFFF',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Pipette style={{ width: 11, height: 11, color: 'var(--ink)' }} />
                    <input
                      type="color"
                      value={roomForm.palette?.[activeSlot] || '#E3B554'}
                      onChange={(e) => updateSlotColor(e.target.value.toUpperCase())}
                      style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
                    />
                  </label>
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="f" htmlFor="nt">
              Furniture or lighting preferences (optional)
            </label>
            <input
              id="nt"
              className="in"
              placeholder="e.g. L-shaped sofa, warm 3000K lighting, no glass tables"
              value={roomForm.requirements}
              onChange={(e) => setRoomForm({ ...roomForm, requirements: e.target.value })}
            />
          </div>

          <button type="submit" className="go" disabled={running}>
            <div
              className="prog"
              style={{
                width: running ? `${((Math.max(0, stage) + 1) / PIPELINE.length) * 100}%` : '0%',
              }}
            />
            <span>
              <Sparkles style={{ width: 15, height: 15, color: 'var(--gold)' }} />
              {running
                ? `${PIPELINE[Math.max(0, stage)]}…`
                : 'Generate interior concepts'}
            </span>
          </button>

          <div className="steps" aria-live="polite">
            {PIPELINE.map((p, i) => (
              <div key={p} className={running && stage >= i ? 'done' : ''}>
                {p}
              </div>
            ))}
          </div>
        </section>
      </div>
    </form>
  );
}

export function ResultsView({
  generatedBatch,
  designs,
  activeDesign,
  setActiveDesign,
  setViewMode,
  setPage,
  formatINR,
}) {
  const concepts = generatedBatch.length ? generatedBatch : designs.slice(0, 3);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold text-[#4A6B56] uppercase tracking-[0.2em]">
            Generated Concepts
          </div>
          <h1 className="font-serif-display text-3xl sm:text-4xl font-normal text-[#1D3B2A] mt-1">
            AI Room Proposals
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Compare spatial layouts and open any concept in the synchronized 2D/3D studio.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPage('editor')}
          className="px-6 py-3 rounded-full bg-[#1D3B2A] hover:bg-[#152C1F] text-[#FAF8F4] text-xs font-semibold flex items-center gap-2 self-start sm:self-auto"
        >
          <span>Continue to Split Editor</span>
          <ArrowRight className="w-4 h-4 text-[#E8B858]" />
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-7">
        {concepts.map((item) => {
          const isSelected = activeDesign?.id === item.id;
          return (
            <div
              key={item.id}
              className={`group bg-white rounded-[1.75rem] overflow-hidden border-2 transition-all duration-300 flex flex-col ${
                isSelected ? 'border-[#1D3B2A] shadow-xl shadow-[#1D3B2A]/10' : 'border-[#E4DEC9] shadow-sm'
              }`}
            >
              <div className="relative h-56 overflow-hidden bg-[#1D3B2A]">
                <img
                  src={
                    item.previewImgUrl ||
                    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80'
                  }
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-[#152C1F]/90 backdrop-blur-md text-[#E8B858] text-xs font-bold">
                  {item.matchScore}% Match
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <h3 className="font-serif-display text-xl font-normal text-[#1D3B2A] capitalize">
                    {item.title?.toLowerCase()}
                  </h3>
                  <div className="text-sm font-bold text-[#4A6B56] mt-1.5">
                    Est. BOQ: {formatINR(item.costEstimate?.grandTotal)}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveDesign(item);
                        setViewMode('2D');
                        setPage('editor');
                      }}
                      className="py-2 rounded-full border border-[#1D3B2A] text-[#1D3B2A] hover:bg-[#F6F3EC] text-xs font-semibold transition"
                    >
                      2D Plan
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveDesign(item);
                        setViewMode('3D');
                        setPage('editor');
                      }}
                      className="py-2 rounded-full border border-[#1D3B2A] text-[#1D3B2A] hover:bg-[#F6F3EC] text-xs font-semibold transition"
                    >
                      3D View
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveDesign(item);
                      setViewMode('SPLIT');
                      setPage('editor');
                    }}
                    className="w-full py-2.5 rounded-full bg-[#1D3B2A] hover:bg-[#152C1F] text-[#FAF8F4] text-xs font-semibold transition"
                  >
                    Open Split 2D/3D Editor
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}