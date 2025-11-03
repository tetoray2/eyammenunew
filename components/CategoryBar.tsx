import React from 'react';
import { Category, Language } from '../types';

interface CategoryBarProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
  language: Language;
}

const CategoryBar: React.FC<CategoryBarProps> = ({ categories, selectedCategory, onSelectCategory, language }) => {
  return (
    <div id="category-bar" className="sticky top-16 z-30 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="flex overflow-x-auto space-x-4 p-3 scrollbar-hide container mx-auto">
        <button
          onClick={() => onSelectCategory('all')}
          className={`px-5 py-2 text-sm font-semibold rounded-full shrink-0 transition-colors duration-200 ${
            selectedCategory === 'all'
              ? 'bg-orange-500 text-white shadow'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {language === 'arabic' ? 'الكل' : 'All'}
        </button>
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`px-5 py-2 text-sm font-semibold rounded-full shrink-0 transition-colors duration-200 ${
              selectedCategory === cat.id
                ? 'bg-orange-500 text-white shadow'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {language === 'arabic' ? cat.arabicName : cat.turkishName}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryBar;