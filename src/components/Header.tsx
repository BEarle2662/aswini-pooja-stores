import React from 'react';
import { ShoppingCart, Phone, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface HeaderProps {
  onCartClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onCartClick }) => {
  const { itemCount } = useCart();

  return (
    <header className="bg-gradient-to-r from-orange-50 to-red-50 shadow-lg border-b-4 border-yellow-400">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Heart className="w-8 h-8 text-red-600 fill-current" />
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-red-800">Aswini pooja stores</h1>
              <p className="text-sm text-red-600 hidden md:block">Sacred Items for Sacred Moments</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2 text-red-700">
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">+91 82978 71040</span>
            </div>
            
            <button
              onClick={onCartClick}
              className="relative bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <div className="flex items-center space-x-2">
                <ShoppingCart className="w-5 h-5" />
                <span className="hidden md:inline font-medium">Cart</span>
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-yellow-400 text-red-800 text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;