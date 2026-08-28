export * from './product';
export * from './intent';
export * from './search';
export * from './ranking';
export * from './userProfile';
export * from './multimodal';
export * from './erp';
export * from './cart';
import { Product, ProductFilterCriteria, ProductSortOption } from './product';
import { ShoppingIntent } from './intent';
import { HybridSearchResult } from './search';
import { RankedProduct, RankingConfig } from './ranking';
import { UserTasteProfile, UserBehaviorEvent } from './userProfile';
import { ImageSearchInput, VisualProductFeatures, MultimodalShoppingIntent } from './multimodal';
import { ERPProduct, ERPSKU, ERPInventory, ERPWarehouse, ERPPrice, ERPAvailability } from './erp';
import { CartItem, CartPricing, CartSummary, CartActionType, CartActionIntent, OrderPreview } from './cart';

export interface IntentExtraction {
  rawQuery: string;
  occasion?: string;
  waterproof?: boolean;
  style?: string;
  budget?: number;
  color?: string;
  size?: string;
  category?: string;
  gender?: string;
  confidenceScore: number;
  reasoningSteps: string[];
  interpretedIntentSummary: string;
}

export type SortOption = ProductSortOption;

export interface FilterState extends ProductFilterCriteria {
  categories: string[];
  priceRange: [number, number];
  colors: string[];
  sizes: string[];
  occasions: string[];
  waterproofOnly: boolean;
  inStockOnly: boolean;
  minRating: number;
  minAiScore: number;
  searchQuery: string;
  sortOption: ProductSortOption;
}

export interface WishlistItem {
  productId: string;
  product: Product;
  addedAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  intentData?: IntentExtraction;
  shoppingIntent?: ShoppingIntent;
  reasoningSteps?: string[];
  recommendedProductIds?: string[];
  suggestedFollowUps?: string[];
  imageUrl?: string;
}

export interface ToastNotification {
  id: string;
  type: 'success' | 'info' | 'ai' | 'warning';
  title: string;
  message: string;
}

export type ActiveTab = 'home' | 'search' | 'product_detail';
