
import React, { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {ArrowRight, ShoppingCart, Star} from 'lucide-react';
import { useStore } from '../store/useStore';
import ProductCard from '../components/ProductCard';
import toast from 'react-hot-toast';
import { Product } from '../types';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart, products } = useStore();

  // نقشه تصاویر ژاکارد/کار شده برای ساخت محصول مجازی در صورت نیاز
  const jakardImageMap = useMemo(() => (import.meta as any).glob('../../img/ژاکارد img/*', { eager: true, as: 'url' }) as Record<string, string>, []);
  const workedImageMap = useMemo(() => (import.meta as any).glob('../../img/کارشده/img/*', { eager: true, as: 'url' }) as Record<string, string>, []);

  const buildVirtualProduct = (productId: string | undefined): Product | undefined => {
    if (!productId) return undefined;
    if (productId.startsWith('jakard-')) {
      // استخراج ایندکس از شناسه
      const indexStr = productId.replace('jakard-', '');
      const index = parseInt(indexStr, 10) - 1;
      const urls = Object.values(jakardImageMap);
      if (index >= 0 && index < urls.length) {
        const image = urls[index];
        return {
          id: productId,
          name: `ژاکارد ${index + 1}`,
          description: 'پارچه ژاکارد با بافت مناسب مانتو و کت. کیفیت مطلوب و ایستایی کتی.',
          shortDescription: 'ژاکارد مناسب مانتو/کت',
          price: 320000,
          image,
          category: 'کت دامنی',
          featured: false,
          inStock: true,
          material: 'ژاکارد کنفی',
          width: '150 سانتی‌متر',
          weight: '120 گرم در متر',
          colors: ['طلایی', 'کرمی'],
          sizes: ['1 متر', '1.5 متر', '2 متر']
        };
      }
    }
    if (productId.startsWith('worked-')) {
      const indexStr = productId.replace('worked-', '');
      const index = parseInt(indexStr, 10) - 1;
      const urls = Object.values(workedImageMap);
      if (index >= 0 && index < urls.length) {
        const image = urls[index];
        return {
          id: productId,
          name: `کار شده ${index + 1}`,
          description: 'نمونه پارچه کار شده با جزئیات طرح. مناسب استفاده مجلسی و تزئینی.',
          shortDescription: 'پارچه کار شده',
          price: 320000,
          image,
          category: 'کار شده',
          featured: false,
          inStock: true,
          material: 'پارچه کار شده',
          width: '150 سانتی‌متر',
          weight: '120 گرم در متر',
          colors: ['طلایی', 'کرمی'],
          sizes: ['1 متر', '1.5 متر', '2 متر']
        };
      }
    }
    return undefined;
  };

  const product: Product | undefined = useMemo(() => {
    const found = products.find(p => p.id === id);
    return found ?? buildVirtualProduct(id);
  }, [products, id, jakardImageMap, workedImageMap]);
  const [meters, setMeters] = useState<string>('');
  const [centimeters, setCentimeters] = useState<string>('');
  
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">محصول یافت نشد</h2>
          <Link to="/shop" className="btn-primary">
            بازگشت به فروشگاه
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success('محصول به سبد خرید اضافه شد');
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center mb-8 text-sm">
          <Link to="/" className="text-blue-600 hover:text-blue-800">صفحه اصلی</Link>
          <span className="mx-2 text-gray-500">/</span>
          <Link to="/shop" className="text-blue-600 hover:text-blue-800">فروشگاه</Link>
          <span className="mx-2 text-gray-500">/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        {/* Product Details */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <div className="relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-96 lg:h-full object-cover rounded-lg"
              />
              {product.featured && (
                <span className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 text-sm rounded-full">
                  ویژه
                </span>
              )}
            </div>

            {/* Product Info */}
            <div className="flex flex-col justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  {product.name}
                </h1>
                
                <div className="flex items-center mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <span className="mr-2 text-gray-600">(۴.۸ از ۵)</span>
                </div>

                {product.shortDescription && (
                  <p className="text-gray-700 leading-relaxed mb-2">
                    {product.shortDescription}
                  </p>
                )}

                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Product Specifications */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">مشخصات محصول</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="text-gray-600">جنس:</span>
                      <span className="mr-2 font-medium">{product.material}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">عرض:</span>
                      <span className="mr-2 font-medium">{product.width}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">وزن:</span>
                      <span className="mr-2 font-medium">{product.weight}</span>
                    </div>
                    {product.colors && product.colors.length > 0 && (
                      <div className="sm:col-span-2 flex flex-wrap items-center gap-2">
                        <span className="text-gray-600">رنگ‌ها:</span>
                        {product.colors.map((c) => (
                          <span key={c} className="px-2 py-1 text-xs bg-gray-100 rounded">
                            {c}
                          </span>
                        ))}
                      </div>
                    )}
                    {product.sizes && product.sizes.length > 0 && (
                      <div className="sm:col-span-2 flex flex-wrap items-center gap-2">
                        <span className="text-gray-600">سایزها/طول‌ها:</span>
                        {product.sizes.map((s) => (
                          <span key={s} className="px-2 py-1 text-xs bg-gray-100 rounded">
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                    <div>
                      <span className="text-gray-600">وضعیت:</span>
                      <span className={`mr-2 font-medium ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                        {product.inStock ? 'موجود' : 'ناموجود'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-4xl md:text-5xl font-extrabold text-blue-700 mb-6">
                  {formatPrice(product.price)} <span className="text-2xl md:text-3xl font-bold">تومان</span>
                </div>

                {/* مقدار پارچه: متر و سانتی‌متر */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">مقدار پارچه</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-1">
                      <label className="block text-sm text-gray-600 mb-1">متر</label>
                      <input
                        type="number"
                        min={0}
                        value={meters}
                        onChange={(e) => setMeters(e.target.value)}
                        placeholder="مثلاً 2"
                        className="input-field"
                      />
                    </div>
                    <div className="sm:col-span-1">
                      <label className="block text-sm text-gray-600 mb-1">سانتی‌متر</label>
                      <input
                        type="number"
                        min={0}
                        max={99}
                        value={centimeters}
                        onChange={(e) => setCentimeters(e.target.value)}
                        placeholder="مثلاً 30"
                        className="input-field"
                      />
                    </div>
                    <div className="sm:col-span-1 flex items-end">
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">جمع مقدار:</span>{' '}
                        {(() => {
                          const m = parseFloat(meters || '0');
                          const c = parseFloat(centimeters || '0');
                          const totalMeters = m + (isNaN(c) ? 0 : c / 100);
                          return totalMeters > 0 ? `${totalMeters.toFixed(2)} متر` : '—';
                        })()}
                      </div>
                    </div>
                  </div>
                </div>

                {/* جدول مشخصات تکمیلی */}
                <div className="overflow-x-auto mb-8">
                  <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
                    <tbody className="divide-y divide-gray-200">
                      <tr className="bg-white">
                        <td className="px-4 py-3 text-gray-600 whitespace-nowrap">عرض</td>
                        <td className="px-4 py-3 font-medium">150</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="px-4 py-3 text-gray-600 whitespace-nowrap">ضخامت</td>
                        <td className="px-4 py-3 font-medium">متوسط</td>
                      </tr>
                      <tr className="bg-white">
                        <td className="px-4 py-3 text-gray-600 whitespace-nowrap">کاربری</td>
                        <td className="px-4 py-3 font-medium">ژاکارد مانتویی, ژاکارد کتی</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="px-4 py-3 text-gray-600 whitespace-nowrap">ایستایی</td>
                        <td className="px-4 py-3 font-medium">کتی</td>
                      </tr>
                      <tr className="bg-white">
                        <td className="px-4 py-3 text-gray-600 whitespace-nowrap">جنس</td>
                        <td className="px-4 py-3 font-medium">ژاکارد کنفی</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="px-4 py-3 text-gray-600 whitespace-nowrap">نوع فروش</td>
                        <td className="px-4 py-3 font-medium">—</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className={`flex-1 flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                    product.inStock
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <ShoppingCart className="h-5 w-5 ml-2" />
                  افزودن به سبد خرید
                </button>
                <Link
                  to="/shop"
                  className="flex items-center justify-center px-6 py-3 border-2 border-gray-300 text-gray-700 hover:border-gray-400 rounded-lg font-medium transition-all duration-200"
                >
                  <ArrowRight className="h-5 w-5 ml-2" />
                  بازگشت به فروشگاه
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">محصولات مشابه</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
