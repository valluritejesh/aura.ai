export type StockStatus = 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK';

export type ProductCategory = 'Fashion' | 'Travel' | 'Fitness' | 'Watches' | 'Shoes' | 'Accessories';

export type ProductSortOption =
  | 'best_match'
  | 'ai_match'
  | 'price_low_high'
  | 'price_high_low'
  | 'rating'
  | 'popularity'
  | 'popular'
  | 'newest';

export interface ProductColorOption {
  name: string;
  hex?: string;
  inStock?: boolean;
}

export interface ProductSizeOption {
  size: string;
  inStock?: boolean;
  quantity?: number;
}

export interface ProductAttributes {
  waterproof?: boolean;
  waterResistant?: boolean;
  breathable?: boolean;
  lightweight?: boolean;
  stretch?: boolean;
  wrinkleResistant?: boolean;
  insulated?: boolean;
  ecoFriendly?: boolean;
  materialComposition?: string;
  weatherRating?: 'Waterproof' | 'Water-Resistant' | 'All-Weather' | 'Breathable' | 'Standard' | string;
  fit?: string;
  material?: string;
  occasion?: string[];
  style?: string[];
  [key: string]: boolean | string | string[] | undefined;
}

export interface MatchCriteriaBreakdown {
  occasionMatch: number;
  weatherMatch: number;
  budgetMatch: number;
  styleMatch: number;
  colorMatch?: number;
  sizeMatch?: number;
}

export interface Product {
  // Required Phase 2 fields
  productId: string;
  name: string;
  brand: string;
  category: ProductCategory | string;
  subcategory: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice: number;
  currency: 'INR' | string;
  discountPercentage: number;
  images: string[];
  thumbnail: string;
  colors: (string | ProductColorOption)[];
  sizes: (string | ProductSizeOption)[];
  availableSizes?: string[];
  material: string;
  attributes: ProductAttributes;
  features: string[];
  tags: string[];
  occasion: string[];
  style: string[];
  gender: 'Men' | 'Women' | 'Unisex';
  rating: number;
  reviewCount: number;
  inventory: number;
  stockStatus: StockStatus;
  popularityScore: number;
  createdAt: string;

  // Compatibility aliases
  id?: string;
  discountPercent?: number;
  inventoryStatus?: 'in_stock' | 'low_stock' | 'out_of_stock';
  inventoryCount?: number;
  detailedDescription?: string;

  // AI discovery fields
  aiScore?: number;
  matchReasons?: string[];
  matchCriteria?: MatchCriteriaBreakdown;
  featured?: boolean;
  trending?: boolean;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  productCount: number;
  image: string;
  featured: boolean;
  tag: string;
  subcategories?: string[];
}

export interface InventoryItem {
  productId: string;
  totalStock: number;
  variantStock: Record<string, number>;
  stockStatus: StockStatus;
  lastUpdated: string;
}

export interface ProductFilterCriteria {
  category?: string[];
  subcategory?: string[];
  brand?: string[];
  priceRange?: [number, number];
  colors?: string[];
  sizes?: string[];
  minRating?: number;
  minAiScore?: number;
  availability?: StockStatus[];
  inStockOnly?: boolean;
  waterproofOnly?: boolean;
  style?: string[];
  occasion?: string[];
  features?: string[];
  gender?: string[];
  searchQuery?: string;
  sortOption?: ProductSortOption;
}
