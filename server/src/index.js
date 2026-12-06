import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { PrismaClient } from '@prisma/client';
import { requireAuth } from './middleware/auth.js';
import { generateRoomDesignPlan } from './services/aiEngine.js';

dotenv.config();
const app = express();
const prisma = new PrismaClient();

const uploadDir = path.resolve('uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => cb(null, `${Date.now()}-${file.originalname.replace(/\s+/g, '_')}`),
});
const upload = multer({ storage });

app.use(cors({ origin: process.env.CLIENT_URL || '*', credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use('/uploads', express.static(uploadDir));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', app: 'Roomly API', timestamp: new Date().toISOString() });
});

// ==================== AUTH ROUTES ====================
app.post('/api/auth/register', async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) return res.status(400).json({ message: 'Email already registered' });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { fullName, email, passwordHash, profile: { create: { currency: 'INR' } } },
    });
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({
      token,
      user: { id: user.id, fullName: user.fullName, email: user.email, plan: user.plan, role: user.role },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({
      token,
      user: { id: user.id, fullName: user.fullName, email: user.email, plan: user.plan, role: user.role },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get('/api/auth/me', requireAuth, async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.userId },
    include: { profile: true },
  });
  if (!user) return res.status(404).json({ message: 'User not found' });
  const { passwordHash, ...safeUser } = user;
  res.json(safeUser);
});

// ==================== ROOMS & AI GENERATION ====================
app.post('/api/rooms/generate', requireAuth, upload.single('photo'), async (req, res) => {
  try {
    const { name, roomType, lengthFt, widthFt, heightFt, styleName, budgetInr, palette, requirements } = req.body;
    const parsedPalette = typeof palette === 'string' ? JSON.parse(palette) : palette || ['#F5F2EB'];

    const style =
      (await prisma.designStyle.findFirst({ where: { name: { equals: styleName || 'Modern' } } })) ||
      (await prisma.designStyle.findFirst());

    const room = await prisma.room.create({
      data: {
        userId: req.userId,
        name: name || `${style.name} ${roomType || 'Living Room'}`,
        roomType: roomType || 'LIVING_ROOM',
        lengthFt: Number(lengthFt) || 14,
        widthFt: Number(widthFt) || 12,
        heightFt: Number(heightFt) || 10,
        budgetInr: Number(budgetInr) || 100000,
        paletteJson: JSON.stringify(parsedPalette),
        requirements: requirements || '',
        images: req.file
          ? {
              create: {
                imageUrl: `/uploads/${req.file.filename}`,
                analysisJson: JSON.stringify({ windowsDetected: 1, naturalLight: 'high' }),
              },
            }
          : undefined,
      },
      include: { images: true },
    });

    const availableProducts = await prisma.product.findMany();
    const generatedOptions = await generateRoomDesignPlan({
      roomType: room.roomType,
      lengthFt: room.lengthFt,
      widthFt: room.widthFt,
      heightFt: room.heightFt,
      styleName: style.name,
      budgetInr: room.budgetInr,
      palette: parsedPalette,
      requirements: room.requirements,
      availableProducts,
    });

    const createdDesigns = [];
    for (const opt of generatedOptions) {
      const design = await prisma.design.create({
        data: {
          userId: req.userId,
          roomId: room.id,
          styleId: style.id,
          title: opt.title,
          matchScore: opt.matchScore,
          previewImgUrl: style.previewUrl,
          roomDataJson: JSON.stringify(opt.roomData),
          versions: { create: { versionNum: 1, roomDataJson: JSON.stringify(opt.roomData) } },
          costEstimate: { create: opt.costs },
        },
        include: { style: true, room: { include: { images: true } }, costEstimate: true },
      });
      createdDesigns.push({ ...design, roomData: opt.roomData });
    }

    res.status(201).json({ room, designs: createdDesigns });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ==================== DESIGNS (EDITOR, GALLERY, SAVE) ====================
app.get('/api/designs', requireAuth, async (req, res) => {
  const designs = await prisma.design.findMany({
    where: { userId: req.userId },
    include: { style: true, room: { include: { images: true } }, costEstimate: true },
    orderBy: { updatedAt: 'desc' },
  });
  res.json(designs.map((d) => ({ ...d, roomData: JSON.parse(d.roomDataJson) })));
});

app.get('/api/designs/:id', requireAuth, async (req, res) => {
  const design = await prisma.design.findUnique({
    where: { id: req.params.id },
    include: {
      style: true,
      room: { include: { images: true } },
      costEstimate: true,
      versions: { orderBy: { versionNum: 'desc' }, take: 10 },
    },
  });
  if (!design) return res.status(404).json({ message: 'Design not found' });
  res.json({ ...design, roomData: JSON.parse(design.roomDataJson) });
});

app.put('/api/designs/:id', requireAuth, async (req, res) => {
  try {
    const { title, roomData, costs } = req.body;
    const versionCount = await prisma.designVersion.count({ where: { designId: req.params.id } });

    const updated = await prisma.design.update({
      where: { id: req.params.id },
      data: {
        ...(title ? { title } : {}),
        roomDataJson: JSON.stringify(roomData),
        versions: {
          create: { versionNum: versionCount + 1, roomDataJson: JSON.stringify(roomData) },
        },
        ...(costs ? { costEstimate: { upsert: { create: costs, update: costs } } } : {}),
      },
      include: { style: true, room: true, costEstimate: true },
    });

    res.json({ ...updated, roomData });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/api/designs/:id', requireAuth, async (req, res) => {
  await prisma.design.delete({ where: { id: req.params.id } });
  res.json({ deleted: true });
});

// ==================== PRODUCTS & STYLES ====================
app.get('/api/products', async (req, res) => {
  const { category } = req.query;
  const products = await prisma.product.findMany({
    where: category && category !== 'All' ? { category: { name: category } } : undefined,
    include: { category: true, shoppingLinks: true },
  });
  res.json(products);
});

app.get('/api/styles', async (_req, res) => {
  const styles = await prisma.designStyle.findMany();
  res.json(styles);
});

// ==================== AI ASSISTANT CHAT ====================
app.post('/api/chat', requireAuth, async (req, res) => {
  const { message, designId } = req.body;
  await prisma.chatHistory.create({
    data: { userId: req.userId, designId: designId || null, role: 'user', message },
  });

  const lower = message.toLowerCase();
  let reply =
    'For a warm, cohesive layout, try pairing cream walls (#F5F2EB) with natural oak flooring and forest green accents.';
  if (lower.includes('20,000') || lower.includes('20000') || lower.includes('budget')) {
    reply =
      'Under ₹20,000, I recommend the Amazon Brand - Rivet Chair (₹18,999), Wooden Coffee Table (₹12,999), Livabliss Rug (₹8,999), and Philips Floor Lamp (₹7,499).';
  } else if (lower.includes('curtain')) {
    reply =
      'Floor-to-ceiling sheer linen curtains in warm oatmeal or deep sage green elongate your ceiling height and soften afternoon sunlight.';
  } else if (lower.includes('bedroom')) {
    reply =
      'For a serene bedroom, use warm alabaster walls, layered beige linen bedding, and 3000K warm bedside pendant lighting.';
  } else if (lower.includes('space')) {
    reply =
      'Choose a round pedestal coffee table (90 cm) to keep walkways open and use wall-mounted floating consoles instead of bulky cabinets.';
  }

  const savedReply = await prisma.chatHistory.create({
    data: { userId: req.userId, designId: designId || null, role: 'assistant', message: reply },
  });

  res.json(savedReply);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));