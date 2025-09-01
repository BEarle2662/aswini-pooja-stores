import { Customer, CartItem } from '../types';

export const generateWhatsAppMessage = (customer: Customer, items: CartItem[], total: number): string => {
  const orderDetails = items.map(item => 
    `• ${item.name} (${item.quantity}) - ₹${item.price} x ${item.cartQuantity} = ₹${item.price * item.cartQuantity}`
  ).join('\n');

  const inspirationalQuotes = [
    "🕉️ May Lord Ganesha remove all obstacles from your path",
    "🙏 May Goddess Lakshmi bless your home with prosperity",
    "✨ May your prayers be answered with divine grace",
    "🌺 May peace and happiness fill your sacred space",
    "🕯️ May the divine light guide you always"
  ];

  const randomQuote = inspirationalQuotes[Math.floor(Math.random() * inspirationalQuotes.length)];

  return `🙏 *Namaste from Aswini pooja stores!*

Thank you for your order, ${customer.name}! 

📦 *Your Order Details:*
${orderDetails}

💰 *Total Amount: ₹${total}*

📍 *Delivery Address:*
${customer.address}

📅 *Delivery Date:* ${customer.deliveryDate}

📱 *Contact:* ${customer.phone}

${randomQuote}

We will prepare your order with love and devotion. Our team will contact you for confirmation and delivery updates.

*Aswini pooja stores Team*
🏪 Making your Pooja preparations simple, joyful & complete!`;
};

export const sendWhatsAppMessage = (message: string, phoneNumber: string) => {
  const encodedMessage = encodeURIComponent(message);
  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  window.open(whatsappURL, '_blank');
};