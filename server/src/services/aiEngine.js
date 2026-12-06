export async function generateRoomDesignPlan({
  roomType,
  lengthFt,
  widthFt,
  heightFt,
  styleName,
  palette,
  availableProducts,
}) {
  const maxX = Math.max(2, lengthFt / 2 - 1.5);
  const maxZ = Math.max(2, widthFt / 2 - 1.5);
  const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

  const sofa = availableProducts.find((p) => p.name.toLowerCase().includes('sofa')) || availableProducts[0];
  const chair = availableProducts.find((p) => p.name.toLowerCase().includes('chair')) || availableProducts[1];
  const table = availableProducts.find((p) => p.name.toLowerCase().includes('table')) || availableProducts[2];
  const rug = availableProducts.find((p) => p.name.toLowerCase().includes('rug')) || availableProducts[3];
  const lamp = availableProducts.find((p) => p.name.toLowerCase().includes('lamp')) || availableProducts[4];

  const stylePalettes = {
    Modern: { wall: '#F5F2EB', floor: 'OAK_WOOD', curtain: '#4A5D4E' },
    Minimalist: { wall: '#FAF8F5', floor: 'LIGHT_ASH', curtain: '#D8D2C5' },
    Luxury: { wall: '#EDE6D8', floor: 'CARRARA_MARBLE', curtain: '#2C3E35' },
    Scandinavian: { wall: '#FFFFFF', floor: 'BIRCH_PLANK', curtain: '#E6E2D8' },
    Industrial: { wall: '#E5E2DC', floor: 'CONCRETE_SLATE', curtain: '#3B3B3B' },
    Bohemian: { wall: '#F7EFE2', floor: 'WARM_TEAK', curtain: '#C97B53' },
    'Traditional Indian': { wall: '#F6EBD9', floor: 'HERITAGE_TEAK', curtain: '#9E472A' },
  };

  const theme = stylePalettes[styleName] || stylePalettes.Modern;
  const primaryWall = Array.isArray(palette) && palette[0] ? palette[0] : theme.wall;

  const variants = [
    { suffix: 'Signature Layout', matchScore: 98, sofaColor: '#EAE2D3', chairColor: '#3D5A47' },
    { suffix: 'Balanced Flow', matchScore: 95, sofaColor: '#D6CFC2', chairColor: '#1D3B2A' },
    { suffix: 'Open Concept', matchScore: 92, sofaColor: '#F2EDE4', chairColor: '#8C6239' },
  ];

  return variants.map((v, idx) => {
    const objects = [
      {
        id: `obj_sofa_${idx + 1}`,
        productId: sofa?.id || null,
        category: 'Sofa',
        name: sofa?.name || 'IKEA KIVIK Sofa',
        posX: 0,
        posY: 0,
        posZ: clamp(-maxZ * 0.65, -maxZ, maxZ),
        rotY: 0,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        colorHex: v.sofaColor,
        priceInr: sofa?.priceInr || 64990,
      },
      {
        id: `obj_table_${idx + 1}`,
        productId: table?.id || null,
        category: 'Table',
        name: table?.name || 'Wooden Coffee Table',
        posX: 0,
        posY: 0,
        posZ: 0.2,
        rotY: 0,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        colorHex: '#B6895B',
        priceInr: table?.priceInr || 12999,
      },
      {
        id: `obj_chair_${idx + 1}`,
        productId: chair?.id || null,
        category: 'Chair',
        name: chair?.name || 'Amazon Brand - Rivet Chair',
        posX: clamp(maxX * 0.55, -maxX, maxX),
        posY: 0,
        posZ: clamp(maxZ * 0.35, -maxZ, maxZ),
        rotY: -0.65,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        colorHex: v.chairColor,
        priceInr: chair?.priceInr || 18999,
      },
      {
        id: `obj_rug_${idx + 1}`,
        productId: rug?.id || null,
        category: 'Decor',
        name: rug?.name || 'Livabliss Rug',
        posX: 0,
        posY: 0.01,
        posZ: -0.2,
        rotY: 0,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        colorHex: '#DDD3C3',
        priceInr: rug?.priceInr || 8999,
      },
      {
        id: `obj_lamp_${idx + 1}`,
        productId: lamp?.id || null,
        category: 'Lighting',
        name: lamp?.name || 'Philips Floor Lamp',
        posX: clamp(-maxX * 0.75, -maxX, maxX),
        posY: 0,
        posZ: clamp(-maxZ * 0.7, -maxZ, maxZ),
        rotY: 0,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        colorHex: '#E8B858',
        priceInr: lamp?.priceInr || 7499,
      },
    ];

    const furnitureTotal = objects
      .filter((o) => ['Sofa', 'Table', 'Chair'].includes(o.category))
      .reduce((s, o) => s + o.priceInr, 0);
    const decorTotal = objects.filter((o) => o.category === 'Decor').reduce((s, o) => s + o.priceInr, 0) + 3500;
    const lightingTotal = objects.filter((o) => o.category === 'Lighting').reduce((s, o) => s + o.priceInr, 0);
    const othersTotal = 5500;
    const grandTotal = furnitureTotal + decorTotal + lightingTotal + othersTotal;

    return {
      title: `${styleName} ${roomType.replace('_', ' ')} — ${v.suffix}`,
      matchScore: v.matchScore,
      roomData: {
        dimensions: { lengthFt, widthFt, heightFt },
        walls: { color: primaryWall, wallpaper: idx === 1 ? 'BOTANICAL_LEAF' : 'NONE', panelStyle: 'MINIMAL_TRIM' },
        flooring: { material: theme.floor, color: '#C6A37E' },
        curtains: { style: 'FLOOR_TO_CEILING', fabric: 'LINEN', color: theme.curtain, opacity: 0.85 },
        lighting: { temperature: 'WARM_3000K', brightness: 1.2 },
        objects,
      },
      costs: {
        furnitureTotal,
        flooringTotal: 0,
        curtainsTotal: 0,
        lightingTotal,
        wallpaperTotal: 0,
        decorTotal,
        othersTotal,
        grandTotal,
      },
    };
  });
}