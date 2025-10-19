
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {Filter} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useStore } from '../store/useStore';
import { apiService } from '../services/api';

// دسته‌های اصلی و زیرمجموعه‌های وابسته
const MAIN_CATEGORIES = ['همه', 'ساده جات', 'کت دامنی', 'لمه', 'ته قواره'];
const SUBCATEGORIES: Record<string, string[]> = {
  'ساده جات': ['مرلین', 'کرپ', 'امریکایی', 'تور'],
  'کت دامنی': ['کرپ', 'ژاکارد'],
};

const Shop: React.FC = () => {
  const { setProducts, selectedCategory, setSelectedCategory, categories, products } = useStore();
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedSubcategory, setSelectedSubcategory] = useState('');
  const [searchParams] = useSearchParams();

  useEffect(() => {
    // همیشه از API دیتابیس بارگذاری کن
    const loadFromApi = async () => {
      try {
        const res = await apiService.getProducts({ limit: 200, sortBy: 'createdAt', sortOrder: 'desc' });
        if (res.success && res.data) {
          // سازگاری: colors و sizes ممکن است به صورت رشته ذخیره شده باشند
          const normalized = (res.data as any[]).map((p) => ({
            ...p,
            colors: Array.isArray(p.colors) ? p.colors : (typeof p.colors === 'string' && p.colors ? p.colors.split(',').map((s: string) => s.trim()).filter(Boolean) : []),
            sizes: Array.isArray(p.sizes) ? p.sizes : (typeof p.sizes === 'string' && p.sizes ? p.sizes.split(',').map((s: string) => s.trim()).filter(Boolean) : []),
          }));
          setProducts(normalized as any);
        }
      } catch (e) {
        console.error('Failed to load products from API', e);
      }
    };
    loadFromApi();
  }, [setProducts]);

  // Handle category from URL query parameter
  useEffect(() => {
    const categoryFromUrl = searchParams.get('category');
    if (categoryFromUrl && categories.includes(categoryFromUrl)) {
      setSelectedCategory(categoryFromUrl);
    }
  }, [searchParams, categories, setSelectedCategory]);

  // ریست زیرمجموعه هنگام تغییر دسته
  useEffect(() => {
    setSelectedSubcategory('');
  }, [selectedCategory]);

  // اعمال فیلتر دسته و زیرمجموعه
  useEffect(() => {
    if (selectedCategory === 'همه') {
      setFilteredProducts(products);
      return;
    }
    const filtered = products.filter((product) => {
      if (product.category !== selectedCategory) return false;
      if (selectedSubcategory && product.subcategory !== selectedSubcategory) return false;
      return true;
    });
    setFilteredProducts(filtered);
  }, [selectedCategory, selectedSubcategory, products]);

  return (
    <div className="min-h-screen bg-amber-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            فروشگاه پارچه دی تو دی
          </h1>
          <p className="text-lg text-gray-600">
            بهترین کیفیت پارچه را از ما بخواهید
          </p>
        </div>

        {/* Filters */}
        <div className="bg-amber-100 rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center mb-4">
            <Filter className="h-5 w-5 ml-2 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">فیلتر محصولات</h2>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {(MAIN_CATEGORIES.length ? MAIN_CATEGORIES : categories).map((category) => (
              <button
                key={category}
                onClick={() => { setSelectedCategory(category); setSelectedSubcategory(''); }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* زیرمجموعه‌های وابسته به دسته منتخب */}
          {selectedCategory !== 'همه' && SUBCATEGORIES[selectedCategory] && (
            <div className="flex flex-wrap gap-2 mt-4">
              {SUBCATEGORIES[selectedCategory].map((sub) => (
                <button
                  key={sub}
                  onClick={() => setSelectedSubcategory(sub)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                    selectedSubcategory === sub
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              محصولی یافت نشد
            </h3>
            <p className="text-gray-600">
              در این دسته‌بندی محصولی موجود نیست
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;
