
import React from 'react';
import {Phone, MapPin, Clock} from 'lucide-react';
// import toast from 'react-hot-toast';

const Contact: React.FC = () => {
  // فرم حذف شد

  // فرم حذف شد

  // فرم حذف شد

  const contactInfo = [
    {
      icon: <Phone className="h-6 w-6" />,
      title: 'تلفن تماس',
      details: ['۰۹۱۲۷۱۴۹۵۳۲'],
      link: 'tel:09127149532'
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: 'آدرس',
      details: [
        'عبدل آباد، خیابان احسانی بین کوچه ۷ و ۹',
        'بازار بزرگ حموم چال، سرای آزادی پلاک ۵۵',
        'مولوی، پاساژ فردوس زیر زمین، رو به روی پله'
      ]
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: 'ساعات کاری',
      details: ['شنبه تا چهارشنبه: ۹ تا ۱۸', 'پنج‌شنبه و جمعه: ۹ تا ۱۵']
    },
    {
      icon: <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2c-5.4 0-9.8 4.4-9.8 9.8 0 4.1 2.5 7.6 6 9.1-.1-.8-.2-2.1 0-3 0 0 .6 1.2.9 1.9.8 1.5 2.8 2.2 4.5 1.3 1.8-.9 2.3-3.1 1.5-4.7-.6-1.2-2-2.2-3.8-1.8 0 0 1.1-.7 1.3-2.2.2-1.5-.6-2.6-1.8-3.1-1.4-.6-3.2-.1-3.9 1.4-.6 1.4.2 3 .2 3s-1-.1-1.9-.9c-.9-.8-1.6-2.1-1.6-3.9 0-3.8 3.1-6.9 6.9-6.9 3.8 0 6.9 3.1 6.9 6.9 0 3.8-2.7 6.4-6.2 6.4-1.2 0-2.4-.6-2.8-1.3 0 0-.6 2.4-.7 2.9-.2.8-.7 1.8-1 2.4 1 .3 2 .4 3 .4 5.4 0 9.8-4.4 9.8-9.8C21.8 6.6 17.4 2.2 12 2.2z"/></svg>,
      title: 'اینستاگرام',
      details: ['@daytoday_lohrasbi'],
      link: 'https://instagram.com/daytoday_lohrasbi'
    },
    {
      icon: <svg className="h-6 w-6" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M19.11 17.06c-.26-.13-1.54-.76-1.78-.85-.24-.09-.42-.13-.6.13-.18.26-.69.85-.84 1.03-.15.18-.31.2-.57.07-.26-.13-1.08-.4-2.06-1.27-.76-.68-1.27-1.52-1.42-1.78-.15-.26-.02-.4.11-.53.11-.11.26-.29.4-.44.13-.15.18-.26.26-.44.09-.18.04-.33-.02-.46-.06-.13-.6-1.44-.82-1.97-.22-.52-.44-.45-.6-.45-.15 0-.33-.02-.51-.02-.18 0-.46.07-.69.33-.24.26-.91.89-.91 2.16 0 1.27.93 2.5 1.06 2.68.13.18 1.83 2.8 4.44 3.93.62.27 1.11.43 1.49.55.63.2 1.21.17 1.67.1.51-.08 1.54-.63 1.76-1.25.22-.62.22-1.16.15-1.27-.06-.11-.24-.18-.49-.31z"/><path d="M16 3C8.83 3 3 8.83 3 16c0 2.3.74 4.44 2 6.19L3 29l6.96-1.95C11.65 27.4 13.76 28 16 28c7.17 0 13-5.83 13-12S23.17 3 16 3zm0 22.5c-2.18 0-4.2-.7-5.84-1.9l-.42-.3-4.12 1.15 1.11-4.01-.26-.44C5.61 18.27 5.25 17.17 5.25 16c0-5.92 4.83-10.75 10.75-10.75S26.75 10.08 26.75 16 21.92 25.5 16 25.5z"/></svg>,
      title: 'واتساپ',
      details: ['۰۹۱۲۷۱۴۹۵۳۲'],
      link: 'https://wa.me/989127149532'
    }
  ];

  return (
    <div className="min-h-screen" style={{
      background: 'linear-gradient(135deg, rgba(180, 138, 61, 0.05) 0%, rgba(160, 118, 41, 0.08) 50%, rgba(140, 98, 21, 0.05) 100%)'
    }}>
      {/* Hero Section */}
      <div className="relative h-64 md:h-80 bg-gradient-to-r from-blue-600 to-purple-700">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1040173/pexels-photo-1040173.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="تماس با ما"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">تماس با ما</h1>
            <p className="text-xl opacity-90">ما همیشه آماده پاسخگویی به شما هستیم</p>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  اطلاعات تماس
                </h2>
                
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start">
                      {info.link ? (
                        <a href={info.link} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-200 transition-colors">
                          {info.icon}
                        </a>
                      ) : (
                        <div className="flex-shrink-0 w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                          {info.icon}
                        </div>
                      )}
                      <div className="mr-4">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          {info.title}
                        </h3>
                        {info.details.map((detail, idx) => (
                          info.link ? (
                            <a key={idx} href={info.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 block">
                              {detail}
                            </a>
                          ) : (
                            <p key={idx} className="text-gray-600">
                              {detail}
                            </p>
                          )
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

        {/* Map */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-900">
              موقعیت ما روی نقشه
            </h3>
            {/* Navigation Button - Next to Title */}
            <button
              onClick={() => {
                const location = "J9P8+Q57";
                const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;
                window.open(googleMapsUrl, '_blank');
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center gap-2 text-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              مسیریابی
            </button>
          </div>
          <div className="w-full h-80 md:h-96 rounded-lg overflow-hidden">
            <img
              src="/img/daytodaymap.png"
              alt="نقشه موقعیت فروشگاه پارچه دی تو دی"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
