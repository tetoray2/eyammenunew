import React from 'react';
import { Language } from '../types';

interface NavBarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const NavBar: React.FC<NavBarProps> = ({ language, onLanguageChange }) => {
  const commonButtonClasses = 'px-4 py-2 rounded-full font-semibold transition-colors duration-300 text-sm';
  const activeButtonClasses = 'bg-orange-500 text-white shadow';
  const inactiveButtonClasses = 'bg-white/20 text-white hover:bg-white/40';

  return (
    <nav id="main-navbar" className="sticky top-0 z-40 bg-gradient-to-r from-orange-400 to-yellow-400 text-white shadow-md p-3 h-16 flex items-center justify-between">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <img src="https://firebasestorage.googleapis.com/v0/b/eyam-shamieh.appspot.com/o/photos%2Flogo.png?alt=media&token=6a127608-22f2-494b-972c-55c3272e61a6" alt="Logo" className="h-10 w-10 rounded-full" />
          <h1 className="text-xl font-bold ml-3 hidden sm:block">Ayam Shamieh</h1>
        </div>
        <div className="flex items-center space-x-2 bg-black/20 p-1 rounded-full">
          <button
            onClick={() => onLanguageChange('turkish')}
            className={`${commonButtonClasses} ${language === 'turkish' ? activeButtonClasses : inactiveButtonClasses}`}
          >
            Türkçe
          </button>
          <button
            onClick={() => onLanguageChange('arabic')}
            className={`${commonButtonClasses} ${language === 'arabic' ? activeButtonClasses : inactiveButtonClasses}`}
          >
            العربية
          </button>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;