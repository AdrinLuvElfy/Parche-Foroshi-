
import React from 'react';
import { Link } from 'react-router-dom';
import {ArrowLeft} from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-80 sm:h-96 md:h-[500px] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/img/home.jpg"
          alt="پارچه‌های زیبا"
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="text-black max-w-2xl" style={{textShadow: '2px 2px 4px rgba(255,255,255,0.8)'}}>
          <h1 
            className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 md:mb-6 leading-tight"
            data-aos="fade-up"
            data-aos-duration="1200"
            data-aos-delay="200"
            style={{color: 'black'}}
          >
            <span className="shiny-text">
              فروشگاه دی تو دی
            </span>
          </h1>
          <p 
            className="text-lg sm:text-xl md:text-2xl mb-6 md:mb-8 leading-relaxed opacity-90"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="400"
            style={{color: 'black'}}
          >
            مجموعه‌ای بی‌نظیر از بهترین پارچه‌های دنیا را در فروشگاه ما کشف کنید
          </p>
          <div 
            className="flex flex-col sm:flex-row gap-3 md:gap-4"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="600"
          >
            <Link
              to="/shop"
              className="inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 text-sm md:text-base"
            >
              مشاهده محصولات
              <ArrowLeft className="mr-2 h-4 w-4 md:h-5 md:w-5" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded-lg transition-all duration-200 text-sm md:text-base"
            >
              درباره ما
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
