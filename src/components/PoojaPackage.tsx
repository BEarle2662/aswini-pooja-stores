import React from 'react';
import { Check, Package } from 'lucide-react';
import { COMPLETE_POOJA_KIT, COMPLETE_KIT_TOTAL } from '../data/products';
import { useCart } from '../context/CartContext';

const PoojaPackage: React.FC = () => {
  const { state, dispatch } = useCart();

  const handleSelectPackage = () => {
    if (state.hasCompleteKit) {
      dispatch({ type: 'REMOVE_COMPLETE_KIT' });
    } else {
      dispatch({ type: 'ADD_COMPLETE_KIT', items: COMPLETE_POOJA_KIT });
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-white to-orange-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Package className="w-12 h-12 text-red-600 mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-red-800 mb-4">
            Complete Pooja Kit
          </h2>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Everything you need for a perfect Pooja ceremony, carefully selected and packaged with devotion
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-yellow-200">
            <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-6 text-center">
              <h3 className="text-2xl font-bold mb-2">Sacred Essentials Package</h3>
              <p className="text-red-100">All items needed for traditional Hindu rituals</p>
            </div>

            <div className="p-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {COMPLETE_POOJA_KIT.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4 p-4 bg-orange-50 rounded-xl">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-red-800">{item.name}</h4>
                      <p className="text-sm text-gray-600">{item.quantity}</p>
                      <p className="text-red-600 font-bold">₹{item.price}</p>
                    </div>
                    <Check className="w-5 h-5 text-green-600" />
                  </div>
                ))}
              </div>

              <div className="border-t-2 border-yellow-200 pt-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h4 className="text-xl font-bold text-red-800">Complete Package Total</h4>
                    <p className="text-gray-600">Save ₹50 when you buy the complete kit</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg text-gray-500 line-through">₹{COMPLETE_KIT_TOTAL}</p>
                    <p className="text-3xl font-bold text-red-600">₹{COMPLETE_KIT_TOTAL - 50}</p>
                  </div>
                </div>

                <button
                  onClick={handleSelectPackage}
                  className={`w-full py-4 rounded-xl text-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                    state.hasCompleteKit
                      ? 'bg-green-600 hover:bg-green-700 text-white'
                      : 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white'
                  } shadow-lg`}
                >
                  {state.hasCompleteKit ? '✓ Package Selected' : 'Select Complete Package'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PoojaPackage;