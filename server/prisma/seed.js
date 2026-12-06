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
    {
      categoryId: cats['Furniture'].id,
      name: 'IKEA KIVIK Sofa',
      brand: 'IKEA',
      description: '3-seater deep-cushioned beige fabric sofa with memory foam comfort.',
      priceInr: 64990,
      rating: 4.6,
      reviewCount: 11200,
      imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
      dimensionsJson: JSON.stringify({ length: 228, width: 95, height: 83 }),
      styleTagsJson: JSON.stringify(['Modern', 'Minimalist', 'Scandinavian']),
      retailer: 'IKEA',
      url: 'https://www.ikea.com/in/en/',
    },
    {
      categoryId: cats['Furniture'].id,
      name: 'Amazon Brand - Rivet Chair',
      brand: 'Rivet',
      description: 'Mid-century olive forest green upholstered accent armchair with solid wood legs.',
      priceInr: 18999,
      rating: 4.5,
      reviewCount: 856,
      imageUrl: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80',
      dimensionsJson: JSON.stringify({ length: 82, width: 84, height: 86 }),
      styleTagsJson: JSON.stringify(['Modern', 'Minimalist']),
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
      styleTagsJson: JSON.stringify(['Minimalist', 'Scandinavian', 'Modern']),
      retailer: 'Amazon',
      url: 'https://www.amazon.in/',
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
      styleTagsJson: JSON.stringify(['Minimalist', 'Bohemian', 'Modern']),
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
      styleTagsJson: JSON.stringify(['Modern', 'Luxury', 'Minimalist']),
      retailer: 'Flipkart',
      url: 'https://www.flipkart.com/',
    },
  ];

  for (const p of products) {
    const { retailer, url, ...productData } = p;
    const created = await prisma.product.create({ data: productData });
    await prisma.shoppingLink.create({
      data: { productId: created.id, retailer, url, priceInr: created.priceInr },
    });
  }

  console.log('SQLite database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });