import React, { useState } from 'react';
import { User, Phone, MapPin, Calendar, X } from 'lucide-react';
import { Customer } from '../types';
import { useCart } from '../context/CartContext';

interface DeliveryFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (customer: Customer) => void;
}

const DeliveryForm: React.FC<DeliveryFormProps> = ({ isOpen, onClose, onSubmit }) => {
  const { total } = useCart();
  const [customer, setCustomer] = useState<Customer>({
    name: '',
    phone: '',
    address: '',
    deliveryDate: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(customer);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setCustomer(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md max-h-full overflow-y-auto">
        <div className="sticky top-0 bg-red-600 text-white p-4 flex items-center justify-between rounded-t-3xl">
          <h2 className="text-xl font-bold">Delivery Details</h2>
          <button
            onClick={onClose}
            className="hover:bg-red-700 p-2 rounded-full transition-colors duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="flex items-center space-x-2 text-red-800 font-semibold mb-2">
              <User className="w-5 h-5" />
              <span>Full Name</span>
            </label>
            <input
              type="text"
              name="name"
              value={customer.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-yellow-200 rounded-xl focus:border-red-500 focus:outline-none transition-colors duration-200"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label className="flex items-center space-x-2 text-red-800 font-semibold mb-2">
              <Phone className="w-5 h-5" />
              <span>Phone Number</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={customer.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-yellow-200 rounded-xl focus:border-red-500 focus:outline-none transition-colors duration-200"
              placeholder="+91 98765 43210"
            />
          </div>

          <div>
            <label className="flex items-center space-x-2 text-red-800 font-semibold mb-2">
              <MapPin className="w-5 h-5" />
              <span>Delivery Address</span>
            </label>
            <textarea
              name="address"
              value={customer.address}
              onChange={handleChange}
              required
              rows={3}
              className="w-full px-4 py-3 border-2 border-yellow-200 rounded-xl focus:border-red-500 focus:outline-none transition-colors duration-200"
              placeholder="Enter complete address with landmarks"
            />
          </div>

          <div>
            <label className="flex items-center space-x-2 text-red-800 font-semibold mb-2">
              <Calendar className="w-5 h-5" />
              <span>Preferred Delivery Date</span>
            </label>
            <input
              type="date"
              name="deliveryDate"
              value={customer.deliveryDate}
              onChange={handleChange}
              required
              min={getTomorrowDate()}
              className="w-full px-4 py-3 border-2 border-yellow-200 rounded-xl focus:border-red-500 focus:outline-none transition-colors duration-200"
            />
          </div>

          <div className="bg-orange-50 p-4 rounded-xl border-2 border-yellow-200">
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-red-800">Order Total</span>
              <span className="text-2xl font-bold text-red-600">₹{total}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={!customer.name || !customer.phone || !customer.address || !customer.deliveryDate}
            className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 disabled:from-gray-400 disabled:to-gray-500 text-white py-4 rounded-xl font-semibold text-lg shadow-lg transform hover:scale-105 transition-all duration-300 disabled:transform-none disabled:cursor-not-allowed"
          >
            Place Order via WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
};

export default DeliveryForm;