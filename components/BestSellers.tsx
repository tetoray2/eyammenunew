import React from 'react';
import { MenuItem, Language } from '../types';

interface BestSellersProps {
  items: MenuItem[];
  language: Language;
  onItemClick: (item: MenuItem) => void;
}

const BestSellers: React.FC<BestSellersProps> = ({ items, language, onItemClick }) => {
  if (items.length === 0) return null;

  // Duplicate items for a seamless loop
  const duplicatedItems = [...items, ...items];
  const animationClass = language === 'arabic' ? 'animate-infinite-scroll-rtl' : 'animate-infinite-scroll';

  return (
    <section className="mb-12">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-orange-400">
        {language === 'arabic' ? 'الأكثر مبيعًا' : 'Best Sellers'}
      </h2>
      <div
        className="relative w-full overflow-hidden group"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        }}
      >
        <div className={`flex ${animationClass} group-hover:pause`}>
          {duplicatedItems.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              onClick={() => onItemClick(item)}
              className="flex-shrink-0 w-40 mx-2 bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-transform duration-300"
            >
              <img 
                src={item.photoUrl} 
                alt={language === 'arabic' ? item.arabicName : item.turkishName} 
                className="w-full h-32 object-cover" 
                loading="lazy" 
                onContextMenu={(e) => e.preventDefault()}
              />
              <div className="p-3">
                <h3 className="font-semibold text-gray-800 truncate">
                  {language === 'arabic' ? item.arabicName : item.turkishName}
                </h3>
                <p className="text-orange-500 font-bold mt-1">{item.price}₺</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellers;