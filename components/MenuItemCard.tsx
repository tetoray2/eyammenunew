import React from 'react';
import { MenuItem, Language } from '../types';

interface MenuItemCardProps {
  item: MenuItem;
  language: Language;
  onCardClick: (item: MenuItem) => void;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, language, onCardClick }) => {
  return (
    <div
      onClick={() => onCardClick(item)}
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer group transform hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative">
        <img
          src={item.photoUrl}
          alt={language === 'arabic' ? item.arabicName : item.turkishName}
          className="w-full h-32 object-cover"
          loading="lazy"
          onContextMenu={(e) => e.preventDefault()}
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <i className="fa fa-plus-circle text-white text-3xl"></i>
        </div>
      </div>
      <div className="p-3 text-center">
        <h3 className="font-semibold text-gray-700 h-12 flex items-center justify-center">
          {language === 'arabic' ? item.arabicName : item.turkishName}
        </h3>
        <p className="text-lg font-bold text-orange-600 mt-2">{item.price}₺</p>
      </div>
    </div>
  );
};

export default MenuItemCard;