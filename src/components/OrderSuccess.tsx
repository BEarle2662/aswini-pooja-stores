import React from 'react';
import { CheckCircle, MessageCircle, Sparkles } from 'lucide-react';

interface OrderSuccessProps {
  isOpen: boolean;
  onClose: () => void;
  customerName: string;
}

const OrderSuccess: React.FC<OrderSuccessProps> = ({ isOpen, onClose, customerName }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 text-center">
        <div className="mb-6">
          <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-4" />
          <Sparkles className="w-8 h-8 text-yellow-500 mx-auto animate-pulse" />
        </div>

        <h2 className="text-2xl font-bold text-red-800 mb-4">
          Order Placed Successfully! 🙏
        </h2>

        <p className="text-gray-700 mb-6">
          Thank you, <span className="font-bold text-red-600">{customerName}</span>! 
          Your divine order has been received with blessings.
        </p>

        <div className="bg-orange-50 p-4 rounded-xl border-2 border-yellow-200 mb-6">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <MessageCircle className="w-5 h-5 text-green-600" />
            <span className="font-semibold text-red-800">WhatsApp Confirmation Sent!</span>
          </div>
          <p className="text-sm text-gray-600">
            Check your WhatsApp for order details and inspirational quote
          </p>
        </div>

        <div className="text-sm text-gray-600 mb-6">
          <p>Our team will contact you within 2 hours for confirmation.</p>
          <p className="mt-2">🚚 Expected delivery on your selected date</p>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default OrderSuccess;