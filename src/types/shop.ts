export type CategoryId =
  | 'all'
  | 'pods'
  | 'vapes'
  | 'disposables'
  | 'eliquids'
  | 'tobacco';

export interface ProductVariant {
  id: string;
  name: string;
  colorHex: string;
  accentHex?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  code: string;
  brand: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryId, 'all'>;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  image: string;
  glowHex: string;
  inStock: boolean;
  nicotineTag: string;
  specs: ProductSpec[];
  description: string;
  variants: ProductVariant[];
}

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}
