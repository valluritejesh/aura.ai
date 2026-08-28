import { Product } from './product';
import { ShoppingIntent } from './intent';

export interface RankingConfig {
  semanticWeight: number;      // 0.25
  keywordWeight: number;       // 0.10
  structuredWeight: number;    // 0.20
  priceFitWeight: number;      // 0.10
  inventoryWeight: number;     // 0.10
  ratingWeight: number;        // 0.08
  popularityWeight: number;    // 0.05
  freshnessWeight: number;     // 0.02
  featureMatchWeight: number;  // 0.05
  occasionMatchWeight: number; // 0.03
  styleMatchWeight: number;    // 0.02
}

export const DEFAULT_RANKING_CONFIG: RankingConfig = {
  semanticWeight: 0.25,
  keywordWeight: 0.10,
  structuredWeight: 0.20,
  priceFitWeight: 0.10,
  inventoryWeight: 0.10,
  ratingWeight: 0.08,
  popularityWeight: 0.05,
  freshnessWeight: 0.02,
  featureMatchWeight: 0.05,
  occasionMatchWeight: 0.03,
  styleMatchWeight: 0.02
};

export type DynamicModifierType =
  | 'default'
  | 'cheapest'
  | 'premium'
  | 'best_rated'
  | 'popular'
  | 'newest';

export interface RankedProduct {
  product: Product;
  productId: string;
  semanticScore: number;
  keywordScore: number;
  structuredScore: number;
  priceFitScore: number;
  inventoryScore: number;
  ratingScore: number;
  popularityScore: number;
  freshnessScore: number;
  featureMatchScore: number;
  occasionMatchScore: number;
  styleMatchScore: number;
  finalScore: number;
  matchReasons: string[];
}

export interface RankingOptions {
  config?: Partial<RankingConfig>;
  intent?: ShoppingIntent | null;
  query?: string;
  enableDiversification?: boolean;
  diversificationFactor?: number; // e.g. 0.15
}
