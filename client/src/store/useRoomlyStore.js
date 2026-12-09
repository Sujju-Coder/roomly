import { create } from 'zustand';
import api from '../services/api';

const FURNITURE_CATEGORIES = [
  'Sofa',
  'Table',
  'Chair',
  'Bed',
  'Vanity',
  'Bathtub',
  'Counter',
  'Island',
  'DiningTable',
  'Desk',
];

export const useRoomlyStore = create((set, get) => ({
  user: JSON.parse(localStorage.getItem('roomly_user') || 'null'),
  token: localStorage.getItem('roomly_token') || null,
  designs: [],
  generatedBatch: [],
  activeDesign: null,
  selectedObjectId: null,
  viewMode: 'SPLIT', // '2D' | '3D' | 'SPLIT'
  activeTool: 'SELECT', // 'SELECT' | 'MOVE' | 'RESIZE' | 'ROTATE'
  historyPast: [],
  historyFuture: [],
  products: [],
  styles: [],

  login: async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('roomly_token', data.token);
    localStorage.setItem('roomly_user', JSON.stringify(data.user));
    set({ token: data.token, user: data.user });
    return data.user;
  },

  register: async (fullName, email, password) => {
    const { data } = await api.post('/auth/register', { fullName, email, password });
    localStorage.setItem('roomly_token', data.token);
    localStorage.setItem('roomly_user', JSON.stringify(data.user));
    set({ token: data.token, user: data.user });
    return data.user;
  },

  logout: () => {
    localStorage.removeItem('roomly_token');
    localStorage.removeItem('roomly_user');
    set({ token: null, user: null, designs: [], activeDesign: null });
  },

  fetchInitialData: async () => {
    try {
      const [prodRes, styleRes] = await Promise.all([api.get('/products'), api.get('/styles')]);
      set({ products: prodRes.data, styles: styleRes.data });
      if (get().token) {
        const desRes = await api.get('/designs');
        set({
          designs: desRes.data,
          activeDesign: get().activeDesign || desRes.data[0] || null,
        });
      }
    } catch (err) {
      console.error('Fetch error:', err);
    }
  },

  generateRoomDesigns: async (formData) => {
    let parsedPalette = ['#F3EEDF', '#1F4A37', '#C9A57B', '#E3B554'];
    let roomType = 'LIVING_ROOM';
    let styleName = 'Modern';

    if (formData instanceof FormData) {
      try {
        const rawPal = formData.get('palette');
        if (rawPal) parsedPalette = JSON.parse(rawPal);
      } catch {
        // Fallback to default palette
      }
      roomType = formData.get('roomType') || roomType;
      styleName = formData.get('styleName') || styleName;
    }

    const { data } = await api.post('/rooms/generate', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    const enrichedDesigns = (data.designs || []).map((design) => ({
      ...design,
      roomType: design.roomType || roomType,
      styleName: design.styleName || styleName,
      palette: design.palette || parsedPalette,
    }));

    set((state) => ({
      generatedBatch: enrichedDesigns,
      designs: [...enrichedDesigns, ...state.designs],
      activeDesign: enrichedDesigns[0] || null,
      historyPast: [],
      historyFuture: [],
    }));
    return enrichedDesigns;
  },

  setActiveDesign: (design) =>
    set({ activeDesign: design, selectedObjectId: null, historyPast: [], historyFuture: [] }),

  setViewMode: (viewMode) => set({ viewMode }),
  setActiveTool: (activeTool) => set({ activeTool }),
  setSelectedObjectId: (selectedObjectId) => set({ selectedObjectId }),

  updateRoomData: (updaterFn) => {
    const current = get().activeDesign;
    if (!current) return;
    const prevRoomData = JSON.parse(JSON.stringify(current.roomData));
    const nextRoomData = updaterFn(JSON.parse(JSON.stringify(current.roomData)));

    // Recalculate INR costs dynamically across all room types
    const objs = nextRoomData.objects || [];
    const furnitureTotal = objs
      .filter((o) => FURNITURE_CATEGORIES.includes(o.category))
      .reduce((sum, o) => sum + (o.priceInr || 0), 0);
    const decorTotal =
      objs.filter((o) => o.category === 'Decor').reduce((sum, o) => sum + (o.priceInr || 0), 0) + 3500;
    const lightingTotal = objs
      .filter((o) => o.category === 'Lighting')
      .reduce((sum, o) => sum + (o.priceInr || 0), 0);
    const othersTotal = 5500;
    const grandTotal = furnitureTotal + decorTotal + lightingTotal + othersTotal;

    set((state) => ({
      historyPast: [...state.historyPast.slice(-15), prevRoomData],
      historyFuture: [],
      activeDesign: {
        ...current,
        roomData: nextRoomData,
        costEstimate: {
          ...current.costEstimate,
          furnitureTotal,
          decorTotal,
          lightingTotal,
          othersTotal,
          grandTotal,
        },
      },
    }));
  },

  undo: () => {
    const { historyPast, historyFuture, activeDesign } = get();
    if (!activeDesign || historyPast.length === 0) return;
    const previous = historyPast[historyPast.length - 1];
    set({
      historyPast: historyPast.slice(0, -1),
      historyFuture: [activeDesign.roomData, ...historyFuture],
      activeDesign: { ...activeDesign, roomData: previous },
    });
  },

  redo: () => {
    const { historyPast, historyFuture, activeDesign } = get();
    if (!activeDesign || historyFuture.length === 0) return;
    const next = historyFuture[0];
    set({
      historyPast: [...historyPast, activeDesign.roomData],
      historyFuture: historyFuture.slice(1),
      activeDesign: { ...activeDesign, roomData: next },
    });
  },

  saveActiveDesign: async () => {
    const { activeDesign } = get();
    if (!activeDesign) return;
    const { data } = await api.put(`/designs/${activeDesign.id}`, {
      title: activeDesign.title,
      roomType: activeDesign.roomType,
      palette: activeDesign.palette,
      roomData: activeDesign.roomData,
      costs: {
        furnitureTotal: activeDesign.costEstimate?.furnitureTotal || 0,
        flooringTotal: activeDesign.costEstimate?.flooringTotal || 0,
        curtainsTotal: activeDesign.costEstimate?.curtainsTotal || 0,
        lightingTotal: activeDesign.costEstimate?.lightingTotal || 0,
        wallpaperTotal: activeDesign.costEstimate?.wallpaperTotal || 0,
        decorTotal: activeDesign.costEstimate?.decorTotal || 0,
        othersTotal: activeDesign.costEstimate?.othersTotal || 0,
        grandTotal: activeDesign.costEstimate?.grandTotal || 0,
      },
    });
    const merged = {
      ...data,
      roomType: data.roomType || activeDesign.roomType,
      palette: data.palette || activeDesign.palette,
    };
    set((state) => ({
      activeDesign: merged,
      designs: state.designs.map((d) => (d.id === merged.id ? merged : d)),
    }));
    return merged;
  },
}));