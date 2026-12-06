import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  Play,
  Upload,
  CheckCircle2,
  MousePointer,
  Move,
  Maximize2,
  RotateCw,
  Trash2,
  Undo2,
  Redo2,
  Save,
  Download,
  ExternalLink,
  Star,
  Send,
  SlidersHorizontal,
  Layers,
  SplitSquareHorizontal,
  Box,
  Map,
} from 'lucide-react';
import api from './services/api';
import { useRoomlyStore } from './store/useRoomlyStore';
import WorkspaceShell from './components/layout/WorkspaceShell';
import DesignCanvas from './components/editor/DesignCanvas';

const formatINR = (num) => `₹${Number(num || 0).toLocaleString('en-IN')}`;

export default function App() {
  const {
    user,
    token,
    login,
    register,
    fetchInitialData,
    designs,
    generatedBatch,
    activeDesign,
    setActiveDesign,
    generateRoomDesigns,
    viewMode,
    setViewMode,
    activeTool,
    setActiveTool,
    selectedObjectId,
    setSelectedObjectId,
    updateRoomData,
    undo,
    redo,
    saveActiveDesign,
    products,
    styles,
  } = useRoomlyStore();

  const [page, setPage] = useState(token ? 'dashboard' : 'home');
  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({
    fullName: 'Sujal Bhostekar',
    email: 'sujal@example.com',
    password: 'password123',
  });
  const [authError, setAuthError] = useState('');

  // Create Design Form State
  const [roomForm, setRoomForm] = useState({
    name: 'Modern Living Room',
    roomType: 'LIVING_ROOM',
    lengthFt: 14,
    widthFt: 12,
    heightFt: 10,
    styleName: 'Modern',
    budgetInr: 120000,
    palette: ['#F5F2EB', '#1D3B2A', '#C8A782', '#E8B858'],
    requirements: 'Warm ambient lighting, cozy 3-seater sofa, indoor plants, and clutter-free coffee table.',
    photo: null,
    photoPreview: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80',
  });
  const [generating, setGenerating] = useState(false);

  // Editor Inspector State
  const [inspectorTab, setInspectorTab] = useState('CUSTOMIZE');
  const [saveToast, setSaveToast] = useState('');
  const [storeCategory, setStoreCategory] = useState('All');

  // AI Assistant Chat State
  const [chatMessages, setChatMessages] = useState([
    {
      role: 'assistant',
      message:
        'Hello! I am your Roomly AI Interior Designer. Ask me about furniture under ₹20,000, curtain pairings, or space-saving layouts.',
    },
  ]);
  const [chatInput, setChatInput] = useState('');

  // Before/After Slider
  const [compareSlider, setCompareSlider] = useState(52);

  useEffect(() => {
    fetchInitialData();
  }, [token]);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      if (authMode === 'login') {
        await login(authForm.email, authForm.password);
      } else {
        await register(authForm.fullName, authForm.email, authForm.password);
      }
      setPage('dashboard');
    } catch (err) {
      setAuthError(err.response?.data?.message || 'Authentication failed');
    }
  };

  const handleGenerateDesign = async (e) => {
    e.preventDefault();
    setGenerating(true);
    try {
      const fd = new FormData();
      fd.append('name', roomForm.name);
      fd.append('roomType', roomForm.roomType);
      fd.append('lengthFt', roomForm.lengthFt);
      fd.append('widthFt', roomForm.widthFt);
      fd.append('heightFt', roomForm.heightFt);
      fd.append('styleName', roomForm.styleName);
      fd.append('budgetInr', roomForm.budgetInr);
      fd.append('palette', JSON.stringify(roomForm.palette));
      fd.append('requirements', roomForm.requirements);
      if (roomForm.photo) fd.append('photo', roomForm.photo);

      await generateRoomDesigns(fd);
      setPage('results');
    } catch (err) {
      alert(err.response?.data?.message || 'Error generating designs');
    } finally {
      setGenerating(false);
    }
  };

  const handleSendChat = async (customText) => {
    const msg = customText || chatInput;
    if (!msg.trim()) return;
    setChatMessages((prev) => [...prev, { role: 'user', message: msg }]);
    setChatInput('');
    try {
      const { data } = await api.post('/chat', { message: msg, designId: activeDesign?.id });
      setChatMessages((prev) => [...prev, { role: 'assistant', message: data.message }]);
    } catch {
      setChatMessages((prev) => [
        ...prev,
        { role: 'assistant', message: 'Pair warm cream walls (#F5F2EB) with natural oak wood and emerald accents.' },
      ]);
    }
  };

  // ==================== 1. PUBLIC LANDING PAGE ====================
  if (page === 'home') {
    return (
      <div className="min-h-screen bg-[#F6F3EC] text-[#1F2923]">
        <header className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#1D3B2A] text-[#E8B858] flex items-center justify-center font-bold text-lg">
              R
            </div>
            <span className="font-serif-display font-bold text-2xl text-[#1D3B2A]">Roomly</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-700">
            <a href="#features" className="hover:text-[#1D3B2A]">Features</a>
            <a href="#gallery" className="hover:text-[#1D3B2A]">Gallery</a>
            <a href="#pricing" className="hover:text-[#1D3B2A]">Pricing</a>
          </nav>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setAuthMode('login');
                setPage('auth');
              }}
              className="px-4 py-2 text-sm font-semibold text-[#1D3B2A] hover:underline"
            >
              Login
            </button>
            <button
              onClick={() => {
                setAuthMode('register');
                setPage('auth');
              }}
              className="px-5 py-2.5 rounded-full bg-[#1D3B2A] text-white text-sm font-semibold hover:bg-[#152C1F] transition"
            >
              Get Started
            </button>
          </div>
        </header>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-12 lg:py-20 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DCE8D6] text-[#1D3B2A] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> AI-Powered 2D & 3D Interior Architecture
            </span>
            <h1 className="font-serif-display text-4xl lg:text-6xl font-bold text-[#1D3B2A] leading-tight">
              Design Your Dream Space with AI
            </h1>
            <p className="text-stone-600 text-lg leading-relaxed">
              Upload any room photo, enter your dimensions and INR budget, and customize photorealistic 2D floor plans
              and interactive 3D interiors with real shoppable furniture.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => setPage(token ? 'create' : 'auth')}
                className="flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1D3B2A] text-white font-semibold hover:bg-[#152C1F] transition shadow-md"
              >
                Start Designing <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPage('auth')}
                className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#E0D9CA] text-[#1D3B2A] font-semibold hover:bg-stone-50 transition"
              >
                <Play className="w-4 h-4 fill-[#1D3B2A]" /> Watch Demo
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1100&q=85"
                alt="Luxury Warm Living Room"
                className="w-full h-[440px] object-cover"
              />
              <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md p-4 rounded-2xl flex items-center justify-between shadow-lg">
                <div>
                  <div className="text-xs font-semibold text-[#4A6B56]">AI MATCH SCORE: 98%</div>
                  <div className="font-bold text-[#1D3B2A]">Modern Warm Minimalist Living Room</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-stone-500">Est. Budget</div>
                  <div className="font-bold text-[#1D3B2A]">₹1,14,486</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Preview */}
        <section id="gallery" className="max-w-7xl mx-auto px-6 py-14">
          <h2 className="font-serif-display text-3xl font-bold text-[#1D3B2A] mb-8">Curated AI Design Styles</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(styles.length ? styles.slice(0, 4) : []).map((st) => (
              <div key={st.id} className="bg-white rounded-2xl overflow-hidden border border-[#E6DFD1] shadow-sm">
                <img src={st.previewUrl} alt={st.name} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="font-bold text-[#1D3B2A]">{st.name}</h3>
                  <p className="text-xs text-stone-500 mt-1">{st.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // ==================== 2. LOGIN / REGISTER SPLIT SCREEN ====================
  if (page === 'auth') {
    return (
      <div className="min-h-screen bg-[#F6F3EC] grid lg:grid-cols-2">
        <div className="hidden lg:block relative p-6">
          <div className="relative h-full rounded-3xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1100&q=85"
              alt="Interior"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1D3B2A]/90 via-[#1D3B2A]/30 to-transparent flex flex-col justify-end p-10 text-white">
              <div className="font-serif-display text-3xl font-bold mb-2">Design. Visualize. Live Better.</div>
              <p className="text-sm text-emerald-100/85 max-w-md">
                Transform empty or outdated rooms into personalized 3D spaces with real Indian retail pricing.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center p-6">
          <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-[#E6DFD1] shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-[#1D3B2A] text-[#E8B858] flex items-center justify-center font-bold">
                R
              </div>
              <span className="font-serif-display font-bold text-xl text-[#1D3B2A]">Roomly</span>
            </div>

            <h2 className="font-serif-display text-2xl font-bold text-[#1D3B2A]">
              {authMode === 'login' ? 'Welcome Back!' : 'Create Account'}
            </h2>
            <p className="text-sm text-stone-500 mt-1 mb-6">
              {authMode === 'login'
                ? 'Sign in with the pre-filled demo account or your credentials.'
                : 'Start designing your rooms in 2D & 3D today.'}
            </p>

            {authError && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-700 text-xs font-medium">{authError}</div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authMode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={authForm.fullName}
                    onChange={(e) => setAuthForm({ ...authForm, fullName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E2DBD0] text-sm"
                  />
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={authForm.email}
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E2DBD0] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={authForm.password}
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E2DBD0] text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#1D3B2A] text-white font-semibold text-sm hover:bg-[#152C1F] transition"
              >
                {authMode === 'login' ? 'Sign In to Workspace' : 'Create Free Account'}
              </button>
            </form>

            <div className="mt-6 text-center text-xs text-stone-500">
              {authMode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button
                onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
                className="font-semibold text-[#1D3B2A] underline"
              >
                {authMode === 'login' ? 'Sign Up' : 'Log In'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== AUTHENTICATED WORKSPACE VIEWS ====================
  return (
    <WorkspaceShell activePage={page} setActivePage={setPage}>
      {/* 3. DASHBOARD */}
      {page === 'dashboard' && (
        <div className="space-y-8">
          <div className="bg-[#1D3B2A] text-white rounded-3xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h1 className="font-serif-display text-3xl font-bold">
                Welcome back, {user?.fullName?.split(' ')[0] || 'Sujal'}!
              </h1>
              <p className="text-emerald-100/80 text-sm mt-1">
                Ready to redesign a room with AI? Upload a photo or start from room dimensions.
              </p>
            </div>
            <button
              onClick={() => setPage('create')}
              className="px-6 py-3 rounded-full bg-[#E8B858] text-[#1D3B2A] font-bold text-sm flex items-center gap-2 hover:brightness-105 transition shrink-0"
            >
              <Sparkles className="w-4 h-4" /> Create New Design
            </button>
          </div>

          <div className="grid sm:grid-cols-3 gap-5">
            <div className="bg-white p-6 rounded-2xl border border-[#E6DFD1]">
              <div className="text-xs font-semibold text-stone-500 uppercase">Saved Room Designs</div>
              <div className="text-3xl font-bold text-[#1D3B2A] mt-2">{designs.length}</div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-[#E6DFD1]">
              <div className="text-xs font-semibold text-stone-500 uppercase">Matched Retail Products</div>
              <div className="text-3xl font-bold text-[#1D3B2A] mt-2">{products.length}</div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-[#E6DFD1]">
              <div className="text-xs font-semibold text-stone-500 uppercase">Active Design Estimate</div>
              <div className="text-3xl font-bold text-[#1D3B2A] mt-2">
                {formatINR(activeDesign?.costEstimate?.grandTotal || 114486)}
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif-display text-xl font-bold text-[#1D3B2A]">Recent Designs</h2>
              <button onClick={() => setPage('gallery')} className="text-xs font-semibold text-[#1D3B2A] underline">
                View All Gallery
              </button>
            </div>
            {designs.length === 0 ? (
              <div className="bg-white rounded-2xl p-10 border border-[#E6DFD1] text-center space-y-3">
                <p className="text-stone-600 text-sm">You haven't generated a room design yet.</p>
                <button
                  onClick={() => setPage('create')}
                  className="px-5 py-2.5 rounded-xl bg-[#1D3B2A] text-white text-xs font-semibold"
                >
                  Generate Your First Room
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-3 gap-6">
                {designs.slice(0, 3).map((d) => (
                  <div key={d.id} className="bg-white rounded-2xl overflow-hidden border border-[#E6DFD1] shadow-sm">
                    <img
                      src={d.previewImgUrl || 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80'}
                      alt={d.title}
                      className="w-full h-44 object-cover"
                    />
                    <div className="p-4">
                      <div className="text-xs font-semibold text-[#4A6B56]">{d.matchScore}% Match</div>
                      <h3 className="font-bold text-[#1D3B2A] truncate mt-0.5">{d.title}</h3>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-sm font-bold">{formatINR(d.costEstimate?.grandTotal)}</span>
                        <button
                          onClick={() => {
                            setActiveDesign(d);
                            setPage('editor');
                          }}
                          className="px-3.5 py-1.5 rounded-lg bg-[#1D3B2A] text-white text-xs font-semibold"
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
      )}

      {/* 4. CREATE DESIGN WIZARD */}
      {page === 'create' && (
        <form onSubmit={handleGenerateDesign} className="max-w-4xl mx-auto space-y-6">
          <div>
            <h1 className="font-serif-display text-3xl font-bold text-[#1D3B2A]">Create AI Interior Design</h1>
            <p className="text-sm text-stone-500 mt-1">
              Upload your room photo and enter dimensions to generate synchronized 2D plans and 3D layouts.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 lg:p-8 border border-[#E6DFD1] space-y-6">
            {/* Photo Dropzone */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                1. Upload Room Photo
              </label>
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#C8BFA8] rounded-2xl p-6 bg-[#FAF8F4] cursor-pointer hover:border-[#1D3B2A] transition">
                {roomForm.photoPreview ? (
                  <img src={roomForm.photoPreview} alt="Room preview" className="h-44 rounded-xl object-cover mb-3" />
                ) : (
                  <Upload className="w-8 h-8 text-[#1D3B2A] mb-2" />
                )}
                <span className="text-sm font-semibold text-[#1D3B2A]">Click to upload a room photo (JPG/PNG)</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setRoomForm({
                        ...roomForm,
                        photo: file,
                        photoPreview: URL.createObjectURL(file),
                      });
                    }
                  }}
                />
              </label>
            </div>

            {/* Room Type & Dimensions */}
            <div className="grid sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Room Type</label>
                <select
                  value={roomForm.roomType}
                  onChange={(e) => setRoomForm({ ...roomForm, roomType: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#E2DBD0] text-sm bg-white"
                >
                  <option value="LIVING_ROOM">Living Room</option>
                  <option value="BEDROOM">Bedroom</option>
                  <option value="KITCHEN">Kitchen</option>
                  <option value="DINING_ROOM">Dining Room</option>
                  <option value="OFFICE">Home Office</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Length (ft)</label>
                <input
                  type="number"
                  value={roomForm.lengthFt}
                  onChange={(e) => setRoomForm({ ...roomForm, lengthFt: Number(e.target.value) })}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#E2DBD0] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Width (ft)</label>
                <input
                  type="number"
                  value={roomForm.widthFt}
                  onChange={(e) => setRoomForm({ ...roomForm, widthFt: Number(e.target.value) })}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#E2DBD0] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Budget (INR ₹)</label>
                <input
                  type="number"
                  value={roomForm.budgetInr}
                  onChange={(e) => setRoomForm({ ...roomForm, budgetInr: Number(e.target.value) })}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#E2DBD0] text-sm"
                />
              </div>
            </div>

            {/* Style Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                2. Choose Interior Style
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {['Modern', 'Minimalist', 'Luxury', 'Scandinavian', 'Industrial', 'Bohemian', 'Traditional Indian'].map(
                  (st) => (
                    <button
                      type="button"
                      key={st}
                      onClick={() => setRoomForm({ ...roomForm, styleName: st })}
                      className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition ${
                        roomForm.styleName === st
                          ? 'bg-[#1D3B2A] text-white border-[#1D3B2A]'
                          : 'bg-[#FAF8F4] text-stone-700 border-[#E2DBD0] hover:border-[#1D3B2A]'
                      }`}
                    >
                      {st}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Additional Requirements */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Additional Preferences</label>
              <textarea
                rows={2}
                value={roomForm.requirements}
                onChange={(e) => setRoomForm({ ...roomForm, requirements: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E2DBD0] text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={generating}
              className="w-full py-3.5 rounded-2xl bg-[#1D3B2A] text-white font-bold text-sm hover:bg-[#152C1F] transition flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#E8B858]" />
              {generating ? 'Generating 3 AI Interior Concepts...' : 'Generate AI Interior Designs'}
            </button>
          </div>
        </form>
      )}

      {/* 5. AI DESIGN RESULTS (3 GENERATED CARDS) */}
      {page === 'results' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-serif-display text-3xl font-bold text-[#1D3B2A]">AI Generated Room Concepts</h1>
              <p className="text-sm text-stone-500">Select any concept to customize in the 2D & 3D Design Editor.</p>
            </div>
            <button
              onClick={() => setPage('editor')}
              className="px-5 py-2.5 rounded-xl bg-[#1D3B2A] text-white text-sm font-semibold flex items-center gap-2"
            >
              Continue to Edit <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {(generatedBatch.length ? generatedBatch : designs.slice(0, 3)).map((item) => (
              <div
                key={item.id}
                className={`bg-white rounded-3xl overflow-hidden border-2 transition shadow-sm ${
                  activeDesign?.id === item.id ? 'border-[#1D3B2A]' : 'border-[#E6DFD1]'
                }`}
              >
                <div className="relative">
                  <img
                    src={item.previewImgUrl || 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80'}
                    alt={item.title}
                    className="w-full h-52 object-cover"
                  />
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#1D3B2A] text-white text-xs font-bold">
                    {item.matchScore}% Match
                  </span>
                </div>
                <div className="p-5 space-y-4">
                  <div>
                    <h3 className="font-bold text-[#1D3B2A]">{item.title}</h3>
                    <div className="text-sm font-bold text-[#4A6B56] mt-1">
                      Est. Cost: {formatINR(item.costEstimate?.grandTotal)}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        setActiveDesign(item);
                        setViewMode('2D');
                        setPage('editor');
                      }}
                      className="py-2 rounded-xl border border-[#1D3B2A] text-[#1D3B2A] text-xs font-semibold"
                    >
                      View 2D Plan
                    </button>
                    <button
                      onClick={() => {
                        setActiveDesign(item);
                        setViewMode('3D');
                        setPage('editor');
                      }}
                      className="py-2 rounded-xl border border-[#1D3B2A] text-[#1D3B2A] text-xs font-semibold"
                    >
                      View 3D Tour
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      setActiveDesign(item);
                      setViewMode('SPLIT');
                      setPage('editor');
                    }}
                    className="w-full py-2.5 rounded-xl bg-[#1D3B2A] text-white text-xs font-semibold hover:bg-[#152C1F]"
                  >
                    Select & Open Split Editor
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. SYNCHRONIZED 2D + 3D DESIGN EDITOR */}
      {page === 'editor' && activeDesign && (
        <div className="space-y-5">
          {/* Top Mint Status Bar matching UI */}
          <div className="bg-[#DCE8D6] border border-[#C3D8B9] rounded-2xl px-5 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-[#1D3B2A] font-semibold text-sm">
              <CheckCircle2 className="w-5 h-5 text-[#1D3B2A]" />
              <span>Your AI Interior Design is Ready! — {activeDesign.title}</span>
            </div>
            <div className="flex items-center gap-2">
              {saveToast && <span className="text-xs font-semibold text-[#1D3B2A] mr-2">{saveToast}</span>}
              <button
                onClick={() => setPage('compare')}
                className="px-3.5 py-1.5 rounded-lg bg-white text-[#1D3B2A] text-xs font-semibold border border-[#C3D8B9]"
              >
                Before & After
              </button>
              <button
                onClick={async () => {
                  await saveActiveDesign();
                  setSaveToast('Saved to SQLite!');
                  setTimeout(() => setSaveToast(''), 2500);
                }}
                className="px-4 py-1.5 rounded-lg bg-[#1D3B2A] text-white text-xs font-semibold flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" /> Save Design
              </button>
            </div>
          </div>

          {/* Editor Toolbar (2D / 3D / Split Switcher + Undo/Redo) */}
          <div className="bg-white rounded-2xl p-3 border border-[#E6DFD1] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 bg-[#F6F3EC] p-1 rounded-xl">
              {[
                { id: '2D', label: '2D View', icon: Map },
                { id: '3D', label: '3D View', icon: Box },
                { id: 'SPLIT', label: 'Split View', icon: SplitSquareHorizontal },
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    onClick={() => setViewMode(m.id)}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                      viewMode === m.id ? 'bg-[#1D3B2A] text-white' : 'text-stone-700 hover:bg-white/70'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" /> {m.label}
                  </button>
                );
              })}
            </div>

            {/* Object Manipulation Tools */}
            <div className="flex items-center gap-1.5">
              {[
                { id: 'SELECT', icon: MousePointer, label: 'Select' },
                { id: 'MOVE', icon: Move, label: 'Move' },
                { id: 'ROTATE', icon: RotateCw, label: 'Rotate' },
                { id: 'RESIZE', icon: Maximize2, label: 'Resize' },
              ].map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    onClick={() => {
                      setActiveTool(t.id);
                      if (selectedObjectId && t.id === 'ROTATE') {
                        updateRoomData((d) => {
                          const obj = d.objects.find((o) => o.id === selectedObjectId);
                          if (obj) obj.rotY = (obj.rotY || 0) + Math.PI / 4;
                          return d;
                        });
                      }
                      if (selectedObjectId && t.id === 'RESIZE') {
                        updateRoomData((d) => {
                          const obj = d.objects.find((o) => o.id === selectedObjectId);
                          if (obj) {
                            const nextScale = obj.scaleX >= 1.2 ? 0.9 : Number((obj.scaleX + 0.15).toFixed(2));
                            obj.scaleX = nextScale;
                            obj.scaleY = nextScale;
                            obj.scaleZ = nextScale;
                          }
                          return d;
                        });
                      }
                    }}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border ${
                      activeTool === t.id
                        ? 'bg-[#DCE8D6] border-[#1D3B2A] text-[#1D3B2A]'
                        : 'border-[#E6DFD1] text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" /> {t.label}
                  </button>
                );
              })}

              <button
                onClick={() => {
                  if (!selectedObjectId) return;
                  updateRoomData((d) => {
                    d.objects = d.objects.filter((o) => o.id !== selectedObjectId);
                    return d;
                  });
                  setSelectedObjectId(null);
                }}
                className="p-2 rounded-lg border border-[#E6DFD1] text-red-600 hover:bg-red-50"
                title="Delete Selected"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <button onClick={undo} className="p-2 rounded-lg border border-[#E6DFD1] text-stone-700" title="Undo">
                <Undo2 className="w-3.5 h-3.5" />
              </button>
              <button onClick={redo} className="p-2 rounded-lg border border-[#E6DFD1] text-stone-700" title="Redo">
                <Redo2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Main Workspace Grid: Canvas + Right Inspector */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            <div className="xl:col-span-9 space-y-5">
              <DesignCanvas />

              {/* Bottom Recommended Products Carousel */}
              <div className="bg-white rounded-2xl p-5 border border-[#E6DFD1]">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-sm text-[#1D3B2A]">Recommended Products in This Design</h3>
                  <button onClick={() => setPage('store')} className="text-xs font-semibold text-[#1D3B2A] underline">
                    Browse Full Store
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {products.map((p) => (
                    <div key={p.id} className="border border-[#EAE4D7] rounded-xl p-3 bg-[#FAF8F4] flex flex-col justify-between">
                      <div>
                        <img src={p.imageUrl} alt={p.name} className="w-full h-24 object-cover rounded-lg mb-2" />
                        <div className="text-xs font-bold text-[#1D3B2A] line-clamp-1">{p.name}</div>
                        <div className="text-xs font-semibold text-stone-600 mt-0.5">{formatINR(p.priceInr)}</div>
                      </div>
                      <div className="mt-2 flex gap-1.5">
                        <button
                          onClick={() =>
                            updateRoomData((d) => {
                              d.objects.push({
                                id: `obj_${Date.now()}`,
                                productId: p.id,
                                category: p.name.toLowerCase().includes('lamp')
                                  ? 'Lighting'
                                  : p.name.toLowerCase().includes('rug')
                                  ? 'Decor'
                                  : 'Chair',
                                name: p.name,
                                posX: 0.4,
                                posY: 0,
                                posZ: 0.4,
                                rotY: 0,
                                scaleX: 1,
                                scaleY: 1,
                                scaleZ: 1,
                                colorHex: '#4A6B56',
                                priceInr: p.priceInr,
                              });
                              return d;
                            })
                          }
                          className="flex-1 py-1.5 rounded-lg bg-[#1D3B2A] text-white text-[11px] font-semibold"
                        >
                          + Add
                        </button>
                        {p.shoppingLinks?.[0] && (
                          <a
                            href={p.shoppingLinks[0].url}
                            target="_blank"
                            rel="noreferrer"
                            className="px-2 py-1.5 rounded-lg bg-white border border-[#E2DBD0] text-[11px] font-semibold text-stone-700"
                          >
                            {p.shoppingLinks[0].retailer}
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Inspector Panel (Customize / Products + Design Cost Summary) */}
            <div className="xl:col-span-3 space-y-5">
              <div className="bg-white rounded-2xl p-5 border border-[#E6DFD1] space-y-4">
                <div className="grid grid-cols-2 bg-[#F6F3EC] p-1 rounded-xl">
                  <button
                    onClick={() => setInspectorTab('CUSTOMIZE')}
                    className={`py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 ${
                      inspectorTab === 'CUSTOMIZE' ? 'bg-[#1D3B2A] text-white' : 'text-stone-600'
                    }`}
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" /> Customize
                  </button>
                  <button
                    onClick={() => setInspectorTab('PRODUCTS')}
                    className={`py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 ${
                      inspectorTab === 'PRODUCTS' ? 'bg-[#1D3B2A] text-white' : 'text-stone-600'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" /> Scene Items
                  </button>
                </div>

                {inspectorTab === 'CUSTOMIZE' ? (
                  <div className="space-y-4">
                    {/* Wall Paint Color */}
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">Wall Paint Finish</label>
                      <div className="flex gap-2">
                        {['#F5F2EB', '#E6ECE5', '#EFE5D8', '#DCE3E8', '#E9DDD4'].map((hex) => (
                          <button
                            key={hex}
                            onClick={() =>
                              updateRoomData((d) => {
                                d.walls.color = hex;
                                return d;
                              })
                            }
                            style={{ backgroundColor: hex }}
                            className={`w-7 h-7 rounded-full border-2 ${
                              activeDesign.roomData?.walls?.color === hex ? 'border-[#1D3B2A] scale-110' : 'border-stone-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Flooring Wood Finish */}
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">Flooring Material</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { label: 'Natural Oak', color: '#C8A782' },
                          { label: 'Warm Teak', color: '#9E6E46' },
                          { label: 'Light Ash', color: '#DFCBB2' },
                          { label: 'Carrara Marble', color: '#EAE8E3' },
                        ].map((fl) => (
                          <button
                            key={fl.label}
                            onClick={() =>
                              updateRoomData((d) => {
                                d.flooring.color = fl.color;
                                return d;
                              })
                            }
                            className="flex items-center gap-2 p-2 rounded-lg border border-[#E6DFD1] text-xs font-medium hover:border-[#1D3B2A]"
                          >
                            <span className="w-4 h-4 rounded-full shrink-0" style={{ backgroundColor: fl.color }} />
                            <span className="truncate">{fl.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Curtains Color */}
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">Curtain Fabric Tint</label>
                      <div className="flex gap-2">
                        {['#4A5D4E', '#1D3B2A', '#D8D2C5', '#8C6239', '#C97B53'].map((hex) => (
                          <button
                            key={hex}
                            onClick={() =>
                              updateRoomData((d) => {
                                d.curtains.color = hex;
                                return d;
                              })
                            }
                            style={{ backgroundColor: hex }}
                            className="w-7 h-7 rounded-full border border-stone-300"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Selected Furniture Color */}
                    {selectedObjectId && (
                      <div className="pt-3 border-t border-[#EAE4D7]">
                        <label className="block text-xs font-semibold text-[#1D3B2A] mb-1.5">
                          Selected Item Upholstery
                        </label>
                        <div className="flex gap-2">
                          {['#EAE2D3', '#3D5A47', '#1D3B2A', '#B6895B', '#C97B53'].map((hex) => (
                            <button
                              key={hex}
                              onClick={() =>
                                updateRoomData((d) => {
                                  const obj = d.objects.find((o) => o.id === selectedObjectId);
                                  if (obj) obj.colorHex = hex;
                                  return d;
                                })
                              }
                              style={{ backgroundColor: hex }}
                              className="w-7 h-7 rounded-full border border-stone-300"
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {(activeDesign.roomData?.objects || []).map((o) => (
                      <div
                        key={o.id}
                        onClick={() => setSelectedObjectId(o.id)}
                        className={`p-2.5 rounded-xl border text-xs flex items-center justify-between cursor-pointer ${
                          selectedObjectId === o.id ? 'border-[#1D3B2A] bg-[#F6F3EC]' : 'border-[#EAE4D7]'
                        }`}
                      >
                        <span className="font-semibold text-[#1D3B2A] truncate">{o.name}</span>
                        <span className="text-stone-600">{formatINR(o.priceInr)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Design Cost Summary Card */}
              <div className="bg-white rounded-2xl p-5 border border-[#E6DFD1] space-y-3">
                <h3 className="font-bold text-sm text-[#1D3B2A]">Design Cost Summary</h3>
                <div className="space-y-2 text-xs text-stone-600">
                  <div className="flex justify-between">
                    <span>Furniture</span>
                    <span className="font-semibold text-stone-800">
                      {formatINR(activeDesign.costEstimate?.furnitureTotal)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Lighting</span>
                    <span className="font-semibold text-stone-800">
                      {formatINR(activeDesign.costEstimate?.lightingTotal)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Decor & Rugs</span>
                    <span className="font-semibold text-stone-800">
                      {formatINR(activeDesign.costEstimate?.decorTotal)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Installation & Others</span>
                    <span className="font-semibold text-stone-800">
                      {formatINR(activeDesign.costEstimate?.othersTotal)}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-[#EAE4D7] flex justify-between text-sm font-bold text-[#1D3B2A]">
                    <span>Total Estimate</span>
                    <span>{formatINR(activeDesign.costEstimate?.grandTotal)}</span>
                  </div>
                </div>
                <button
                  onClick={() => setPage('budget')}
                  className="w-full py-2.5 rounded-xl bg-[#1D3B2A] text-white text-xs font-semibold"
                >
                  Open Full Budget Breakdown
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 7. PRODUCT STORE (AI PRODUCT MATCHING) */}
      {page === 'store' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-serif-display text-3xl font-bold text-[#1D3B2A]">AI Product Matching Store</h1>
              <p className="text-sm text-stone-500">Real retail furniture matched to your room dimensions and style.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['All', 'Furniture', 'Lighting', 'Decoration'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setStoreCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold ${
                    storeCategory === cat ? 'bg-[#1D3B2A] text-white' : 'bg-white border border-[#E6DFD1] text-stone-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products
              .filter((p) => storeCategory === 'All' || p.category?.name === storeCategory)
              .map((p, idx) => (
                <div key={p.id} className="bg-white rounded-3xl overflow-hidden border border-[#E6DFD1] shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="relative">
                      <img src={p.imageUrl} alt={p.name} className="w-full h-52 object-cover" />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#DCE8D6] text-[#1D3B2A] text-xs font-bold">
                        {97 - idx * 2}% Style Match
                      </span>
                    </div>
                    <div className="p-5">
                      <div className="text-xs font-semibold text-stone-400 uppercase">{p.brand}</div>
                      <h3 className="font-bold text-lg text-[#1D3B2A] mt-0.5">{p.name}</h3>
                      <p className="text-xs text-stone-500 mt-1">{p.description}</p>
                      <div className="flex items-center gap-1 text-xs text-amber-600 font-semibold mt-2">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {p.rating} ({p.reviewCount} reviews)
                      </div>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-3 border-t border-[#F0EBE1] flex items-center justify-between">
                    <span className="text-lg font-bold text-[#1D3B2A]">{formatINR(p.priceInr)}</span>
                    {p.shoppingLinks?.[0] && (
                      <a
                        href={p.shoppingLinks[0].url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1D3B2A] text-white text-xs font-semibold"
                      >
                        Buy on {p.shoppingLinks[0].retailer} <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* 8. MY GALLERY */}
      {page === 'gallery' && (
        <div className="space-y-6">
          <h1 className="font-serif-display text-3xl font-bold text-[#1D3B2A]">My Saved Design Gallery</h1>
          <div className="grid md:grid-cols-3 gap-6">
            {designs.map((d) => (
              <div key={d.id} className="bg-white rounded-3xl overflow-hidden border border-[#E6DFD1] shadow-sm">
                <img
                  src={d.previewImgUrl || 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80'}
                  alt={d.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-5">
                  <h3 className="font-bold text-[#1D3B2A]">{d.title}</h3>
                  <div className="text-xs text-stone-500 mt-1">
                    {d.room?.lengthFt || 14}ft × {d.room?.widthFt || 12}ft • {formatINR(d.costEstimate?.grandTotal)}
                  </div>
                  <button
                    onClick={() => {
                      setActiveDesign(d);
                      setPage('editor');
                    }}
                    className="mt-4 w-full py-2.5 rounded-xl bg-[#1D3B2A] text-white text-xs font-semibold"
                  >
                    Customize in 2D/3D
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 9. BUDGET ESTIMATOR */}
      {page === 'budget' && (
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-serif-display text-3xl font-bold text-[#1D3B2A]">Room Budget Estimator (INR)</h1>
              <p className="text-sm text-stone-500">Live itemized cost calculation synced with your 3D room layout.</p>
            </div>
            <button
              onClick={() => window.print()}
              className="px-4 py-2.5 rounded-xl bg-[#1D3B2A] text-white text-xs font-semibold flex items-center gap-2"
            >
              <Download className="w-4 h-4" /> Download Report
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl p-6 border border-[#E6DFD1] space-y-4">
              <h3 className="font-bold text-[#1D3B2A]">Category Breakdown</h3>
              {[
                { label: 'Furniture', val: activeDesign?.costEstimate?.furnitureTotal || 96988, color: '#1D3B2A' },
                { label: 'Lighting', val: activeDesign?.costEstimate?.lightingTotal || 7499, color: '#E8B858' },
                { label: 'Decor & Rugs', val: activeDesign?.costEstimate?.decorTotal || 12499, color: '#4A6B56' },
                { label: 'Installation & Others', val: activeDesign?.costEstimate?.othersTotal || 5500, color: '#C8A782' },
              ].map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>{row.label}</span>
                    <span>{formatINR(row.val)}</span>
                  </div>
                  <div className="w-full h-2.5 bg-[#F6F3EC] rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: '72%', backgroundColor: row.color }} />
                  </div>
                </div>
              ))}
              <div className="pt-4 border-t border-[#E6DFD1] flex justify-between text-lg font-bold text-[#1D3B2A]">
                <span>Grand Total</span>
                <span>{formatINR(activeDesign?.costEstimate?.grandTotal || 122486)}</span>
              </div>
            </div>

            <div className="bg-[#1D3B2A] text-white rounded-3xl p-6 space-y-4">
              <h3 className="font-serif-display text-xl font-bold text-[#E8B858]">Smart Budget Tips</h3>
              <ul className="space-y-3 text-xs text-emerald-100/85 leading-relaxed">
                <li>• Bundle IKEA and Amazon deliveries to save up to ₹3,200 in shipping charges.</li>
                <li>• Sheer linen curtains deliver luxury ceiling height at 40% lower cost than motorized drapes.</li>
                <li>• Warm 3000K LED floor lamps elevate ambient mood without false-ceiling rewiring.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* 10. AI INTERIOR ASSISTANT */}
      {page === 'assistant' && (
        <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-[#E6DFD1] overflow-hidden flex flex-col h-[72vh]">
          <div className="bg-[#1D3B2A] text-white px-6 py-4 flex items-center justify-between">
            <div>
              <h2 className="font-bold">Roomly AI Interior Stylist</h2>
              <p className="text-xs text-emerald-200/80">Ask for product picks, color palettes, or space-saving tips</p>
            </div>
          </div>

          <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-[#FAF8F4]">
            {chatMessages.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-md px-4 py-3 rounded-2xl text-sm ${
                    m.role === 'user'
                      ? 'bg-[#1D3B2A] text-white'
                      : 'bg-white border border-[#E6DFD1] text-stone-800 shadow-sm'
                  }`}
                >
                  {m.message}
                </div>
              </div>
            ))}
          </div>

          <div className="px-4 py-2 bg-white border-t border-[#EAE4D7] flex gap-2 overflow-x-auto">
            {[
              'Suggest furniture under ₹20,000',
              'Best curtains for my living room',
              'How to make a small room feel spacious?',
            ].map((q) => (
              <button
                key={q}
                onClick={() => handleSendChat(q)}
                className="px-3 py-1.5 rounded-full bg-[#F6F3EC] text-xs font-medium text-[#1D3B2A] whitespace-nowrap hover:bg-[#DCE8D6]"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendChat();
            }}
            className="p-4 bg-white border-t border-[#E6DFD1] flex gap-2"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask your AI interior designer..."
              className="flex-1 px-4 py-2.5 rounded-xl border border-[#E2DBD0] text-sm"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#1D3B2A] text-white text-sm font-semibold flex items-center gap-1.5"
            >
              <Send className="w-4 h-4" /> Send
            </button>
          </form>
        </div>
      )}

      {/* 11. BEFORE & AFTER COMPARISON */}
      {page === 'compare' && (
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="font-serif-display text-3xl font-bold text-[#1D3B2A]">Before & After Room Transformation</h1>
            <button
              onClick={() => setPage('editor')}
              className="px-4 py-2 rounded-xl bg-[#1D3B2A] text-white text-xs font-semibold"
            >
              Back to Editor
            </button>
          </div>
          <div className="relative h-[440px] rounded-3xl overflow-hidden border-4 border-white shadow-lg select-none">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1100&q=85"
              alt="After"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${compareSlider}%` }}
            >
              <img
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1100&q=85"
                alt="Before"
                className="w-full h-full object-cover grayscale contrast-75"
              />
            </div>
            <input
              type="range"
              min="5"
              max="95"
              value={compareSlider}
              onChange={(e) => setCompareSlider(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
            />
            <div
              style={{ left: `${compareSlider}%` }}
              className="absolute inset-y-0 w-1 bg-white shadow-md pointer-events-none"
            />
          </div>
        </div>
      )}

      {/* 12. SETTINGS & PROFILE */}
      {page === 'settings' && (
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 border border-[#E6DFD1] space-y-5">
          <h1 className="font-serif-display text-2xl font-bold text-[#1D3B2A]">Account & Subscription Settings</h1>
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div>
              <label className="text-xs text-stone-500">Full Name</label>
              <div className="font-semibold mt-0.5">{user?.fullName || 'Sujal Bhostekar'}</div>
            </div>
            <div>
              <label className="text-xs text-stone-500">Email</label>
              <div className="font-semibold mt-0.5">{user?.email || 'sujal@example.com'}</div>
            </div>
            <div>
              <label className="text-xs text-stone-500">Current Plan</label>
              <div className="font-semibold text-[#1D3B2A] mt-0.5">{user?.plan || 'FREE'} Plan</div>
            </div>
            <div>
              <label className="text-xs text-stone-500">Currency</label>
              <div className="font-semibold mt-0.5">INR (₹)</div>
            </div>
          </div>
        </div>
      )}
    </WorkspaceShell>
  );
}