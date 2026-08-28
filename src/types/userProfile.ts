import { Product } from './product';

export type UserBehaviorEventType =
  | 'PRODUCT_VIEW'
  | 'CATEGORY_VIEW'
  | 'SEARCH'
  | 'PRODUCT_WISHLIST'
  | 'PRODUCT_ADD_TO_CART'
  | 'PRODUCT_PURCHASE'
  | 'PRODUCT_REMOVE_FROM_WISHLIST'
  | 'PRODUCT_REMOVE_FROM_CART';

export interface UserBehaviorEvent {
  id: string;
  type: UserBehaviorEventType;
  timestamp: number; // Unix epoch ms
  productId?: string;
  category?: string;
  subcategory?: string;
  brand?: string;
  colors?: string[];
  styles?: string[];
  occasions?: string[];
  materials?: string[];
  features?: string[];
  price?: number;
  searchQuery?: string;
}

export interface UserTasteProfile {
  preferredCategories: Record<string, number>;
  preferredSubcategories: Record<string, number>;
  preferredBrands: Record<string, number>;
  preferredColors: Record<string, number>;
  preferredStyles: Record<string, number>;
  preferredOccasions: Record<string, number>;
  preferredMaterials: Record<string, number>;
  preferredFeatures: Record<string, number>;
  negativePreferences: Record<string, number>;
  minObservedPrice: number;
  maxObservedPrice: number;
  typicalPrice: number;
  totalInteractions: number;
  lastActiveTimestamp: number;
}

export interface PersonalizationConfig {
  maxPersonalizationWeight: number; // e.g. 0.25 (75% Global / 25% Personalized)
  coldStartThresholds: {
    noHistory: number;     // 0 interactions -> 0.00
    fewInteractions: number; // 1-3 interactions -> 0.05
    moderateHistory: number; // 4-10 interactions -> 0.15
    strongHistory: number;   // >10 interactions -> 0.25
  };
  timeDecayHalfLifeDays: number; // e.g. 30 days
  eventWeights: Record<UserBehaviorEventType, number>;
}

export const DEFAULT_PERSONALIZATION_CONFIG: PersonalizationConfig = {
  maxPersonalizationWeight: 0.25,
  coldStartThresholds: {
    noHistory: 0.00,
    fewInteractions: 0.05,
    moderateHistory: 0.15,
    strongHistory: 0.25
  },
  timeDecayHalfLifeDays: 30,
  eventWeights: {
    PRODUCT_VIEW: 1.0,
    CATEGORY_VIEW: 1.0,
    SEARCH: 1.0,
    PRODUCT_WISHLIST: 3.0,
    PRODUCT_ADD_TO_CART: 5.0,
    PRODUCT_PURCHASE: 8.0,
    PRODUCT_REMOVE_FROM_WISHLIST: -2.0,
    PRODUCT_REMOVE_FROM_CART: -2.0
  }
};
