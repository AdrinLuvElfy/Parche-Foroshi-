import express from 'express';
import mongoose from 'mongoose';
import CategoryModel from '../models/Category';

const router = express.Router();

router.get('/', async (_req, res) => {
  const items = await CategoryModel.find();
  res.json({ success: true, data: items });
});

router.post('/', async (req, res) => {
  try {
    const created = await CategoryModel.create(req.body);
    res.status(201).json({ success: true, data: created });
  } catch (e) {
    res.status(400).json({ success: false, message: 'ایجاد دسته نامعتبر است' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updated = await CategoryModel.findByIdAndUpdate(req.params.id as any, req.body, { new: true });
    if (!updated) return res.status(404).json({ success: false, message: 'دسته یافت نشد' });
    res.json({ success: true, data: updated });
  } catch (e) {
    res.status(400).json({ success: false, message: 'ویرایش دسته نامعتبر است' });
  }
});

router.delete('/:id', async (req, res) => {
  const deleted = await CategoryModel.findByIdAndDelete(req.params.id as any);
  if (!deleted) return res.status(404).json({ success: false, message: 'دسته یافت نشد' });
  res.json({ success: true, message: 'دسته حذف شد' });
});

export default router;


