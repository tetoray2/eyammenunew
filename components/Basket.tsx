import React from 'react';
import { BasketItem, Language } from '../types';

interface BasketProps {
  basket: BasketItem[];
  language: Language;
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
}

const Basket: React.FC<BasketProps> = ({ basket, language, isOpen, setOpen, onUpdateQuantity }) => {
  const totalItems = basket.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = basket.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  const WHATSAPP_NUMBER = ''; // Add your WhatsApp number here if available e.g. 905xxxxxxxxx

  const handleSendWhatsApp = () => {
    if (basket.length === 0) return;

    const orderItems = basket.map(item =>
        `${item.quantity} x ${language === 'arabic' ? item.arabicName : item.turkishName} - ${item.price * item.quantity}₺`
    ).join('\n');
    
    const totalText = language === 'arabic' ? 'المجموع' : 'Total';
    const message = `🛍️ Order:\n\n${orderItems}\n\n*${totalText}: ${totalPrice}₺*`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      {/* Floating Basket Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-orange-500 to-yellow-500 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform duration-200"
      >
        <i className="fa fa-shopping-basket text-2xl"></i>
        {totalItems > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
            {totalItems}
          </span>
        )}
      </button>

      {/* Basket Modal Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setOpen(false)}
      ></div>

      {/* Basket Modal Content */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } flex flex-col`}
        dir="ltr" // Force LTR for modal layout consistency
      >
        <header className="p-4 flex items-center justify-between border-b">
          <h2 className="text-xl font-bold text-gray-800">{language === 'arabic' ? 'سلّتك' : 'Your Basket'}</h2>
          <button onClick={() => setOpen(false)} className="text-2xl text-gray-500 hover:text-gray-800">&times;</button>
        </header>
        
        {basket.length === 0 ? (
            <div className="flex-grow flex flex-col items-center justify-center text-center p-4">
                <i className="fa fa-shopping-cart text-6xl text-gray-300 mb-4"></i>
                <p className="text-gray-500">{language === 'arabic' ? 'سلّتك فارغة حالياً' : 'Your basket is empty'}</p>
            </div>
        ) : (
            <div className="flex-grow overflow-y-auto p-4 space-y-4">
                {basket.map(item => (
                    <div key={item.id} className="flex items-center gap-4">
                        <img 
                          src={item.photoUrl} 
                          alt={item.turkishName} 
                          className="w-16 h-16 rounded-md object-cover"
                          onContextMenu={(e) => e.preventDefault()}
                        />
                        <div className="flex-grow">
                            <h3 className="font-semibold text-sm">{language === 'arabic' ? item.arabicName : item.turkishName}</h3>
                            <p className="text-gray-500 text-sm">{item.price}₺</p>
                        </div>
                        <div className="flex items-center gap-2 border rounded-md p-1">
                            <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 text-gray-600">-</button>
                            <span className="font-bold text-sm w-6 text-center">{item.quantity}</span>
                             <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 text-gray-600">+</button>
                        </div>
                    </div>
                ))}
            </div>
        )}

        <footer className="p-4 border-t bg-gray-50">
            <div className="flex justify-between items-center mb-4">
                <span className="font-semibold">{language === 'arabic' ? 'المجموع' : 'Total'}</span>
                <span className="font-bold text-xl">{totalPrice}₺</span>
            </div>
            <button 
                onClick={handleSendWhatsApp}
                disabled={basket.length === 0}
                className="w-full bg-green-500 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
                <i className="fab fa-whatsapp text-xl"></i> {language === 'arabic' ? 'أرسل الطلب عبر واتساب' : 'Send Order via WhatsApp'}
            </button>
        </footer>
      </div>
    </>
  );
};

export default Basket;