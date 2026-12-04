export type ModelKind = 'cigarette' | 'pod' | 'vape' | 'disposable' | 'eliquid';

export type CategoryId =
  | 'all'
  | 'cigarettes'
  | 'pods'
  | 'vapes'
  | 'disposables'
  | 'eliquids';

export type NicotineLevel =
  | 'all'
  | 'tobacco'
  | '50mg'
  | '20mg'
  | '6mg'
  | '3mg'
  | '0mg';

export type FlavorProfile =
  | 'all'
  | 'tobacco'
  | 'menthol'
  | 'fruit'
  | 'dessert'
  | 'hardware';

export interface ColorFinish {
  id: string;
  name: string;
  primaryHex: string;
  secondaryHex: string;
  accentHex: string;
  liquidHex?: string;
  ledHex?: string;
  packStyle?: 'classic' | 'menthol' | 'gold';
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface HardwareCallout {
  part: string;
  spec: string;
  note: string;
}

export interface Product {
  id: string;
  sku: string;
  brand: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryId, 'all'>;
  modelKind: ModelKind;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  inStock: boolean;
  nicotineLevel: Exclude<NicotineLevel, 'all'>;
  flavorProfile: Exclude<FlavorProfile, 'all'>;
  specs: ProductSpec[];
  description: string;
  finishes: ColorFinish[];
  callouts: HardwareCallout[];
}

export interface CartItem {
  product: Product;
  finish: ColorFinish;
  quantity: number;
}
