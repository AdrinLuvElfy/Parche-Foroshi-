import React, { useEffect, useMemo, useState } from 'react';
import { apiService } from '../services/api';
import { Plus, Edit2, Trash2, Filter, Save, X } from 'lucide-react';

const MAIN_CATEGORIES = ['ساده جات', 'کت دامنی', 'لمه', 'ته قواره', 'کار شده'];
const SUBCATEGORIES: Record<string, string[]> = {
  'ساده جات': ['مرلین', 'کرپ', 'امریکایی', 'تور'],
  'کت دامنی': ['کرپ', 'ژاکارد']
};

const AdminProducts: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<any | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [filters, setFilters] = useState({ category: 'همه', subcategory: '' });

  const [form, setForm] = useState({
    name: '',
    description: '',
    shortDescription: '',
    price: '',
    category: '',
    subcategory: '',
    material: '',
    width: '',
    weight: '',
    colors: '',
    sizes: '',
    inStock: true,
    featured: false,
    specsJson: '[]',
    imageFile: null as File | null,
    image: ''
  });

  const subList = useMemo(() => SUBCATEGORIES[form.category] || [], [form.category]);

  const load = async () => {
    try {
      setLoading(true);
      console.log('Loading products with filters:', filters);
      const res = await apiService.getProducts({
        category: filters.category !== 'همه' ? filters.category : undefined,
        subcategory: filters.subcategory && filters.subcategory.trim() !== '' ? filters.subcategory : undefined,
        limit: 100,
        sortBy: 'createdAt',
        sortOrder: 'desc'
      });
      console.log('API response:', res);
      if (res.success && res.data) setItems(res.data as any[]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [filters.category, filters.subcategory]);

  const resetForm = () => {
    setEditing(null);
    setForm({
      name: '', description: '', shortDescription: '', price: '', category: '', subcategory: '',
      material: '', width: '', weight: '', colors: '', sizes: '', inStock: true, featured: false,
      specsJson: '[]', imageFile: null, image: ''
    });
  };

  // باز کردن مودال ایجاد محصول با پیش‌فرض‌ گرفتن دسته/زیرمجموعه از فیلترها
  const openCreateModal = () => {
    const defaultCategory = (filters.category && filters.category !== 'همه' && MAIN_CATEGORIES.includes(filters.category))
      ? filters.category
      : '';
    const allowedSubs = defaultCategory ? (SUBCATEGORIES[defaultCategory] || []) : [];
    const defaultSub = (filters.subcategory && allowedSubs.includes(filters.subcategory))
      ? filters.subcategory
      : '';

    resetForm();
    // مقداردهی فرم پس از ریست با دسته/زیرمجموعه منتخب فعلی
    setForm(v => ({
      ...v,
      category: defaultCategory,
      subcategory: defaultSub,
    }));
    setShowModal(true);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.category || !form.width || !form.weight) {
      alert('فیلدهای ستاره‌دار را کامل کنید');
      return;
    }
    if (!editing && !form.imageFile) {
      alert('لطفاً تصویر محصول را انتخاب کنید');
      return;
    }
    const payload: Record<string, any> = {
      name: form.name,
      description: form.shortDescription || form.description || form.name,
      shortDescription: form.shortDescription,
      price: Number(form.price || 0),
      category: form.category,
      subcategory: form.subcategory || undefined,
      material: 'نامشخص', // فیلد material اجباری است
      width: form.width,
      weight: form.weight,
      colors: form.colors ? form.colors.split(',').map((s: string) => s.trim()).filter(Boolean) : [],
      inStock: form.inStock,
    };
    try {
      setSubmitting(true);
      if (editing) {
        await apiService.updateProduct(editing.id, payload, form.imageFile || undefined);
      } else {
        await apiService.createProduct(payload, form.imageFile || undefined);
      }
      setShowModal(false);
      resetForm();
      load();
    } catch (err: any) {
      const message = err?.message || 'ارسال ناموفق بود. اتصال سرور را بررسی کنید';
      alert(message);
    } finally {
      setSubmitting(false);
    }
  };

  const startEdit = (it: any) => {
    setEditing(it);
    setForm({
      name: it.name || '',
      description: it.description || '',
      shortDescription: it.shortDescription || '',
      price: String(it.price || ''),
      category: it.category || '',
      subcategory: it.subcategory || '',
      material: it.material || '',
      width: it.width || '',
      weight: it.weight || '',
      colors: (it.colors || []).join(', '),
      sizes: (it.sizes || []).join(', '),
      inStock: !!it.inStock,
      featured: !!it.featured,
      specsJson: JSON.stringify(it.specs || []),
      imageFile: null,
      image: it.image || ''
    });
    setShowModal(true);
  };

  const remove = async (id: string) => {
    if (!confirm('حذف این محصول؟')) return;
    await apiService.deleteProduct(id);
    load();
  };


  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">مدیریت محصولات</h1>
          <p className="text-gray-600">{items.length} محصول</p>
        </div>
        <button onClick={openCreateModal} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
          <Plus className="h-5 w-5" />
          افزودن محصول
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">دسته</label>
            <select value={filters.category} onChange={(e) => setFilters(v => ({ ...v, category: e.target.value, subcategory: '' }))} className="w-full px-3 py-2 border rounded-lg">
              {['همه', ...MAIN_CATEGORIES].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">زیرمجموعه</label>
            <select value={filters.subcategory} onChange={(e) => setFilters(v => ({ ...v, subcategory: e.target.value }))} disabled={!SUBCATEGORIES[filters.category]} className="w-full px-3 py-2 border rounded-lg disabled:opacity-50">
              <option value="">—</option>
              {(SUBCATEGORIES[filters.category] || []).map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((p) => (
          <div key={p.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
            <img src={p.image} alt={p.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900 line-clamp-1">{p.name}</h3>
                <span className={`px-2 py-1 text-xs rounded-full ${p.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{p.inStock ? 'موجود' : 'ناموجود'}</span>
              </div>
              <p className="text-gray-600 text-sm mb-2 line-clamp-2">{p.description}</p>
              <div className="flex items-center justify-between mb-3">
                <span className="text-blue-600 font-bold">{(p.price || 0).toLocaleString('fa-IR')} تومان</span>
                <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">{p.category}{p.subcategory ? ` • ${p.subcategory}` : ''}</span>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => startEdit(p)} className="flex-1 bg-blue-50 text-blue-600 py-2 px-3 rounded-lg hover:bg-blue-100 flex items-center justify-center gap-1"><Edit2 className="h-4 w-4" />ویرایش</button>
                <button onClick={() => remove(String(p.id))} className="flex-1 bg-red-50 text-red-600 py-2 px-3 rounded-lg hover:bg-red-100 flex items-center justify-center gap-1"><Trash2 className="h-4 w-4" />حذف</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">{editing ? 'ویرایش محصول' : 'افزودن محصول'}</h2>
              <button onClick={() => { setShowModal(false); }} className="text-gray-500 hover:text-gray-700"><X className="h-6 w-6" /></button>
            </div>

            <form onSubmit={submit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">نام *</label>
                  <input value={form.name} onChange={e => setForm(v => ({ ...v, name: e.target.value }))} required className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">قیمت (تومان) *</label>
                  <input type="number" min="0" value={form.price} onChange={e => setForm(v => ({ ...v, price: e.target.value }))} required className="w-full px-3 py-2 border rounded-lg" />
                </div>
              </div>

              {/* توضیحات حذف شد */}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">توضیح کوتاه</label>
                <input value={form.shortDescription} onChange={e => setForm(v => ({ ...v, shortDescription: e.target.value }))} className="w-full px-3 py-2 border rounded-lg" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">دسته *</label>
                  <select value={form.category} onChange={e => setForm(v => ({ ...v, category: e.target.value, subcategory: '' }))} required className="w-full px-3 py-2 border rounded-lg">
                    <option value="">انتخاب کنید</option>
                    {MAIN_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">زیرمجموعه</label>
                  <select value={form.subcategory} onChange={e => setForm(v => ({ ...v, subcategory: e.target.value }))} disabled={!subList.length} className="w-full px-3 py-2 border rounded-lg disabled:opacity-50">
                    <option value="">—</option>
                    {subList.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* جنس حذف شد */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">عرض *</label>
                  <input value={form.width} onChange={e => setForm(v => ({ ...v, width: e.target.value }))} required className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">وزن *</label>
                  <input value={form.weight} onChange={e => setForm(v => ({ ...v, weight: e.target.value }))} required className="w-full px-3 py-2 border rounded-lg" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">رنگ‌ها (با ویرگول ,)</label>
                <input value={form.colors} onChange={e => setForm(v => ({ ...v, colors: e.target.value }))} className="w-full px-3 py-2 border rounded-lg" />
              </div>

              {/* مشخصات (JSON) حذف شد */}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <input id="inStock" type="checkbox" checked={form.inStock} onChange={e => setForm(v => ({ ...v, inStock: e.target.checked }))} className="h-4 w-4" />
                  <label htmlFor="inStock" className="text-sm text-gray-700">موجود</label>
                </div>
                {/* ویژه حذف شد */}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">تصویر</label>
                <input type="file" accept="image/*" onChange={e => setForm(v => ({ ...v, imageFile: e.target.files?.[0] || null }))} className="block w-full text-sm" />
                {form.image && <img src={form.image} alt="preview" className="mt-3 w-full h-40 object-cover rounded-md border" />}
              </div>

              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={submitting} className={`flex-1 ${submitting ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'} text-white py-2.5 rounded-lg flex items-center justify-center gap-2`}>
                  <Save className="h-4 w-4" />
                  {submitting ? 'در حال ارسال...' : (editing ? 'ذخیره' : 'افزودن')}
                </button>
                <button type="button" onClick={() => setShowModal(false)} disabled={submitting} className={`flex-1 ${submitting ? 'bg-gray-200 cursor-not-allowed' : 'bg-gray-200 hover:bg-gray-300'} text-gray-800 py-2.5 rounded-lg`}>
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;


