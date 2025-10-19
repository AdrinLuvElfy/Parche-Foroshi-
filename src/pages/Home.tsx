
import React, { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {Star, Truck, Shield, Headphones} from 'lucide-react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import TiltedCard from '../components/TiltedCard';
import { useStore } from '../store/useStore';
import { products as sampleProducts } from '../data/products';

const Home: React.FC = () => {
  const { products, setProducts } = useStore();

  useEffect(() => {
    if (!products || products.length === 0) {
      setProducts(sampleProducts);
    }
  }, [products, setProducts]);

  // Load all gallery images at build/dev time without needing API
  const galleryItems = useMemo(() => {
    const g1 = import.meta.glob('../../img/گالری/img/*.{png,jpg,jpeg,webp,gif}', { eager: true, as: 'url' }) as Record<string, string>;
    const g2 = import.meta.glob('../../img/ژاکارد img/*.{png,jpg,jpeg,webp,gif}', { eager: true, as: 'url' }) as Record<string, string>;
    const g3 = import.meta.glob('../../img/کارشده/img/*.{png,jpg,jpeg,webp,gif}', { eager: true, as: 'url' }) as Record<string, string>;

    const mapToItems = (mods: Record<string, string>) => Object.entries(mods).map(([p, url]) => {
      const segments = p.split('/');
      const name = segments[segments.length - 1] || p;
      return { name, url };
    });

    const merged = [...mapToItems(g1), ...mapToItems(g2), ...mapToItems(g3)];

    // Deduplicate by url just in case
    const seen = new Set<string>();
    const unique = merged.filter((it) => {
      if (seen.has(it.url)) return false;
      seen.add(it.url);
      return true;
    });

    unique.sort((a, b) => a.name.localeCompare(b.name, 'fa'));
    return unique;
  }, []);

  const features = [
    {
      icon: <Truck className="h-8 w-8" />,
      title: 'ارسال سریع',
      description: 'ارسال رایگان برای خریدهای بالای ۵۰۰ هزار تومان'
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'تضمین کیفیت',
      description: 'تضمین کیفیت و اصالت تمامی محصولات'
    },
    {
      icon: <Headphones className="h-8 w-8" />,
      title: 'پشتیبانی ۲۴/۷',
      description: 'پشتیبانی و مشاوره رایگان در تمام ساعات'
    },
    {
      icon: <Star className="h-8 w-8" />,
      title: 'فروشگاه پارچه دی تو دی',
      description: 'انتخاب بهترین پارچه‌ها از معتبرترین برندها'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <section className="py-8 md:py-16" style={{
        backgroundColor: 'rgba(180, 138, 61, 0.08)'
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="text-center"
              >
                <div 
                  className="inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-blue-100 text-blue-600 rounded-full mb-3 md:mb-4 transition-all duration-300 hover:scale-110 hover:shadow-lg"
                >
                  {feature.icon}
                </div>
                <h3 
                  className={`text-base md:text-lg font-semibold text-gray-900 mb-2 ${
                    feature.title === 'فروشگاه پارچه دی تو دی' 
                      ? 'animate-blur-text animation-delay-300' 
                      : ''
                  }`}
                  data-aos="fade-up"
                  data-aos-duration="600"
                  data-aos-delay={index * 100 + 300}
                >
                  {feature.title}
                </h3>
                <p 
                  className="text-sm md:text-base text-gray-600"
                  data-aos="fade-up"
                  data-aos-duration="600"
                  data-aos-delay={index * 100 + 400}
                >
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="py-8 md:py-16" style={{
        background: 'linear-gradient(135deg, rgba(180, 138, 61, 0.08) 0%, rgba(160, 118, 41, 0.05) 50%, rgba(140, 98, 21, 0.08) 100%)'
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div 
            className="flex flex-col md:flex-row justify-between items-center mb-8 md:mb-12 gap-4"
          >
            <Link 
              to="/shop"
              className="flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-200 order-2 md:order-1"
            >
              <span className="text-sm font-medium">مشاهده همه</span>
              <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            
            <h2 
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 order-1 md:order-2"
            >
              دسته‌بندی‌های محصولات
            </h2>
            
            <div className="hidden md:block w-20"></div> {/* Spacer for balance */}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-3 md:gap-4" dir="rtl">
            {['ژاکارد', 'کرپ', 'مرلین', 'ساده جات', 'کت دامنی', 'لمه', 'ته قواره'].map((category, index) => {
              const logoImages = ['a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg', 'g.jpg'];
              const logoImage = logoImages[index] || 'a.jpg';
              
              return (
              <div
                key={category}
                className="text-center"
              >
                <Link
                  to="/shop"
                  className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 block"
                >
                  <img
                    src={`/img/${logoImage}`}
                    alt={category}
                    className="w-full h-32 md:h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE5MiIgdmlld0JveD0iMCAwIDMyMCAxOTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMTkyIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNjAgNjRMMjQwIDEyOEgxNjBMMTYwIDE5Mkw4MCAxMjhIMTYwWiIgZmlsbD0iIzlDQTNBRiIvPgo8dGV4dCB4PSIxNjAiIHk9IjE1MiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmaWxsPSIjNkI3MjgwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7Yt9i52YjYqCDYp9mE2KfYsdit2YrYqTwvdGV4dD4KPC9zdmc+';
                    }}
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 bg-white bg-opacity-90 rounded-full p-2 md:p-3 transition-all duration-300 transform scale-75 group-hover:scale-100">
                      <svg className="w-4 h-4 md:w-6 md:h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                    </div>
                  </div>
                </Link>
                <h3 className="mt-2 md:mt-3 text-sm md:text-base font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                  {category}
                </h3>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Gallery */}
      <section className="py-8 md:py-16" style={{
        background: 'linear-gradient(135deg, rgba(180, 138, 61, 0.05) 0%, rgba(160, 118, 41, 0.08) 50%, rgba(140, 98, 21, 0.05) 100%)'
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            className="flex justify-center items-center mb-8 md:mb-12"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="200"
          >
            <h2 
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900"
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay="400"
            >
              گالری محصولات
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
            {galleryItems.map((item, index) => (
              <div
                key={item.name || index}
                className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <img
                  src={item.url}
                  alt={`گالری محصول ${index + 1}`}
                  className="w-full h-32 md:h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE5MiIgdmlld0JveD0iMCAwIDMyMCAxOTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMTkyIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNjAgNjRMMjQwIDEyOEgxNjBMMTYwIDE5Mkw4MCAxMjhIMTYwWiIgZmlsbD0iIzlDQTNBRiIvPgo8dGV4dCB4PSIxNjAiIHk9IjE1MiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmaWxsPSIjNkI3MjgwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7Yt9i52YjYqCDYp9mE2KfYsdit2YrYqTwvdGV4dD4KPC9zdmc+';
                  }}
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 bg-white bg-opacity-90 rounded-full p-2 md:p-3 transition-all duration-300 transform scale-75 group-hover:scale-100">
                    <svg className="w-4 h-4 md:w-6 md:h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles Section */}
      <section className="py-8 md:py-16" style={{
        background: 'linear-gradient(135deg, rgba(180, 138, 61, 0.08) 0%, rgba(160, 118, 41, 0.05) 50%, rgba(140, 98, 21, 0.08) 100%)'
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="flex flex-col md:flex-row justify-between items-center mb-8 md:mb-12 gap-4"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="200"
          >
            <div className="hidden md:flex items-center space-x-4 space-x-reverse order-1">
              <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-200">
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors duration-200">
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            
            <h2 
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 order-2 md:order-2"
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay="400"
            >
              آخرین اخبار و مطالب
            </h2>
            
            <div className="hidden md:block w-20 order-3"></div> {/* Spacer for balance */}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6">
            {/* Article 1 */}
            <Link
              to="/article/1"
              className="rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 overflow-hidden cursor-pointer block"
              style={{
                backgroundColor: 'rgba(180, 138, 61, 0.12)',
                border: '1px solid rgba(180, 138, 61, 0.2)'
              }}
              data-aos="zoom-in"
              data-aos-duration="600"
              data-aos-delay="500"
            >
              <div className="relative">
                <img
                  src="/img/a.jpg"
                  alt="برای هر لباس چه مقدار پارچه بخرم؟"
                  className="w-full h-48 object-cover"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE5MiIgdmlld0JveD0iMCAwIDMyMCAxOTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMTkyIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNjAgNjRMMjQwIDEyOEgxNjBMMTYwIDE5Mkw4MCAxMjhIMTYwWiIgZmlsbD0iIzlDQTNBRiIvPgo8dGV4dCB4PSIxNjAiIHk9IjE1MiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmaWxsPSIjNkI3MjgwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7Yt9i52YjYqCDYp9mE2KfYsdit2YrYqTwvdGV4dD4KPC9zdmc+';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2">
                  برای هر لباس چه مقدار پارچه بخرم؟
                </h3>
                <p className="text-sm text-gray-600 line-clamp-3">
                  تمام افراد با سلیقه و خوش پوشی که به مد و فشن علاقه دارند، می‌دانند که انتخاب پارچه مناسب...
                </p>
                <div className="mt-4 flex items-center text-blue-600 text-sm font-medium">
                  <span>ادامه مطلب</span>
                  <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </div>
              </div>
            </Link>

            {/* Article 2 */}
            <Link
              to="/article/2"
              className="rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 overflow-hidden cursor-pointer block"
              style={{
                backgroundColor: 'rgba(180, 138, 61, 0.12)',
                border: '1px solid rgba(180, 138, 61, 0.2)'
              }}
              data-aos="zoom-in"
              data-aos-duration="600"
              data-aos-delay="600"
            >
              <div className="relative">
                <img
                  src="/img/b.jpg"
                  alt="همه چیز درباره مینی اسکارف، ترند شیک ۲۰۲۴"
                  className="w-full h-48 object-cover"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE5MiIgdmlld0JveD0iMCAwIDMyMCAxOTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMTkyIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNjAgNjRMMjQwIDEyOEgxNjBMMTYwIDE5Mkw4MCAxMjhIMTYwWiIgZmlsbD0iIzlDQTNBRiIvPgo8dGV4dCB4PSIxNjAiIHk9IjE1MiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmaWxsPSIjNkI3MjgwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7Yt9i52YjYqCDYp9mE2KfYsdit2YrYqTwvdGV4dD4KPC9zdmc+';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2">
                  همه چیز درباره مینی اسکارف، ترند شیک ۲۰۲۴
                </h3>
                <p className="text-sm text-gray-600 line-clamp-3">
                  سال ۲۰۲۴ سال ترندهای زیبا و شیکی است که بر اساس سلیقه و نیازهای مدرن طراحی شده‌اند...
                </p>
                <div className="mt-4 flex items-center text-blue-600 text-sm font-medium">
                  <span>ادامه مطلب</span>
                  <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </div>
              </div>
            </Link>

            {/* Article 3 */}
            <Link
              to="/article/3"
              className="rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 overflow-hidden cursor-pointer block"
              style={{
                backgroundColor: 'rgba(180, 138, 61, 0.12)',
                border: '1px solid rgba(180, 138, 61, 0.2)'
              }}
              data-aos="zoom-in"
              data-aos-duration="600"
              data-aos-delay="700"
            >
              <div className="relative">
                <img
                  src="/img/c.jpg"
                  alt="استفاده از رنگ نود برای استایل جذاب"
                  className="w-full h-48 object-cover"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE5MiIgdmlld0JveD0iMCAwIDMyMCAxOTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMTkyIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNjAgNjRMMjQwIDEyOEgxNjBMMTYwIDE5Mkw4MCAxMjhIMTYwWiIgZmlsbD0iIzlDQTNBRiIvPgo8dGV4dCB4PSIxNjAiIHk9IjE1MiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmaWxsPSIjNkI3MjgwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7Yt9i52YjYqCDYp9mE2KfYsdit2YrYqTwvdGV4dD4KPC9zdmc+';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2">
                  استفاده از رنگ نود برای استایل جذاب
                </h3>
                <p className="text-sm text-gray-600 line-clamp-3">
                  در چندین سال اخیر، طیفی از خنثی‌ترین رنگ‌ها در دنیای مد و فشن محبوبیت زیادی پیدا کرده‌اند...
                </p>
                <div className="mt-4 flex items-center text-blue-600 text-sm font-medium">
                  <span>ادامه مطلب</span>
                  <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </div>
              </div>
            </Link>

            {/* Article 4 */}
            <Link
              to="/article/4"
              className="rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 overflow-hidden cursor-pointer block"
              style={{
                backgroundColor: 'rgba(180, 138, 61, 0.12)',
                border: '1px solid rgba(180, 138, 61, 0.2)'
              }}
              data-aos="zoom-in"
              data-aos-duration="600"
              data-aos-delay="800"
            >
              <div className="relative">
                <img
                  src="/img/d.jpg"
                  alt="چگونه با رنگ مشکی استایل خاص مورد نظرمان را خلق کنیم؟"
                  className="w-full h-48 object-cover"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE5MiIgdmlld0JveD0iMCAwIDMyMCAxOTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMTkyIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNjAgNjRMMjQwIDEyOEgxNjBMMTYwIDE5Mkw4MCAxMjhIMTYwWiIgZmlsbD0iIzlDQTNBRiIvPgo8dGV4dCB4PSIxNjAiIHk9IjE1MiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmaWxsPSIjNkI3MjgwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7Yt9i52YjYqCDYp9mE2KfYsdit2YrYqTwvdGV4dD4KPC9zdmc+';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2">
                  چگونه با رنگ مشکی استایل خاص مورد نظرمان را خلق کنیم؟
                </h3>
                <p className="text-sm text-gray-600 line-clamp-3">
                  رنگ لباس‌های شما یک چیز کاملاً شخصی است. انتخاب رنگ مناسب می‌تواند شخصیت شما را...
                </p>
                <div className="mt-4 flex items-center text-blue-600 text-sm font-medium">
                  <span>ادامه مطلب</span>
                  <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </div>
              </div>
            </Link>

            {/* Article 5 */}
            <Link
              to="/article/5"
              className="rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 overflow-hidden cursor-pointer block"
              style={{
                backgroundColor: 'rgba(180, 138, 61, 0.12)',
                border: '1px solid rgba(180, 138, 61, 0.2)'
              }}
              data-aos="zoom-in"
              data-aos-duration="600"
              data-aos-delay="900"
            >
              <div className="relative">
                <img
                  src="/img/e.jpg"
                  alt="نکات مهم در انتخاب پارچه مناسب"
                  className="w-full h-48 object-cover"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE5MiIgdmlld0JveD0iMCAwIDMyMCAxOTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMTkyIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNjAgNjRMMjQwIDEyOEgxNjBMMTYwIDE5Mkw4MCAxMjhIMTYwWiIgZmlsbD0iIzlDQTNBRiIvPgo8dGV4dCB4PSIxNjAiIHk9IjE1MiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmaWxsPSIjNkI3MjgwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7Yt9i52YjYqCDYp9mE2KfYsdit2YrYqTwvdGV4dD4KPC9zdmc+';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2">
                  نکات مهم در انتخاب پارچه مناسب
                </h3>
                <p className="text-sm text-gray-600 line-clamp-3">
                  انتخاب پارچه مناسب یکی از مهم‌ترین عوامل در خلق یک استایل زیبا و راحت است...
                </p>
                <div className="mt-4 flex items-center text-blue-600 text-sm font-medium">
                  <span>ادامه مطلب</span>
                  <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
