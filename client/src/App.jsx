import LandingPage from './components/landing/LandingPage';
import React, { useEffect, useState, useMemo } from 'react';
import {
  CheckCircle2,
  MousePointer,
  Move,
  Maximize2,
  RotateCw,
  Trash2,
  Undo2,
  Redo2,
  Save,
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
import AuthPage from './components/auth/AuthPage';
import DashboardView from './components/dashboard/DashboardView';
import { CreateDesignView, ResultsView } from './components/studio/CreateDesignView';
import GalleryView from './components/studio/GalleryView';
import {
  CompareView,
  StoreView,
  BudgetView,
  AssistantView,
} from './components/studio/StudioTools';

const formatINR = (num) => `₹${Number(num || 0).toLocaleString('en-IN')}`;

const inferCategoryFromProduct = (name = '') => {
  const lower = name.toLowerCase();
  if (lower.includes('vanity')) return 'Vanity';
  if (lower.includes('bathtub') || lower.includes('tub')) return 'Bathtub';
  if (lower.includes('bed')) return 'Bed';
  if (lower.includes('island')) return 'Island';
  if (lower.includes('counter')) return 'Counter';
  if (lower.includes('dining table')) return 'DiningTable';
  if (lower.includes('desk')) return 'Desk';
  if (lower.includes('sofa')) return 'Sofa';
  if (lower.includes('coffee table') || lower.includes('nightstand')) return 'Table';
  if (lower.includes('lamp') || lower.includes('sconce')) return 'Lighting';
  if (lower.includes('rug') || lower.includes('mirror') || lower.includes('runner')) return 'Decor';
  return 'Chair';
};

const resolveRoomType = (design) => {
  if (!design) return 'LIVING_ROOM';
  if (design.roomType && design.roomType !== 'LIVING_ROOM') return design.roomType;
  const titleUpper = (design.title || '').toUpperCase();
  if (titleUpper.includes('BATHROOM')) return 'BATHROOM';
  if (titleUpper.includes('BEDROOM')) return 'BEDROOM';
  if (titleUpper.includes('KITCHEN')) return 'KITCHEN';
  if (titleUpper.includes('DINING')) return 'DINING_ROOM';
  if (titleUpper.includes('OFFICE')) return 'OFFICE';
  return design.roomType || 'LIVING_ROOM';
};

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
    palette: ['#F3EEDF', '#1F4A37', '#C9A57B', '#E3B554'],
    requirements: 'Warm ambient lighting, cozy 3-seater sofa, indoor plants, and clutter-free coffee table.',
    photo: null,
    photoPreview: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80',
  });
  const [generating, setGenerating] = useState(false);

  // Editor Inspector State
  const [inspectorTab, setInspectorTab] = useState('CUSTOMIZE');
  const [saveToast, setSaveToast] = useState('');

  // AI Assistant Chat State
  const [chatMessages, setChatMessages] = useState([
    {
      role: 'assistant',
      message:
        'Hello! I am your Roomly AI Interior Designer. Ask me about furniture under ₹20,000, curtain pairings, or space-saving layouts.',
    },
  ]);
  const [chatInput, setChatInput] = useState('');

  useEffect(() => {
    fetchInitialData();
  }, [token]);

  const selectedObject = useMemo(
    () => activeDesign?.roomData?.objects?.find((o) => o.id === selectedObjectId) || null,
    [activeDesign, selectedObjectId]
  );

  const recommendedProducts = useMemo(() => {
    if (!products?.length) return [];
    const rType = resolveRoomType(activeDesign);

    // Deduplicate products by name first
    const uniqueByName = [];
    const seen = new Set();
    for (const p of products) {
      if (!seen.has(p.name)) {
        seen.add(p.name);
        uniqueByName.push(p);
      }
    }

    const keywordsByRoom = {
      BATHROOM: ['vanity', 'bathtub', 'mirror', 'bath runner', 'sconce'],
      BEDROOM: ['bed', 'nightstand', 'rivet chair', 'livabliss rug', 'floor lamp'],
      KITCHEN: ['island', 'bar stool', 'floor lamp'],
      DINING_ROOM: ['dining table', 'dining chair', 'dining rug'],
      OFFICE: ['desk', 'task chair', 'floor lamp', 'livabliss rug'],
      LIVING_ROOM: ['sofa', 'coffee table', 'rivet chair', 'livabliss rug', 'floor lamp'],
    };

    const strictMatched = uniqueByName.filter((p) => {
      let tags = [];
      try {
        tags = p.styleTagsJson ? JSON.parse(p.styleTagsJson) : [];
      } catch {
        tags = [];
      }
      if (tags.includes(rType)) return true;

      const keys = keywordsByRoom[rType] || keywordsByRoom.LIVING_ROOM;
      return keys.some((k) => p.name.toLowerCase().includes(k));
    });

    return strictMatched.slice(0, 5);
  }, [products, activeDesign]);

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

  const handleAddProductToScene = (product) => {
    const activePalette = activeDesign?.palette || roomForm.palette;
    updateRoomData((d) => {
      d.objects.push({
        id: `obj_${Date.now()}`,
        productId: product.id,
        category: inferCategoryFromProduct(product.name),
        name: product.name,
        posX: 0.4,
        posY: product.name.toLowerCase().includes('mirror') ? 1.3 : 0,
        posZ: 0.4,
        rotY: 0,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        colorHex: activePalette?.[1] || '#4A6B56',
        priceInr: product.priceInr,
      });
      return d;
    });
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
        {
          role: 'assistant',
          message: 'Pair warm cream walls (#F5F2EB) with natural oak wood and emerald accents.',
        },
      ]);
    }
  };

  // ==================== 1. PUBLIC LANDING PAGE ====================
  if (page === 'home') {
    return (
      <LandingPage
        styles={styles}
        token={token}
        onStartDesigning={() => setPage(token ? 'create' : 'auth')}
        onOpenLogin={() => {
          setAuthMode('login');
          setPage('auth');
        }}
        onOpenRegister={() => {
          setAuthMode('register');
          setPage('auth');
        }}
      />
    );
  }

  // ==================== 2. LOGIN / REGISTER SPLIT SCREEN ====================
  if (page === 'auth') {
    return (
      <AuthPage
        authMode={authMode}
        setAuthMode={setAuthMode}
        authForm={authForm}
        setAuthForm={setAuthForm}
        authError={authError}
        handleAuthSubmit={handleAuthSubmit}
        onBackHome={() => setPage('home')}
      />
    );
  }

  // ==================== AUTHENTICATED WORKSPACE VIEWS ====================
  return (
    <WorkspaceShell activePage={page} setActivePage={setPage}>
      {/* 3. DASHBOARD */}
      {page === 'dashboard' && (
        <DashboardView
          user={user}
          designs={designs}
          products={products}
          activeDesign={activeDesign}
          setActiveDesign={setActiveDesign}
          setPage={setPage}
          formatINR={formatINR}
        />
      )}

      {/* 4. CREATE DESIGN CONSOLE */}
      {page === 'create' && (
        <CreateDesignView
          roomForm={roomForm}
          setRoomForm={setRoomForm}
          handleGenerateDesign={handleGenerateDesign}
          generating={generating}
        />
      )}

      {/* 5. AI DESIGN RESULTS */}
      {page === 'results' && (
        <ResultsView
          generatedBatch={generatedBatch}
          designs={designs}
          activeDesign={activeDesign}
          setActiveDesign={setActiveDesign}
          setViewMode={setViewMode}
          setPage={setPage}
          formatINR={formatINR}
        />
      )}

      {/* 6. SYNCHRONIZED 2D + 3D DESIGN EDITOR */}
      {page === 'editor' && activeDesign && (
        <div className="space-y-5">
          {/* Top Mint Status Bar */}
          <div className="bg-[#DCE8D6] border border-[#C3D8B9] rounded-2xl px-5 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-[#1D3B2A] font-semibold text-sm">
              <CheckCircle2 className="w-5 h-5 text-[#1D3B2A]" />
              <span>Your AI Interior Design is Ready! — {activeDesign.title}</span>
            </div>
            <div className="flex items-center gap-2">
              {saveToast && (
                <span className="text-xs font-semibold text-[#1D3B2A] mr-2">{saveToast}</span>
              )}
              <button
                onClick={() => setPage('compare')}
                className="px-3.5 py-1.5 rounded-full bg-white text-[#1D3B2A] text-xs font-semibold border border-[#C3D8B9]"
              >
                Before &amp; After
              </button>
              <button
                onClick={async () => {
                  await saveActiveDesign();
                  setSaveToast('Saved to SQLite!');
                  setTimeout(() => setSaveToast(''), 2500);
                }}
                className="px-4 py-1.5 rounded-full bg-[#1D3B2A] text-white text-xs font-semibold flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" /> Save Design
              </button>
            </div>
          </div>

          {/* Editor Toolbar */}
          <div className="bg-white rounded-2xl p-3 border border-[#E4DEC9] flex flex-wrap items-center justify-between gap-3">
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
                      viewMode === m.id
                        ? 'bg-[#1D3B2A] text-white'
                        : 'text-stone-700 hover:bg-white/70'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" /> {m.label}
                  </button>
                );
              })}
            </div>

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
                            const nextScale =
                              obj.scaleX >= 1.2 ? 0.9 : Number((obj.scaleX + 0.15).toFixed(2));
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
                        : 'border-[#E4DEC9] text-stone-600 hover:bg-stone-50'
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
                className="p-2 rounded-lg border border-[#E4DEC9] text-red-600 hover:bg-red-50"
                title="Delete Selected"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={undo}
                className="p-2 rounded-lg border border-[#E4DEC9] text-stone-700"
                title="Undo"
              >
                <Undo2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={redo}
                className="p-2 rounded-lg border border-[#E4DEC9] text-stone-700"
                title="Redo"
              >
                <Redo2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Main Workspace Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            <div className="xl:col-span-9 space-y-5">
              <DesignCanvas />

              {/* Bottom Recommended Products Carousel */}
              <div className="bg-white rounded-2xl p-5 border border-[#E4DEC9]">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-[#1D3B2A]">
                      Recommended Products in This Design
                    </h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#DCE8D6] text-[#1D3B2A]">
                      {resolveRoomType(activeDesign).replace('_', ' ')}
                    </span>
                  </div>
                  <button
                    onClick={() => setPage('store')}
                    className="text-xs font-semibold text-[#1D3B2A] underline"
                  >
                    Browse Full Store
                  </button>
                </div>
                {recommendedProducts.length === 0 ? (
                  <p className="text-xs text-stone-500">
                    Run <code className="px-1.5 py-0.5 bg-stone-100 rounded">node prisma/seed.js</code> in{' '}
                    <code className="px-1.5 py-0.5 bg-stone-100 rounded">server/</code> to populate curated retail recommendations.
                  </p>
                ) : (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
                    {recommendedProducts.map((p) => (
                      <div
                        key={p.id}
                        className="border border-[#EAE4D7] rounded-xl p-3 bg-[#FAF8F4] flex flex-col justify-between"
                      >
                        <div>
                          <img
                            src={p.imageUrl}
                            alt={p.name}
                            className="w-full h-24 object-cover rounded-lg mb-2"
                          />
                          <div className="text-xs font-bold text-[#1D3B2A] line-clamp-1">{p.name}</div>
                          <div className="text-xs font-semibold text-stone-600 mt-0.5">
                            {formatINR(p.priceInr)}
                          </div>
                        </div>
                        <div className="mt-2 flex gap-1.5">
                          <button
                            onClick={() => handleAddProductToScene(p)}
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
                )}
              </div>
            </div>

            {/* Right Inspector Panel */}
            <div className="xl:col-span-3 space-y-5">
              <div className="bg-white rounded-2xl p-5 border border-[#E4DEC9] space-y-4">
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
                    {/* Selected Item Finish Recoloring */}
                    <div className="p-3 rounded-xl bg-[#FAF8F4] border border-[#E4DEC9]">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D3B2A]">
                          {selectedObject ? selectedObject.name : 'Selected Item Finish'}
                        </span>
                        {selectedObject && (
                          <span className="text-[10px] font-mono text-stone-500">
                            {selectedObject.colorHex}
                          </span>
                        )}
                      </div>
                      {selectedObject ? (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {Array.from(
                            new Set([
                              ...(activeDesign.palette || roomForm.palette || []),
                              '#FAF8F4',
                              '#1F4A37',
                              '#9E6E46',
                              '#27272A',
                              '#E3B554',
                            ])
                          ).map((hex) => (
                            <button
                              key={hex}
                              onClick={() =>
                                updateRoomData((d) => {
                                  const target = d.objects.find((o) => o.id === selectedObject.id);
                                  if (target) target.colorHex = hex;
                                  return d;
                                })
                              }
                              style={{ backgroundColor: hex }}
                              className={`w-6 h-6 rounded-full border-2 transition ${
                                selectedObject.colorHex === hex
                                  ? 'border-[#1D3B2A] scale-110 ring-2 ring-[#1D3B2A]/20'
                                  : 'border-stone-300'
                              }`}
                              title={`Apply ${hex}`}
                            />
                          ))}
                        </div>
                      ) : (
                        <p className="text-[11px] text-stone-500">
                          Click any item in 2D or 3D to customize its color &amp; finish.
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Wall Paint Finish
                      </label>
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
                              activeDesign.roomData?.walls?.color === hex
                                ? 'border-[#1D3B2A] scale-110'
                                : 'border-stone-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Flooring Material
                      </label>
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
                                d.floor.color = fl.color;
                                d.floor.material = fl.label;
                                if (d.flooring) {
                                  d.flooring.color = fl.color;
                                  d.flooring.material = fl.label;
                                }
                                return d;
                              })
                            }
                            className="flex items-center gap-2 p-2 rounded-xl border border-[#E4DEC9] text-xs font-medium hover:border-[#1D3B2A]"
                          >
                            <span
                              className="w-4 h-4 rounded-full border"
                              style={{ backgroundColor: fl.color }}
                            />
                            <span className="truncate">{fl.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Ambient Lighting
                      </label>
                      <div className="grid grid-cols-3 gap-1.5">
                        {['DAYLIGHT', 'WARM_EVENING', 'STUDIO'].map((preset) => (
                          <button
                            key={preset}
                            onClick={() =>
                              updateRoomData((d) => {
                                d.lighting.preset = preset;
                                return d;
                              })
                            }
                            className={`py-1.5 rounded-lg text-[11px] font-semibold border ${
                              activeDesign.roomData?.lighting?.preset === preset
                                ? 'bg-[#1D3B2A] text-white border-[#1D3B2A]'
                                : 'border-[#E4DEC9] text-stone-600'
                            }`}
                          >
                            {preset.replace('_', ' ')}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {activeDesign.roomData?.objects?.map((obj) => (
                      <div
                        key={obj.id}
                        onClick={() => setSelectedObjectId(obj.id)}
                        className={`p-2.5 rounded-xl border text-xs flex items-center justify-between cursor-pointer ${
                          selectedObjectId === obj.id
                            ? 'bg-[#DCE8D6] border-[#1D3B2A] font-semibold'
                            : 'border-[#E4DEC9]'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span
                            className="w-3 h-3 rounded-full border border-stone-400 shrink-0"
                            style={{ backgroundColor: obj.colorHex || '#E5DEC9' }}
                          />
                          <span className="truncate">{obj.name}</span>
                        </div>
                        <span className="text-stone-600">{formatINR(obj.priceInr)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Design Cost Summary Card */}
              <div className="bg-white rounded-2xl p-5 border border-[#E4DEC9] space-y-3">
                <h3 className="font-bold text-sm text-[#1D3B2A]">Design Cost Summary</h3>
                <div className="space-y-2 text-xs text-stone-600">
                  <div className="flex justify-between">
                    <span>Furniture &amp; Decor</span>
                    <span className="font-semibold text-stone-900">
                      {formatINR(
                        (activeDesign.costEstimate?.furnitureTotal || 0) +
                          (activeDesign.costEstimate?.decorTotal || 0)
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Lighting &amp; Fixtures</span>
                    <span className="font-semibold text-stone-900">
                      {formatINR(activeDesign.costEstimate?.lightingTotal)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Wall Paint &amp; Flooring</span>
                    <span className="font-semibold text-stone-900">
                      {formatINR(
                        (activeDesign.costEstimate?.flooringTotal || 0) +
                          (activeDesign.costEstimate?.wallpaperTotal || 0)
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Labor &amp; Installation</span>
                    <span className="font-semibold text-stone-900">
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
                  className="w-full py-2.5 rounded-full bg-[#1D3B2A] text-white text-xs font-semibold hover:bg-[#152C1F]"
                >
                  Open Full BOQ &amp; Export PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 7. BEFORE & AFTER COMPARISON */}
      {page === 'compare' && (
        <CompareView activeDesign={activeDesign} onBackToEditor={() => setPage('editor')} />
      )}

      {/* 8. MY GALLERY */}
      {page === 'gallery' && (
        <GalleryView
          designs={designs}
          setActiveDesign={setActiveDesign}
          setPage={setPage}
          formatINR={formatINR}
        />
      )}

      {/* 9. PRODUCT STORE */}
      {page === 'store' && (
        <StoreView
          products={products}
          activeDesign={activeDesign}
          onAddToScene={handleAddProductToScene}
          formatINR={formatINR}
        />
      )}

      {/* 10. BUDGET ESTIMATOR (INR ₹ BOQ) */}
      {page === 'budget' && <BudgetView activeDesign={activeDesign} formatINR={formatINR} />}

      {/* 11. AI DESIGN ASSISTANT CHAT */}
      {page === 'assistant' && (
        <AssistantView
          chatMessages={chatMessages}
          chatInput={chatInput}
          setChatInput={setChatInput}
          handleSendChat={handleSendChat}
        />
      )}

      {/* 12. SETTINGS */}
      {page === 'settings' && (
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 border border-[#E4DEC9] space-y-5">
          <h1 className="font-serif-display text-2xl font-normal text-[#1D3B2A]">
            Workspace &amp; Account Settings
          </h1>
          <div className="space-y-3 text-sm">
            <div>
              <label className="text-xs font-semibold text-stone-500">Full Name</label>
              <div className="mt-1 px-4 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E4DEC9] font-medium">
                {user?.fullName || 'Sujal Bhostekar'}
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-500">Email</label>
              <div className="mt-1 px-4 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E4DEC9] font-medium">
                {user?.email || 'sujal@example.com'}
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-500">
                Default Currency &amp; Units
              </label>
              <div className="mt-1 px-4 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E4DEC9] font-medium">
                Indian Rupee (INR ₹) • Feet &amp; Inches
              </div>
            </div>
          </div>
        </div>
      )}
    </WorkspaceShell>
  );
}