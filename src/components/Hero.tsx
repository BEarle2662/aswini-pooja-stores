import React from 'react';
import { Sparkles } from 'lucide-react';

interface HeroProps {
  onCTAClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCTAClick }) => {
  return (
    <section className="relative bg-gradient-to-br from-orange-100 via-red-50 to-yellow-50 py-16 md:py-24 overflow-hidden">
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-red-600 rounded-full transform rotate-45"></div>
        <div className="absolute top-20 right-20 w-24 h-24 bg-yellow-500 rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-20 h-20 bg-orange-500 rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-28 h-28 bg-red-500 rounded-full transform -rotate-45"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start mb-4">
              <Sparkles className="w-6 h-6 text-yellow-600 mr-2" />
              <span className="text-yellow-700 font-medium text-sm uppercase tracking-wide">
                Divine Collection
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-red-800 mb-6 leading-tight">
              Making Your <span className="text-yellow-600">Pooja</span> Preparations
            </h1>
            <p className="text-xl md:text-2xl text-red-700 mb-8 font-medium">
              Simple, Joyful & Complete
            </p>
            
            <p className="text-gray-700 text-lg mb-8 max-w-xl">
              Experience the divine with our carefully curated Pooja packages. Every item is blessed and selected with devotion for your sacred rituals.
            </p>
            
            <button
              onClick={onCTAClick}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Choose Your Pooja Package
            </button>
          </div>
          
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-2xl p-8 transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <img
                src="https://images.pexels.com/photos/6231913/pexels-photo-6231913.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Traditional Pooja Setup"
                className="w-full h-64 md:h-80 object-cover rounded-2xl"
              />
              <div className="absolute -top-4 -right-4 bg-yellow-400 text-red-800 px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                ✨ Blessed Items
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;