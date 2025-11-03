import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Language, MenuItem, Category, BasketItem } from '../types';
import { useMenuData } from '../hooks/useMenuData';
import NavBar from '../components/NavBar';
import CategoryBar from '../components/CategoryBar';
import BestSellers from '../components/BestSellers';
import MenuItemCard from '../components/MenuItemCard';
import MenuItemModal from '../components/MenuItemModal';
import Basket from '../components/Basket';
import Spinner from '../components/Spinner';

const MenuPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [language, setLanguage] = useState<Language>('turkish');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [basket, setBasket] = useState<BasketItem[]>([]);
  const [isBasketOpen, setBasketOpen] = useState(false);

  const { categories, bestSellers, loading, error } = useMenuData();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const lang = params.get('lang') as Language;
    if (lang === 'arabic' || lang === 'turkish') {
      setLanguage(lang);
      document.documentElement.dir = lang === 'arabic' ? 'rtl' : 'ltr';
    } else {
        // Default to Turkish and redirect if no valid lang is provided
        navigate('/menu?lang=turkish', { replace: true });
    }
  }, [location.search, navigate]);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    navigate(`/menu?lang=${lang}`, { replace: true });
    document.documentElement.dir = lang === 'arabic' ? 'rtl' : 'ltr';
  };

  const addToBasket = (item: MenuItem) => {
    setBasket(prev => {
      const existingItem = prev.find(i => i.id === item.id);
      if (existingItem) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setSelectedItem(null); // Close modal on add
  };

  const removeFromBasket = (itemId: string) => {
    setBasket(prev => prev.filter(i => i.id !== itemId));
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromBasket(itemId);
    } else {
      setBasket(prev => prev.map(i => i.id === itemId ? { ...i, quantity: newQuantity } : i));
    }
  };

  const handleSelectCategory = (categoryId: string) => {
    setSelectedCategory(categoryId);

    if (categoryId === 'all') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const navbar = document.getElementById('main-navbar');
    const categoryBar = document.getElementById('category-bar');
    const targetSection = document.getElementById(`category-${categoryId}`);

    if (targetSection && navbar && categoryBar) {
      const navbarHeight = navbar.offsetHeight;
      const categoryBarHeight = categoryBar.offsetHeight;
      const headerOffset = navbarHeight + categoryBarHeight;
      const elementPosition = targetSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };


  if (loading) return <div className="h-screen w-full flex items-center justify-center bg-gray-50"><Spinner /></div>;
  if (error) return <div className="h-screen w-full flex items-center justify-center text-red-500">{error}</div>;

  return (
    <div className={`bg-gray-50 min-h-screen font-sans ${language === 'arabic' ? 'font-[Cairo]' : ''}`}>
      <NavBar language={language} onLanguageChange={handleLanguageChange} />
      
      <CategoryBar 
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
        language={language}
      />
      
      <main className="container mx-auto p-4">
        {bestSellers.length > 0 && (
          <BestSellers 
            items={bestSellers}
            language={language}
            onItemClick={setSelectedItem}
          />
        )}
        
        <div id="menu-grid">
            {categories.map(category => (
                <section key={category.id} id={`category-${category.id}`} className="mb-12 scroll-mt-32">
                     <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-orange-400">
                        {language === 'arabic' ? category.arabicName : category.turkishName}
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {category.items.map(item => (
                            <MenuItemCard key={item.id} item={item} language={language} onCardClick={setSelectedItem} />
                        ))}
                    </div>
                </section>
            ))}
        </div>
      </main>

      {selectedItem && (
        <MenuItemModal
          item={selectedItem}
          language={language}
          onClose={() => setSelectedItem(null)}
          onAddToBasket={addToBasket}
        />
      )}

      <Basket
        basket={basket}
        language={language}
        isOpen={isBasketOpen}
        setOpen={setBasketOpen}
        onUpdateQuantity={updateQuantity}
      />
    </div>
  );
};

export default MenuPage;