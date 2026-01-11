export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  sizes: number[];
  mainImage: string;
  images: string[];
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  size: number;
  quantity: number;
}

export type Gender = 'גברים' | 'נשים' | 'ילדים' | 'כל המינים';

