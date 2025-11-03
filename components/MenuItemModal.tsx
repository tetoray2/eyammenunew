import React from 'react';
import { MenuItem, Language } from '../types';

interface MenuItemModalProps {
  item: MenuItem;
  language: Language;
  onClose: () => void;
  onAddToBasket: (item: MenuItem) => void;
}

const MenuItemModal: React.FC<MenuItemModalProps> = ({ item, language, onClose, onAddToBasket }) => {
  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-opacity duration-300"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-auto overflow-hidden transform transition-transform duration-300 scale-95 animate-zoom-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img 
            src={item.photoUrl} 
            alt={language === 'arabic' ? item.arabicName : item.turkishName} 
            className="w-full h-56 object-cover" 
            onContextMenu={(e) => e.preventDefault()}
          />
          <button onClick={onClose} className="absolute top-3 right-3 bg-white/70 rounded-full h-8 w-8 flex items-center justify-center text-gray-800 hover:bg-white transition">
            <i className="fa fa-times"></i>
          </button>
        </div>
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            {language === 'arabic' ? item.arabicName : item.turkishName}
          </h2>
          <p className="text-gray-600 mb-4">
            {language === 'arabic' ? item.arabicDescription : item.turkishDescription}
          </p>
          <div className="flex items-center justify-between">
            <p className="text-2xl font-bold text-orange-500">{item.price}₺</p>
            <button
              onClick={() => onAddToBasket(item)}
              className="bg-green-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-600 transition-colors duration-200 flex items-center gap-2"
            >
              <i className="fa fa-shopping-basket"></i>
              {language === 'arabic' ? 'أضف للسلة' : 'Add to Basket'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuItemModal;