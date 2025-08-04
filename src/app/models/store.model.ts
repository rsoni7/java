export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

export interface Store {
  id: number;
  name: string;
  logoUrl?: string;
  description: string;
  products: Product[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  storeId: number;
}

export interface Transaction {
  id: string;
  storeId: number;
  storeName: string;
  items: CartItem[];
  total: number;
  date: Date;
  environmentalScore: number; // Score from 1-10 (1 = most eco-friendly, 10 = least eco-friendly)
}
