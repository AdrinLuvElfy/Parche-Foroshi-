import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  description: string;
  shortDescription?: string;
  price: number;
  image: string;
  category: string; // main category name
  subcategory?: string; // optional subcategory label
  featured?: boolean;
  inStock: boolean;
  material: string;
  width: string;
  weight: string;
  colors?: string[];
  sizes?: string[];
  specs?: { key: string; value: string }[]; // جدول مشخصات
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  shortDescription: { type: String, trim: true },
  price: { type: Number, required: true, min: 0 },
  image: { type: String, required: true },
  category: { type: String, required: true, trim: true, index: true },
  subcategory: { type: String, trim: true, index: true },
  featured: { type: Boolean, default: false, index: true },
  inStock: { type: Boolean, default: true, index: true },
  material: { type: String, required: true, trim: true },
  width: { type: String, required: true, trim: true },
  weight: { type: String, required: true, trim: true },
  colors: [{ type: String, trim: true }],
  sizes: [{ type: String, trim: true }],
  specs: [{ key: { type: String, trim: true }, value: { type: String, trim: true } }]
}, { timestamps: true });

ProductSchema.index({ name: 'text', description: 'text' });

export default mongoose.model<IProduct>('Product', ProductSchema);


