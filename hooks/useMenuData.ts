import { useState, useEffect } from 'react';
import { Category, MenuItem, RawCategory, RawMenuItem } from '../types';
import { getDriveImageUrl } from '../utils/helpers';

const BEST_SELLER_IDS = [
    'Ekstra Döner', 
    'Kral Porsiyon (2 Kişilik)',
    'Eyam Şamiye Pizza', 
    'Cordon Bleu Porsiyon', 
    'Broasted Porsiyon',
    'Ekstra Karışık Izgara Porsiyon'
];

export const useMenuData = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [bestSellers, setBestSellers] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [menuResponse, categoriesResponse] = await Promise.all([
          fetch('./assets/menuItems.json'),
          fetch('./assets/categories.json')
        ]);

        if (!menuResponse.ok || !categoriesResponse.ok) {
          throw new Error('Network response was not ok');
        }

        const rawItems = (await menuResponse.json()) as RawMenuItem[];
        const rawCategories = (await categoriesResponse.json()) as RawCategory[];

        const allItems: MenuItem[] = rawItems.map((item, index) => ({
          id: item['Turkish Name'] || `item-${index}`,
          arabicName: item['Arabic Name'],
          turkishName: item['Turkish Name'],
          price: Number(item.Price) || 0,
          turkishDescription: item['Turkish Description'],
          arabicDescription: item['Arabic Description'],
          photoUrl: getDriveImageUrl(item['Photo URL']),
          category: item.category
        })).filter(item => item.price > 0); // Filter out items with no price

        const processedCategories: Category[] = rawCategories.map(cat => ({
            id: cat.Category,
            turkishName: cat['Turkish Name'],
            arabicName: cat['Arabic Name'],
            items: allItems.filter(item => item.category === cat.Category)
        })).filter(cat => cat.items.length > 0); // Filter out categories with no items

        setCategories(processedCategories);

        const bestSellerItems = allItems.filter(item => BEST_SELLER_IDS.includes(item.turkishName));
        setBestSellers(bestSellerItems);

      } catch (err) {
        console.error("Failed to fetch or process menu data:", err);
        setError("Menü verileri yüklenirken bir hata oluştu.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { categories, bestSellers, loading, error };
};
