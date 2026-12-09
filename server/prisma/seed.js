import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('password123', 10);
  await prisma.user.upsert({
    where: { email: 'sujal@example.com' },
    update: {},
    create: {
      email: 'sujal@example.com',
      fullName: 'Sujal Bhostekar',
      passwordHash,
      role: 'ADMIN',
      plan: 'FREE',
      profile: { create: { city: 'Mumbai', currency: 'INR' } },
    },
  });

  const styles = [
    { name: 'Modern', slug: 'modern', description: 'Clean lines, warm neutrals, and functional elegance.', previewUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80' },
    { name: 'Minimalist', slug: 'minimalist', description: 'Clutter-free serenity with warm cream and organic oak.', previewUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80' },
    { name: 'Luxury', slug: 'luxury', description: 'Rich textures, brass accents, and statement lighting.', previewUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80' },
    { name: 'Scandinavian', slug: 'scandinavian', description: 'Bright airy spaces, light woods, and cozy textiles.', previewUrl: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800&q=80' },
    { name: 'Industrial', slug: 'industrial', description: 'Exposed textures, matte black metal, and warm leather.', previewUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80' },
    { name: 'Bohemian', slug: 'bohemian', description: 'Layered rugs, indoor plants, and earthy artisanal decor.', previewUrl: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?w=800&q=80' },
    { name: 'Traditional Indian', slug: 'traditional-indian', description: 'Teakwood craftsmanship, brass details, and warm heritage tones.', previewUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80' },
    { name: 'Japandi', slug: 'japandi', description: 'Warm Japanese minimalism paired with Scandinavian timber craft.', previewUrl: 'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=800&q=80' },
  ];

  for (const s of styles) {
    await prisma.designStyle.upsert({ where: { slug: s.slug }, update: {}, create: s });
  }

  const catNames = ['Furniture', 'Curtains', 'Flooring', 'Lighting', 'Wallpaper', 'Decoration'];
  const cats = {};
  for (const name of catNames) {
    const slug = name.toLowerCase();
    cats[name] = await prisma.productCategory.upsert({ where: { slug }, update: {}, create: { name, slug } });
  }

  const products = [
    // LIVING ROOM
    {
      categoryId: cats['Furniture'].id,
      name: 'IKEA KIVIK Sofa',
      brand: 'IKEA',
      description: '3-seater deep-cushioned fabric sofa with memory foam comfort.',
      priceInr: 64990,
      rating: 4.6,
      reviewCount: 11200,
      imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
      dimensionsJson: JSON.stringify({ length: 228, width: 95, height: 83 }),
      styleTagsJson: JSON.stringify(['LIVING_ROOM', 'Modern', 'Minimalist', 'Scandinavian', 'Japandi']),
      retailer: 'IKEA',
      url: 'https://www.ikea.com/in/en/',
    },
    {
      categoryId: cats['Furniture'].id,
      name: 'Amazon Brand - Rivet Chair',
      brand: 'Rivet',
      description: 'Mid-century upholstered accent armchair with solid wood legs.',
      priceInr: 18999,
      rating: 4.5,
      reviewCount: 856,
      imageUrl: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80',
      dimensionsJson: JSON.stringify({ length: 82, width: 84, height: 86 }),
      styleTagsJson: JSON.stringify(['LIVING_ROOM', 'BEDROOM', 'Modern', 'Minimalist', 'Japandi']),
      retailer: 'Amazon',
      url: 'https://www.amazon.in/',
    },
    {
      categoryId: cats['Furniture'].id,
      name: 'Wooden Coffee Table',
      brand: 'Urban Ladder',
      description: 'Round solid European oak pedestal coffee table with natural matte finish.',
      priceInr: 12999,
      rating: 4.6,
      reviewCount: 856,
      imageUrl: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=600&q=80',
      dimensionsJson: JSON.stringify({ length: 90, width: 90, height: 42 }),
      styleTagsJson: JSON.stringify(['LIVING_ROOM', 'Minimalist', 'Scandinavian', 'Modern', 'Japandi']),
      retailer: 'Urban Ladder',
      url: 'https://www.urbanladder.com/',
    },
    {
      categoryId: cats['Decoration'].id,
      name: 'Livabliss Rug',
      brand: 'Livabliss',
      description: 'Hand-loomed warm oatmeal textured wool-blend area rug (8x10 ft).',
      priceInr: 8999,
      rating: 4.5,
      reviewCount: 612,
      imageUrl: 'https://images.unsplash.com/photo-1600166898405-da9535204843?w=600&q=80',
      dimensionsJson: JSON.stringify({ length: 300, width: 240, height: 2 }),
      styleTagsJson: JSON.stringify(['LIVING_ROOM', 'BEDROOM', 'Minimalist', 'Bohemian', 'Modern']),
      retailer: 'Amazon',
      url: 'https://www.amazon.in/',
    },
    {
      categoryId: cats['Lighting'].id,
      name: 'Philips Floor Lamp',
      brand: 'Philips',
      description: 'Warm 3000K ambient linen drum shade standing floor lamp with brass stem.',
      priceInr: 7499,
      rating: 4.6,
      reviewCount: 405,
      imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80',
      dimensionsJson: JSON.stringify({ length: 40, width: 40, height: 155 }),
      styleTagsJson: JSON.stringify(['LIVING_ROOM', 'BEDROOM', 'OFFICE', 'Modern', 'Luxury']),
      retailer: 'Flipkart',
      url: 'https://www.flipkart.com/',
    },

    // BATHROOM
    {
      categoryId: cats['Furniture'].id,
      name: 'Floating Wood & Stone Vanity',
      brand: 'Jaquar',
      description: 'Wall-hung moisture-resistant teakwood vanity cabinet with white quartz counter and vessel basin.',
      priceInr: 28500,
      rating: 4.7,
      reviewCount: 318,
      imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&q=80',
      dimensionsJson: JSON.stringify({ length: 145, width: 56, height: 60 }),
      styleTagsJson: JSON.stringify(['BATHROOM', 'Modern', 'Luxury', 'Japandi', 'Minimalist']),
      retailer: 'Jaquar',
      url: 'https://www.jaquar.com/',
    },
    {
      categoryId: cats['Furniture'].id,
      name: 'Freestanding Soaking Bathtub',
      brand: 'Kohler',
      description: 'Sculpted ergonomic acrylic freestanding soaking tub with floor-mounted brass filler.',
      priceInr: 42000,
      rating: 4.8,
      reviewCount: 214,
      imageUrl: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600&q=80',
      dimensionsJson: JSON.stringify({ length: 170, width: 82, height: 58 }),
      styleTagsJson: JSON.stringify(['BATHROOM', 'Luxury', 'Modern', 'Minimalist']),
      retailer: 'Kohler India',
      url: 'https://www.kohler.co.in/',
    },
    {
      categoryId: cats['Decoration'].id,
      name: 'Backlit Arch Vanity Mirror',
      brand: 'Artisans Brass',
      description: 'Frameless arched LED backlit bathroom mirror with brushed brass trim and anti-fog sensor.',
      priceInr: 9500,
      rating: 4.6,
      reviewCount: 490,
      imageUrl: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&q=80',
      dimensionsJson: JSON.stringify({ length: 80, width: 5, height: 110 }),
      styleTagsJson: JSON.stringify(['BATHROOM', 'Modern', 'Luxury', 'Minimalist']),
      retailer: 'Amazon',
      url: 'https://www.amazon.in/',
    },
    {
      categoryId: cats['Decoration'].id,
      name: 'Woven Cotton Bath Runner',
      brand: 'Fabindia',
      description: 'Absorbent handloom organic cotton bath mat runner with anti-slip backing.',
      priceInr: 3499,
      rating: 4.5,
      reviewCount: 274,
      imageUrl: 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?w=600&q=80',
      dimensionsJson: JSON.stringify({ length: 150, width: 65, height: 2 }),
      styleTagsJson: JSON.stringify(['BATHROOM', 'Japandi', 'Minimalist', 'Bohemian']),
      retailer: 'Fabindia',
      url: 'https://www.fabindia.com/',
    },
    {
      categoryId: cats['Lighting'].id,
      name: 'Warm Brass Vanity Sconce Set',
      brand: 'Tisva',
      description: 'IP44 damp-rated brushed brass frosted globe wall sconce pair for bathroom vanities.',
      priceInr: 6800,
      rating: 4.7,
      reviewCount: 168,
      imageUrl: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&q=80',
      dimensionsJson: JSON.stringify({ length: 24, width: 18, height: 36 }),
      styleTagsJson: JSON.stringify(['BATHROOM', 'Luxury', 'Modern']),
      retailer: 'Amazon',
      url: 'https://www.amazon.in/',
    },

    // BEDROOM
    {
      categoryId: cats['Furniture'].id,
      name: 'Upholstered Queen Platform Bed',
      brand: 'Wakefit',
      description: 'Solid Sheesham wood frame queen bed with tufted linen-blend acoustic headboard.',
      priceInr: 48500,
      rating: 4.7,
      reviewCount: 1420,
      imageUrl: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&q=80',
      dimensionsJson: JSON.stringify({ length: 215, width: 175, height: 105 }),
      styleTagsJson: JSON.stringify(['BEDROOM', 'Modern', 'Minimalist', 'Scandinavian', 'Japandi']),
      retailer: 'Wakefit',
      url: 'https://www.wakefit.co/',
    },
    {
      categoryId: cats['Furniture'].id,
      name: 'Floating Teak Nightstand',
      brand: 'Urban Ladder',
      description: 'Wall-mounted solid teak bedside drawer unit with concealed soft-close runners.',
      priceInr: 7999,
      rating: 4.6,
      reviewCount: 389,
      imageUrl: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=600&q=80',
      dimensionsJson: JSON.stringify({ length: 48, width: 38, height: 22 }),
      styleTagsJson: JSON.stringify(['BEDROOM', 'Modern', 'Japandi', 'Minimalist']),
      retailer: 'Urban Ladder',
      url: 'https://www.urbanladder.com/',
    },

    // KITCHEN
    {
      categoryId: cats['Furniture'].id,
      name: 'Waterfall Marble Breakfast Island',
      brand: 'Sleek Kitchens',
      description: 'Modular quartz waterfall kitchen island with fluted oak paneling and concealed storage.',
      priceInr: 44000,
      rating: 4.7,
      reviewCount: 195,
      imageUrl: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&q=80',
      dimensionsJson: JSON.stringify({ length: 185, width: 85, height: 90 }),
      styleTagsJson: JSON.stringify(['KITCHEN', 'Modern', 'Luxury', 'Minimalist']),
      retailer: 'Sleek',
      url: 'https://www.sleekworld.com/',
    },
    {
      categoryId: cats['Furniture'].id,
      name: 'Brass & Leather Bar Stool',
      brand: 'Pepperfry',
      description: 'Counter-height saddle tan vegan leather bar stool with powder-coated brass footrest.',
      priceInr: 8999,
      rating: 4.5,
      reviewCount: 312,
      imageUrl: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=600&q=80',
      dimensionsJson: JSON.stringify({ length: 44, width: 44, height: 68 }),
      styleTagsJson: JSON.stringify(['KITCHEN', 'Modern', 'Industrial', 'Luxury']),
      retailer: 'Pepperfry',
      url: 'https://www.pepperfry.com/',
    },

    // DINING ROOM
    {
      categoryId: cats['Furniture'].id,
      name: '6-Seater Solid Teak Dining Table',
      brand: 'Pepperfry',
      description: 'Handcrafted Burmese teakwood 6-seater rectangular dining table with chamfered edges.',
      priceInr: 36500,
      rating: 4.6,
      reviewCount: 730,
      imageUrl: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&q=80',
      dimensionsJson: JSON.stringify({ length: 195, width: 98, height: 76 }),
      styleTagsJson: JSON.stringify(['DINING_ROOM', 'Modern', 'Traditional Indian', 'Scandinavian']),
      retailer: 'Pepperfry',
      url: 'https://www.pepperfry.com/',
    },
    {
      categoryId: cats['Furniture'].id,
      name: 'Upholstered Dining Chair',
      brand: 'Urban Ladder',
      description: 'Curved backrest bouclé dining chair with tapered ash wood legs.',
      priceInr: 7500,
      rating: 4.6,
      reviewCount: 412,
      imageUrl: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&q=80',
      dimensionsJson: JSON.stringify({ length: 52, width: 54, height: 80 }),
      styleTagsJson: JSON.stringify(['DINING_ROOM', 'Modern', 'Scandinavian', 'Japandi']),
      retailer: 'Urban Ladder',
      url: 'https://www.urbanladder.com/',
    },
    {
      categoryId: cats['Decoration'].id,
      name: 'Flatweave Jute Dining Rug',
      brand: 'Jaipur Rugs',
      description: 'Hand-braided natural golden jute area rug ideal under 6-seater dining tables.',
      priceInr: 9800,
      rating: 4.7,
      reviewCount: 289,
      imageUrl: 'https://images.unsplash.com/photo-1575414003591-ece8d0416c7a?w=600&q=80',
      dimensionsJson: JSON.stringify({ length: 270, width: 180, height: 1 }),
      styleTagsJson: JSON.stringify(['DINING_ROOM', 'Bohemian', 'Traditional Indian', 'Minimalist']),
      retailer: 'Jaipur Rugs',
      url: 'https://www.jaipurrugs.com/',
    },

    // OFFICE
    {
      categoryId: cats['Furniture'].id,
      name: 'Executive Walnut & Brass Study Desk',
      brand: 'Featherlite',
      description: 'Minimalist walnut veneer studio desk with concealed cable tray and brushed brass accents.',
      priceInr: 26500,
      rating: 4.6,
      reviewCount: 510,
      imageUrl: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&q=80',
      dimensionsJson: JSON.stringify({ length: 165, width: 78, height: 75 }),
      styleTagsJson: JSON.stringify(['OFFICE', 'Modern', 'Industrial', 'Minimalist']),
      retailer: 'Featherlite',
      url: 'https://www.featherlitefurniture.com/',
    },
    {
      categoryId: cats['Furniture'].id,
      name: 'Ergonomic Studio Task Chair',
      brand: 'Greensoul',
      description: 'Breathable woven mesh & lumbar-support studio task chair with tilt lock.',
      priceInr: 16999,
      rating: 4.6,
      reviewCount: 890,
      imageUrl: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600&q=80',
      dimensionsJson: JSON.stringify({ length: 64, width: 64, height: 102 }),
      styleTagsJson: JSON.stringify(['OFFICE', 'Modern', 'Minimalist']),
      retailer: 'Amazon',
      url: 'https://www.amazon.in/',
    },
  ];

  // Remove duplicate product names from earlier seed runs
  const allExisting = await prisma.product.findMany({ orderBy: { createdAt: 'asc' } });
  const seenNames = new Set();
  for (const prod of allExisting) {
    if (seenNames.has(prod.name)) {
      await prisma.product.delete({ where: { id: prod.id } });
    } else {
      seenNames.add(prod.name);
    }
  }

  for (const p of products) {
    const { retailer, url, ...productData } = p;
    const existing = await prisma.product.findFirst({ where: { name: productData.name } });
    if (existing) {
      await prisma.product.update({
        where: { id: existing.id },
        data: { styleTagsJson: productData.styleTagsJson, imageUrl: productData.imageUrl, priceInr: productData.priceInr },
      });
    } else {
      const created = await prisma.product.create({ data: productData });
      await prisma.shoppingLink.create({
        data: { productId: created.id, retailer, url, priceInr: created.priceInr },
      });
    }
  }

  console.log('SQLite database cleaned and seeded with room-tagged products!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });