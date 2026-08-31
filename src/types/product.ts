export type StockStatus = 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK';

export type ProductCategory =
  | 'Fashion'
  | 'Footwear'
  | 'Bags & Accessories'
  | 'Electronics'
  | 'Travel & Outdoor'
  | 'Sports & Fitness'
  | 'Home'
  | 'Beauty & Grooming'
  | 'Gaming'
  | 'Lifestyle'
  // Legacy aliases for backward compatibility
  | 'Travel'
  | 'Fitness'
  | 'Watches'
  | 'Shoes'
  | 'Accessories'
  | string;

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

export interface ProductSustainabilityInfo {
  ecoFriendly?: boolean;
  recycledPercentage?: number;
  materialsNote?: string;
  certifications?: string[];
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
  [key: string]: boolean | string | string[] | number | undefined;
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
  // Core Identifiers
  productId: string;
  id?: string;
  sku: string;

  // Taxonomy & Metadata
  name: string;
  brand: string;
  category: ProductCategory;
  subcategory: string;

  // Descriptions
  shortDescription: string;
  description: string;
  semanticDescription?: string;
  detailedDescription?: string;

  // Pricing (INR)
  price: number;
  originalPrice: number;
  currency: 'INR' | string;
  discountPercentage: number;
  discountPercent?: number;

  // Media
  images: string[];
  thumbnail: string;

  // Variations & Options
  colors: (string | ProductColorOption)[];
  sizes: (string | ProductSizeOption)[];
  availableSizes?: string[];
  material: string;
  materials?: string[];

  // Rich Semantic Discovery Fields
  style: string[];
  occasion: string[];
  occasions?: string[];
  useCases?: string[];
  weatherSuitability?: string[];
  season?: string[] | string;
  features: string[];
  tags: string[];
  searchKeywords?: string[];
  gender: 'Men' | 'Women' | 'Unisex';

  // Quality, Stock & Popularity
  rating: number;
  reviewCount: number;
  inventory: number;
  stockStatus: StockStatus;
  inventoryCount?: number;
  inventoryStatus?: 'in_stock' | 'low_stock' | 'out_of_stock';
  popularityScore: number;
  sustainability?: ProductSustainabilityInfo | string;
  sustainabilityInfo?: string;
  attributes: ProductAttributes;
  createdAt: string;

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
