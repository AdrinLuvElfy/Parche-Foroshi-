
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {ShoppingCart} from 'lucide-react';
import { useStore } from '../store/useStore';
import GooeyNav from './GooeyNav';
import AnimatedList from './AnimatedList';

const Navbar: React.FC = () => {
  const { getCartItemsCount, setSelectedCategory } = useStore();
  const cartItemsCount = getCartItemsCount();
  const location = useLocation();
  const navigate = useNavigate();
  const [showShopSubmenu, setShowShopSubmenu] = useState(false);
  const submenuRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { label: 'صفحه اصلی', href: '/' },
    { label: 'فروشگاه', href: '/shop' },
    { label: 'درباره ما', href: '/about' },
    { label: 'تماس با ما', href: '/contact' },
  ];

  const shopSubmenuItems = [
    { id: '1', label: 'ژاکارد', onClick: () => handleCategoryClick('ژاکارد') },
    { id: '2', label: 'کرپ', onClick: () => handleCategoryClick('کرپ') },
    { id: '3', label: 'مرلین', onClick: () => handleCategoryClick('مرلین') },
    { id: '4', label: 'ساده جات', onClick: () => handleCategoryClick('ساده جات') },
    { id: '5', label: 'کت دامنی', onClick: () => handleCategoryClick('کت دامنی') },
    { id: '6', label: 'لمه', onClick: () => handleCategoryClick('لمه') },
    { id: '7', label: 'ته قواره', onClick: () => handleCategoryClick('ته قواره') },
  ];

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    navigate('/shop');
  };

  // Close submenu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (submenuRef.current && !submenuRef.current.contains(event.target as Node)) {
        setShowShopSubmenu(false);
      }
    };

    if (showShopSubmenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showShopSubmenu]);

  // Find active index based on current path
  const getActiveIndex = () => {
    const currentPath = location.pathname;
    const activeIndex = navItems.findIndex(item => item.href === currentPath);
    return activeIndex >= 0 ? activeIndex : 0;
  };

  return (
    <div className="sticky top-0 z-50">
      <div className="relative">
        {/* Desktop Navigation */}
        <div className="hidden lg:block">
          <GooeyNav
            items={navItems}
            particleCount={15}
            particleDistances={[90, 10]}
            particleR={100}
            initialActiveIndex={getActiveIndex()}
            animationTime={600}
            timeVariance={300}
            colors={[1, 2, 3, 1, 2, 3, 1, 4]}
            onShopHover={() => setShowShopSubmenu(true)}
          />
        </div>
        
        {/* Mobile Navigation */}
        <div className="lg:hidden">
          <div className="bg-white/95 backdrop-blur-sm border-b border-gray-200">
            {/* Mobile Logo - Top Left */}
            <div className="px-4 py-2 border-b border-gray-100">
              <Link to="/" className="flex items-center gap-2">
                <img 
                  src="/img/Logo.png" 
                  alt="پارچه دی تو دی - Day to Day | لوگو فروشگاه پارچه" 
                  className="h-8 w-auto"
                />
                <div>
                  <h1 className="text-sm font-bold text-gray-800 leading-tight">
                    فروشگاه پارچه دی تو دی
                  </h1>
                  <p className="text-xs text-gray-600">
                    Day to Day
                  </p>
                </div>
              </Link>
            </div>
            
            {/* Mobile Menu */}
            <nav className="px-4 py-2">
              <ul className="flex justify-between items-center space-x-2 space-x-reverse">
                {navItems.map((item, index) => (
                  <li key={index} className="flex-1">
                    <Link
                      to={item.href}
                      className={`block text-center py-2 px-1 rounded-lg transition-all duration-200 text-sm font-medium ${
                        getActiveIndex() === index
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                      onClick={() => {
                        if (item.label === 'فروشگاه') {
                          setShowShopSubmenu(!showShopSubmenu);
                        } else {
                          setShowShopSubmenu(false);
                        }
                      }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
        
        {/* Shop Submenu - Desktop */}
        {showShopSubmenu && (
          <div 
            className="hidden lg:block absolute top-full right-0 z-50"
            onMouseEnter={() => setShowShopSubmenu(true)}
            onMouseLeave={() => setShowShopSubmenu(false)}
          >
            <AnimatedList
              items={shopSubmenuItems}
              className="mt-2"
              animationDuration={300}
              staggerDelay={50}
            />
          </div>
        )}
        
        {/* Shop Submenu - Mobile */}
        {showShopSubmenu && (
          <div ref={submenuRef} className="lg:hidden bg-white border-b border-gray-200 shadow-lg">
            <div className="px-4 py-3">
              <div className="grid grid-cols-2 gap-2">
                {shopSubmenuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      item.onClick?.();
                      setShowShopSubmenu(false);
                    }}
                    className="text-right py-2 px-3 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Logo Right with Text - Hidden on mobile */}
      <div className="hidden lg:block absolute top-1/2 right-32 transform -translate-y-1/2 z-10">
        <Link to="/" className="flex items-center gap-3 hover:scale-105 transition-transform duration-200">
          <img 
            src="/img/Logo.png" 
            alt="پارچه دی تو دی - Day to Day | لوگو فروشگاه پارچه" 
            className="h-24 w-auto"
          />
          <div className="text-right">
            <h1 className="text-2xl font-bold text-gray-800 leading-tight">
              پارچه دی تو دی
            </h1>
            <p className="text-lg text-gray-600 font-medium">
              Day to Day
            </p>
          </div>
        </Link>
      </div>

      {/* Logo Left with Text - Hidden on mobile */}
      <div className="hidden lg:block absolute top-1/2 left-32 transform -translate-y-1/2 z-10">
        <Link to="/" className="flex items-center gap-3 hover:scale-105 transition-transform duration-200">
          <div className="text-left">
            <h1 className="text-2xl font-bold text-gray-800 leading-tight">
              پارچه دی تو دی
            </h1>
            <p className="text-lg text-gray-600 font-medium">
              Day to Day
            </p>
          </div>
          <img 
            src="/img/Logo.png" 
            alt="پارچه دی تو دی - Day to Day | لوگو فروشگاه پارچه" 
            className="h-24 w-auto"
          />
        </Link>
      </div>


      {/* Cart Button - Desktop */}
      <div className="hidden lg:block absolute top-4 left-4 z-10">
        <Link to="/cart" className="relative p-2 text-white hover:text-gray-200 transition-colors duration-200">
          <ShoppingCart className="h-6 w-6" />
          {cartItemsCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {cartItemsCount}
            </span>
          )}
        </Link>
      </div>

      {/* Cart Button - Mobile */}
      <div className="lg:hidden absolute top-2 right-2 z-10">
        <Link to="/cart" className="relative p-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-full transition-colors duration-200">
          <ShoppingCart className="h-5 w-5" />
          {cartItemsCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
              {cartItemsCount}
            </span>
          )}
        </Link>
      </div>

    </div>
  );
};

export default Navbar;
