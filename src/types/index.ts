export * from './product';
export * from './intent';
export * from './search';
export * from './ranking';
export * from './userProfile';
export * from './multimodal';
export * from './erp';
export * from './cart';
export * from './agent';
import { Product, ProductFilterCriteria, ProductSortOption } from './product';
import { ShoppingIntent } from './intent';
import { CanonicalAgentResult, AgentUIAction, ExtractedEntitiesSummary } from './agent';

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
  products?: Product[];
  suggestedFollowUps?: string[];
  clarificationOptions?: string[];
  uiAction?: AgentUIAction;
  extractedEntities?: ExtractedEntitiesSummary;
  agentResult?: CanonicalAgentResult;
  imageUrl?: string;
}

export interface ToastNotification {
  id: string;
  type: 'success' | 'info' | 'ai' | 'warning';
  title: string;
  message: string;
}

export type ActiveTab = 'home' | 'search' | 'product_detail';
