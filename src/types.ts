export type OrderMode = 'welcome' | 'local' | 'delivery';

export type Category = 
  | 'Todos' 
  | 'Hamburguesas' 
  | 'Acompañamientos' 
  | 'Bebidas' 
  | 'Postres' 
  | 'Cremas y salsas';

export type BadgeType = 'popular' | 'recomendado' | 'picante' | 'vegetariano' | 'nuevo';

export interface ExtraOption {
  id: string;
  name: string;
  price: number;
}

export interface SauceOption {
  id: string;
  name: string;
  isIncluded: boolean; // Gratis
  price?: number;
}

export interface Product {
  id: string;
  category: Category;
  name: string;
  description: string;
  price: number;
  image: string;
  badges?: BadgeType[];
  allowExtras?: boolean;
  allowSauces?: boolean;
  preparationTime?: string; // e.g. "12-15 min"
}

export interface CartItemOption {
  sauces: string[];
  extras: { name: string; price: number }[];
  notes?: string;
}

export interface CartItem {
  cartItemId: string; // unique string for product + options combo
  product: Product;
  quantity: number;
  options: CartItemOption;
  unitTotalPrice: number;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  address: string;
  reference: string;
  paymentMethod: 'Yape' | 'Plin' | 'Efectivo' | 'Tarjeta';
  deliveryType: 'delivery' | 'recojo';
  tableNumber?: string;
  notes?: string;
}

export type ColorTheme = 'emerald' | 'amber' | 'charcoal' | 'ruby';

export interface BusinessConfig {
  name: string;
  subtitle: string;
  phoneWhatsApp: string; // e.g. "51987654321"
  deliveryFee: number;
  currency: string;
  theme: ColorTheme;
  address: string;
  schedule: string;
}
