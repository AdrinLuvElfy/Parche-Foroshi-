
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Instagram, 
  MessageCircle, 
  Globe,
  Headphones,
  Award,
  RotateCcw,
  Truck,
  ExternalLink
} from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 text-gray-800">
      {/* Service Highlights Section (trimmed) */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {/* Quality Guarantee */}
            <div className="flex items-center space-x-3 md:space-x-4 space-x-reverse">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Award className="h-5 w-5 md:h-6 md:w-6 text-green-600" />
                </div>
              </div>
              <div>
                <h3 className="text-xs md:text-sm font-semibold text-gray-900">ضمانت کیفیت کالا</h3>
                <p className="text-xs text-gray-600">بهترین کیفیت بدون محدودیت زمانی</p>
              </div>
            </div>

            {/* Money-Back Guarantee */}
            <div className="flex items-center space-x-3 md:space-x-4 space-x-reverse">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <RotateCcw className="h-5 w-5 md:h-6 md:w-6 text-yellow-600" />
                </div>
              </div>
              <div>
                <h3 className="text-xs md:text-sm font-semibold text-gray-900">ضمانت بازگشت وجه</h3>
                <p className="text-xs text-gray-600">تا ۷ روز برای تمامی خریدها</p>
              </div>
            </div>
            {/* Removed Free Shipping */}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {/* Social Networks (trimmed) */}
          <div>
            <div className="flex items-center mb-3 md:mb-4">
              <Globe className="h-4 w-4 md:h-5 md:w-5 ml-2 text-blue-600" />
              <h3 className="text-base md:text-lg font-semibold text-gray-900">شبکه های اجتماعی</h3>
            </div>
            <div className="space-y-2 md:space-y-3">
              <a href="#" className="flex items-center space-x-2 md:space-x-3 space-x-reverse hover:text-blue-600 transition-colors duration-200">
                <div className="w-6 h-6 md:w-8 md:h-8 bg-blue-500 rounded flex items-center justify-center">
                  <MessageCircle className="h-3 w-3 md:h-4 md:w-4 text-white" />
                </div>
                <span className="text-xs md:text-sm">تلگرام</span>
              </a>
              <a href="#" className="flex items-center space-x-2 md:space-x-3 space-x-reverse hover:text-blue-600 transition-colors duration-200">
                <div className="w-6 h-6 md:w-8 md:h-8 bg-pink-500 rounded flex items-center justify-center">
                  <Instagram className="h-3 w-3 md:h-4 md:w-4 text-white" />
                </div>
                <span className="text-xs md:text-sm">اینستاگرام</span>
              </a>
              <a href="#" className="flex items-center space-x-2 md:space-x-3 space-x-reverse hover:text-blue-600 transition-colors duration-200">
                <div className="w-6 h-6 md:w-8 md:h-8 bg-green-500 rounded flex items-center justify-center">
                  <Phone className="h-3 w-3 md:h-4 md:w-4 text-white" />
                </div>
                <span className="text-xs md:text-sm">واتس اپ</span>
              </a>
            </div>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">دسته‌بندی محصولات</h3>
            <ul className="space-y-1 md:space-y-2">
              <li className="flex items-center">
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-blue-500 rounded-full ml-2 md:ml-3"></div>
                <a href="#" className="text-xs md:text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200">
                  خرید عمده پارچه
                </a>
              </li>
              <li className="flex items-center">
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-blue-500 rounded-full ml-2 md:ml-3"></div>
                <a href="#" className="text-xs md:text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200">
                  انواع پارچه کرپ
                </a>
              </li>
              <li className="flex items-center">
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-blue-500 rounded-full ml-2 md:ml-3"></div>
                <a href="#" className="text-xs md:text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200">
                  خرید پارچه ژاکارد
                </a>
              </li>
              <li className="flex items-center">
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-blue-500 rounded-full ml-2 md:ml-3"></div>
                <a href="#" className="text-xs md:text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200">
                  پارچه کتان نخ
                </a>
              </li>
              <li className="flex items-center">
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-blue-500 rounded-full ml-2 md:ml-3"></div>
                <a href="#" className="text-xs md:text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200">
                  گیپور لباس مجلسی
                </a>
              </li>
            </ul>
          </div>

          {/* Useful Links removed */}

          {/* Customer Service & Contact */}
          <div>
            <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">پاسخگویی و مشاوره در خرید</h3>
            <div className="space-y-2 md:space-y-3">
              <div className="flex items-start">
                <Phone className="h-4 w-4 md:h-5 md:w-5 ml-2 md:ml-3 mt-0.5 md:mt-1 text-blue-600 flex-shrink-0" />
                <div>
                  <p className="text-xs md:text-sm text-gray-600">پشتیبانی سایت</p>
                  <p className="text-xs md:text-sm font-medium text-gray-900">۰۹۱۰۱۸۱۸۶۱۸</p>
                </div>
              </div>
              <div className="flex items-start">
                <MapPin className="h-4 w-4 md:h-5 md:w-5 ml-2 md:ml-3 mt-0.5 md:mt-1 text-blue-600 flex-shrink-0" />
                <div>
                  <p className="text-xs md:text-sm text-gray-600">شعبه مرکزی تهران</p>
                  <p className="text-xs md:text-sm text-gray-900">عبدل آباد، خیابان احسانی بین کوچه ۷ و ۹</p>
                  <p className="text-xs md:text-sm text-gray-900">بازار بزرگ حموم چال، سرای آزادی پلاک ۵۵</p>
                  <p className="text-xs md:text-sm text-gray-900">مولوی، پاساژ فردوس زیر زمین، رو به روی پله</p>
                  <p className="text-xs md:text-sm text-gray-900">۸۸۸۸۰۴۰۲-۰۲۱</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section with Logos */}
        <div className="border-t border-gray-200 mt-6 md:mt-8 pt-6 md:pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4 space-x-reverse">
            </div>
            <div className="text-center md:text-right">
              <p className="text-xs md:text-sm text-gray-500">
                © 1404 فروشگاه پارچه دی تو دی. تمامی حقوق محفوظ است.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

    