import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import PoojaPackage from './components/PoojaPackage';
import AddOns from './components/AddOns';
import Cart from './components/Cart';
import DeliveryForm from './components/DeliveryForm';
import OrderSuccess from './components/OrderSuccess';
import Footer from './components/Footer';
import { Customer } from './types';
import { generateWhatsAppMessage, sendWhatsAppMessage } from './utils/whatsapp';
import { useCart } from './context/CartContext';

const AppContent: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isDeliveryFormOpen, setIsDeliveryFormOpen] = useState(false);
  const [isOrderSuccessOpen, setIsOrderSuccessOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  
  const { state, total, dispatch } = useCart();

  const handleCTAClick = () => {
    document.getElementById('pooja-package')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCheckout = () => {
    if (state.items.length === 0) return;
    setIsCartOpen(false);
    setIsDeliveryFormOpen(true);
  };

  const handleDeliverySubmit = (customer: Customer) => {
    const message = generateWhatsAppMessage(customer, state.items, total);
    
    // In a real app, you would send this to your WhatsApp Business API
    // For demo purposes, we'll open WhatsApp Web
    sendWhatsAppMessage(message, '+919876543210'); // Replace with your business number
    
    setCustomerName(customer.name);
    setIsDeliveryFormOpen(false);
    setIsOrderSuccessOpen(true);
  };

  const handleOrderComplete = () => {
    setIsOrderSuccessOpen(false);
    dispatch({ type: 'CLEAR_CART' });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onCartClick={() => setIsCartOpen(true)} />
      
      <main>
        <Hero onCTAClick={handleCTAClick} />
        
        <div id="pooja-package">
          <PoojaPackage />
        </div>
        
        <AddOns />
      </main>

      <Footer />

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleCheckout}
      />

      <DeliveryForm
        isOpen={isDeliveryFormOpen}
        onClose={() => setIsDeliveryFormOpen(false)}
        onSubmit={handleDeliverySubmit}
      />

      <OrderSuccess
        isOpen={isOrderSuccessOpen}
        onClose={handleOrderComplete}
        customerName={customerName}
      />
    </div>
  );
};

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;