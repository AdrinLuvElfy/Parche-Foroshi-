
import React from 'react';
import { Link } from 'react-router-dom';
import {Minus, Plus, Trash2, ShoppingBag} from 'lucide-react';
import { useStore } from '../store/useStore';

const Cart: React.FC = () => {
  const { cart, updateQuantity, removeFromCart, clearCart, getCartTotal } = useStore();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <ShoppingBag className="h-24 w-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              سبد خرید شما خالی است
            </h2>
            <p className="text-gray-600 mb-8">
              هنوز محصولی به سبد خرید اضافه نکرده‌اید
            </p>
            <Link to="/shop" className="btn-primary">
              شروع خرید
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">سبد خرید</h1>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Cart Items */}
          <div className="p-6">
            {cart.map((item) => (
              <div key={item.product.id} className="flex items-center py-6 border-b border-gray-200 last:border-b-0">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                
                <div className="flex-1 mr-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {item.product.name}
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">
                    {item.product.category}
                  </p>
                  <p className="text-blue-600 font-semibold mt-2">
                    {formatPrice(item.product.price)} تومان
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center space-x-2 space-x-reverse">
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                    className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  
                  <span className="w-12 text-center font-semibold">
                    {item.quantity}
                  </span>
                  
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="p-2 mr-4 text-red-500 hover:text-red-700 transition-colors duration-200"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="bg-gray-50 p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-semibold text-gray-900">مجموع:</span>
              <span className="text-2xl font-bold text-blue-600">
                {formatPrice(getCartTotal())} تومان
              </span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={clearCart}
                className="btn-secondary flex-1"
              >
                پاک کردن سبد خرید
              </button>
              <button className="btn-primary flex-1">
                ادامه فرآیند خرید
              </button>
            </div>
          </div>
        </div>

        {/* Continue Shopping */}
        <div className="mt-8 text-center">
          <Link
            to="/shop"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200"
          >
            ← ادامه خرید
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
