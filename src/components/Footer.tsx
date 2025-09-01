import React from 'react';
import { Heart, Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-red-800 to-red-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Heart className="w-8 h-8 text-yellow-400 fill-current" />
              <h3 className="text-2xl font-bold">Aswini pooja stores</h3>
            </div>
            <p className="text-red-200 mb-4">
              Bringing divine blessings to your doorstep with authentic, blessed Pooja items.
            </p>
            <p className="text-red-300 text-sm">
              "Sarve Bhavantu Sukhinah, Sarve Santu Niramayah"
            </p>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4 text-yellow-400">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-yellow-400" />
                <span className="text-red-200">+91 82978 71040</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-yellow-400" />
                <span className="text-red-200">orders@divinepooja.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-yellow-400" />
                <span className="text-red-200">Visakhapatnam, Andhra pradesh</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4 text-yellow-400">Our Promise</h4>
            <ul className="space-y-2 text-red-200">
              <li>✨ Fresh & Pure Items</li>
              <li>🙏 Blessed with Devotion</li>
              <li>🚚 Timely Delivery</li>
              <li>💝 Complete Satisfaction</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-red-700 mt-8 pt-8 text-center">
          <p className="text-red-300">
            © 2025 Aswini pooja stores. Made with ❤️ for devotional hearts.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;