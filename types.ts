
export type Language = 'arabic' | 'turkish';

export interface MenuItem {
  id: string;
  arabicName: string;
  turkishName: string;
  price: number;
  turkishDescription: string;
  arabicDescription: string;
  photoUrl: string;
  category: string;
}

export interface RawMenuItem {
  "Arabic Name": string;
  "Turkish Name": string;
  "Price": string;
  "Turkish Description": string;
  "Arabic Description": string;
  "Photo URL": string;
  "category": string;
}


export interface Category {
  id: string;
  turkishName: string;
  arabicName: string;
  items: MenuItem[];
}

export interface RawCategory {
    "Category": string;
    "Turkish Name": string;
    "Arabic Name": string;
}


export interface BasketItem extends MenuItem {
  quantity: number;
}
