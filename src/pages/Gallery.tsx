import React, { useEffect, useState } from 'react';

const Gallery: React.FC = () => {
  const [items, setItems] = useState<{ name: string; url: string }[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/gallery');
        if (!response.ok) {
          throw new Error('failed');
        }
        const data = await response.json();
        if (Array.isArray(data.items)) setItems(data.items);
        setError(null);
      } catch (_err) {
        setItems([]);
        setError('عدم توانایی در بارگذاری گالری. لطفاً بعداً تلاش کنید.');
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  return (
    <div className="py-16" style={{
      background: 'linear-gradient(135deg, rgba(180, 138, 61, 0.05) 0%, rgba(160, 118, 41, 0.08) 50%, rgba(140, 98, 21, 0.05) 100%)'
    }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div className="w-20"></div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">گالری محصولات</h1>
          <div className="w-20"></div>
        </div>
        {error && (
          <div className="mb-6 text-center text-red-600 text-sm">{error}</div>
        )}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {(loading ? Array.from({ length: 24 }).map((_, i) => ({ name: `s-${i}`, url: '' })) : items).map((item, idx) => (
            <div key={item.name || idx} className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              {loading ? (
                <div className="w-full h-48 bg-gray-200 animate-pulse"></div>
              ) : (
                <img
                  src={item.url}
                  alt={`تصویر گالری ${idx + 1}`}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                  decoding="async"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;


