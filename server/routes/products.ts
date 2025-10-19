import express from 'express';
import mongoose from 'mongoose';
import ProductModel from '../models/Product';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

const router = express.Router();

// Determine upload root (use env or fallback)
const uploadRoot = process.env.UPLOAD_DIR || (process.env.NODE_ENV === 'production'
  ? '/tmp/uploads'
  : path.join(process.cwd(), 'uploads'));

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    const dir = path.join(uploadRoot, 'products');
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (_req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, `product-${unique}${path.extname(file.originalname)}`);
  },
});
const upload = multer({ storage, limits: { fileSize: 15 * 1024 * 1024 } });

// List with filters
router.get('/', async (req, res) => {
  try {
    const { category, subcategory, search, inStock, featured, page = '1', limit = '24', sortBy = 'createdAt', sortOrder = 'desc' } = req.query as Record<string, string>;
    const filter: any = {};
    if (category && category !== 'همه') filter.category = category;
    if (subcategory && subcategory.trim() !== '') filter.subcategory = subcategory;
    if (typeof inStock !== 'undefined') filter.inStock = inStock === 'true';
    if (typeof featured !== 'undefined') filter.featured = featured === 'true';
    if (search) filter.search = search;

    const sort: any = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };
    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.min(Math.max(parseInt(limit, 10) || 24, 1), 100);

    const mongoFilter: any = {};
    if (filter.category) mongoFilter.category = filter.category;
    if (filter.subcategory) mongoFilter.subcategory = filter.subcategory;
    if (typeof filter.inStock !== 'undefined') mongoFilter.inStock = !!filter.inStock;
    if (typeof filter.featured !== 'undefined') mongoFilter.featured = !!filter.featured;
    if (filter.search) mongoFilter.$text = { $search: filter.search };

    const [items, total] = await Promise.all([
      ProductModel.find(mongoFilter)
        .sort(sort)
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      ProductModel.countDocuments(mongoFilter)
    ]);
    return res.json({ success: true, data: items, pagination: { page: pageNum, limit: limitNum, total, pages: Math.ceil(total / limitNum) } });
  } catch (e) {
    res.status(500).json({ success: false, message: 'خطا در دریافت محصولات' });
  }
});

router.get('/:id', async (req, res) => {
  const idParam: any = req.params.id;
  const item = await ProductModel.findById(idParam);
  if (!item) return res.status(404).json({ success: false, message: 'محصول یافت نشد' });
  res.json({ success: true, data: item });
});

router.post('/', upload.single('image'), async (req, res) => {
  try {
    const body: any = req.body;
    if (req.file) {
      body.image = `/uploads/products/${req.file.filename}`;
    } else {
      // اگر تصویر ارسال نشده، یک تصویر پیش‌فرض قرار دهید
      body.image = '/img/default-product.jpg';
    }
    // Normalize primitives
    const price = Number(body.price || 0);
    const inStock = typeof body.inStock === 'string' ? body.inStock === 'true' : !!body.inStock;
    const featured = typeof body.featured === 'string' ? body.featured === 'true' : !!body.featured;
    const material = body.material || 'نامشخص';

    // Normalize arrays coming from form-data
    const colorsArray = typeof body.colors === 'string' ? body.colors.split(',').map((s: string) => s.trim()).filter(Boolean) : Array.isArray(body.colors) ? body.colors : [];
    const sizesArray = typeof body.sizes === 'string' ? body.sizes.split(',').map((s: string) => s.trim()).filter(Boolean) : Array.isArray(body.sizes) ? body.sizes : [];
    let specsArray: any[] = [];
    if (typeof body.specs === 'string') {
      try { specsArray = JSON.parse(body.specs); } catch { specsArray = []; }
    } else if (Array.isArray(body.specs)) {
      specsArray = body.specs;
    }

    const createData: any = {
      name: body.name,
      description: body.description,
      shortDescription: body.shortDescription,
      price,
      category: body.category,
      subcategory: body.subcategory,
      material,
      width: body.width,
      weight: body.weight,
      inStock,
      featured,
      image: body.image,
    };
    createData.colors = colorsArray;
    createData.sizes = sizesArray;
    createData.specs = specsArray;
    const created = await ProductModel.create(createData);
    return res.status(201).json({ success: true, data: created });
  } catch (e) {
    console.error('Error creating product:', e);
    res.status(400).json({ success: false, message: 'ایجاد محصول نامعتبر است' });
  }
});

router.put('/:id', upload.single('image'), async (req, res) => {
  try {
    const body: any = req.body;
    if (req.file) {
      body.image = `/uploads/products/${req.file.filename}`;
    }
    // اگر تصویر جدید ارسال نشده، تصویر قبلی حفظ می‌شود
    const price = Number(body.price || 0);
    const inStock = typeof body.inStock === 'string' ? body.inStock === 'true' : !!body.inStock;
    const featured = typeof body.featured === 'string' ? body.featured === 'true' : !!body.featured;
    const material = body.material || 'نامشخص';

    const colorsArray = typeof body.colors === 'string' ? body.colors.split(',').map((s: string) => s.trim()).filter(Boolean) : Array.isArray(body.colors) ? body.colors : [];
    const sizesArray = typeof body.sizes === 'string' ? body.sizes.split(',').map((s: string) => s.trim()).filter(Boolean) : Array.isArray(body.sizes) ? body.sizes : [];
    let specsArray: any[] = [];
    if (typeof body.specs === 'string') {
      try { specsArray = JSON.parse(body.specs); } catch { specsArray = []; }
    } else if (Array.isArray(body.specs)) {
      specsArray = body.specs;
    }

    const updateData: any = {
      name: body.name,
      description: body.description,
      shortDescription: body.shortDescription,
      price,
      category: body.category,
      subcategory: body.subcategory,
      material,
      width: body.width,
      weight: body.weight,
      inStock,
      featured,
      image: body.image,
    };
    updateData.colors = colorsArray;
    updateData.sizes = sizesArray;
    updateData.specs = specsArray;
    const updated = await ProductModel.findByIdAndUpdate(req.params.id as any, updateData, { new: true });
    if (!updated) return res.status(404).json({ success: false, message: 'محصول یافت نشد' });
    return res.json({ success: true, data: updated });
  } catch (e) {
    console.error('Error updating product:', e);
    res.status(400).json({ success: false, message: 'به‌روزرسانی محصول نامعتبر است' });
  }
});

router.delete('/:id', async (req, res) => {
  const ok = await ProductModel.findByIdAndDelete(req.params.id as any);
  if (!ok) return res.status(404).json({ success: false, message: 'محصول یافت نشد' });
  res.json({ success: true, message: 'محصول حذف شد' });
});

export default router;


