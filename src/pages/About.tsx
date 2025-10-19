
import React from 'react';
import darbareMa from '/img/home.jpg';
import {Award, Users, Clock, Heart} from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: <Users className="h-8 w-8" />, number: '۱۰۰۰+', label: 'مشتری راضی' },
    { icon: <Clock className="h-8 w-8" />, number: '30+', label: 'سال تجربه' },
    { icon: <Award className="h-8 w-8" />, number: '۵۰۰+', label: 'نوع پارچه' },
    { icon: <Heart className="h-8 w-8" />, number: '۹۸%', label: 'رضایت مشتری' },
  ];

  return (
    <div className="min-h-screen" style={{
      background: 'linear-gradient(135deg, rgba(180, 138, 61, 0.05) 0%, rgba(160, 118, 41, 0.08) 50%, rgba(140, 98, 21, 0.05) 100%)'
    }}>
      {/* Hero Section */}
      <div className="relative h-64 md:h-80">
        <div className="absolute inset-0">
          <img
            src={darbareMa}
            alt="درباره ما"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-2 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]">
              درباره پارچه سرای بزرگ دی تو دی لهراسبی
            </h1>
            <p className="text-2xl md:text-3xl font-semibold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]">
              با بیش از 30 سال سابقه کاری در این حوزه
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="py-16" style={{
        background: 'linear-gradient(135deg, rgba(180, 138, 61, 0.08) 0%, rgba(160, 118, 41, 0.05) 50%, rgba(140, 98, 21, 0.08) 100%)'
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                داستان ما
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                پارچه‌سرای ما با بیش از ۳۰ سال تجربه در صنعت پارچه و پوشاک، همواره تلاش کرده است تا ترکیبی از کیفیت، زیبایی و اعتماد را به مشتریان خود ارائه دهد. از روزهای آغازین فعالیت تا امروز، هدف ما تأمین بهترین پارچه‌ها از نظر جنس، طرح و دوام بوده است تا پاسخ‌گوی سلیقه‌ خاص و متنوع مشتریانمان باشیم.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                ما به کیفیت، صداقت در فروش و رضایت مشتری باور داریم و همیشه در مسیر رشد و نوآوری گام برمی‌داریم تا تجربه‌ای لذت‌بخش از خرید پارچه را برای شما رقم بزنیم.
              </p>
              <p className="text-gray-800 text-lg leading-relaxed font-semibold">
                ✨ شعار ما: کیفیت و حفظ ارزش جنس ✨
              </p>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/1040173/pexels-photo-1040173.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="فروشگاه پارچه"
                className="w-full h-96 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="py-16" style={{
        background: 'linear-gradient(135deg, rgba(180, 138, 61, 0.05) 0%, rgba(160, 118, 41, 0.08) 50%, rgba(140, 98, 21, 0.05) 100%)'
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">مأموریت ما</h3>
              <p className="text-gray-700 leading-relaxed">
                ارائه بهترین کیفیت پارچه با قیمت مناسب و خدمات عالی به مشتریان عزیز. ما معتقدیم که هر فردی حق دارد به بهترین کیفیت دسترسی داشته باشد.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">چشم‌انداز ما</h3>
              <p className="text-gray-700 leading-relaxed">
                تبدیل شدن به بزرگ‌ترین و معتبرترین فروشگاه پارچه در کشور و گسترش فعالیت‌های خود به سراسر ایران با حفظ کیفیت و استانداردهای بالا.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="py-16" style={{
        background: 'linear-gradient(135deg, rgba(180, 138, 61, 0.08) 0%, rgba(160, 118, 41, 0.05) 50%, rgba(140, 98, 21, 0.08) 100%)'
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              ارزش‌های ما
            </h2>
            <p className="text-lg text-gray-600">
              اصولی که در تمام فعالیت‌هایمان رعایت می‌کنیم
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">کیفیت</h3>
              <p className="text-gray-600">
                تضمین بالاترین کیفیت در تمامی محصولات
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-full mb-4">
                <Heart className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">صداقت</h3>
              <p className="text-gray-600">
                شفافیت کامل در تمامی معاملات و قیمت‌گذاری
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 text-purple-600 rounded-full mb-4">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">خدمات</h3>
              <p className="text-gray-600">
                ارائه بهترین خدمات به مشتریان عزیز
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
