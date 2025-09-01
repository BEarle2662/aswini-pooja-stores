import React from 'react';
import { Plus, Minus, Star } from 'lucide-react';
import { ADD_ON_ITEMS } from '../data/products';
import { useCart } from '../context/CartContext';

const AddOns: React.FC = () => {
  const { state, dispatch } = useCart();

  const getItemQuantity = (itemId: string) => {
    const item = state.items.find(item => item.id === itemId);
    return item?.cartQuantity || 0;
  };

  const handleAddItem = (item: typeof ADD_ON_ITEMS[0]) => {
    dispatch({ type: 'ADD_ITEM', item });
  };

  const handleRemoveItem = (itemId: string) => {
    const currentQuantity = getItemQuantity(itemId);
    if (currentQuantity === 1) {
      dispatch({ type: 'REMOVE_ITEM', itemId });
    } else {
      dispatch({ type: 'UPDATE_QUANTITY', itemId, quantity: currentQuantity - 1 });
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-orange-50 to-yellow-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Star className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-red-800 mb-4">
            Optional Add-Ons
          </h2>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Enhance your spiritual experience with these special items
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {ADD_ON_ITEMS.map((item) => {
            const quantity = getItemQuantity(item.id);
            return (
              <div key={item.id} className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300">
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-yellow-400 text-red-800 px-3 py-1 rounded-full font-bold text-sm">
                    ₹{item.price}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-red-800 mb-2">{item.name}</h3>
                  <p className="text-gray-600 mb-4">{item.quantity}</p>

                  {quantity === 0 ? (
                    <button
                      onClick={() => handleAddItem(item)}
                      className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
                    >
                      Add to Cart
                    </button>
                  ) : (
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-700 p-2 rounded-full transition-colors duration-200"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-xl font-bold text-red-800 px-4">{quantity}</span>
                      <button
                        onClick={() => handleAddItem(item)}
                        className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-full transition-colors duration-200"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AddOns;