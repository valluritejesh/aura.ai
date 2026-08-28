import { Product, ProductFilterCriteria } from './product';
import { ShoppingIntent } from './intent';

export interface SearchRankingConfig {
  semanticWeight: number;     // e.g. 0.55
  keywordWeight: number;      // e.g. 0.25
  structuredWeight: number;   // e.g. 0.20
}

export const DEFAULT_SEARCH_RANKING_CONFIG: SearchRankingConfig = {
  semanticWeight: 0.55,
  keywordWeight: 0.25,
  structuredWeight: 0.20
};

export interface HybridSearchResult {
  product: Product;
  productId: string;
  semanticScore: number;
  keywordScore: number;
  structuredMatchScore: number;
  hybridScore: number;
  matchReasons: string[];
  isSemanticMatch?: boolean;
}

export interface HybridSearchOptions {
  config?: Partial<SearchRankingConfig>;
  topK?: number;
  hardFilterCriteria?: ProductFilterCriteria;
  intent?: ShoppingIntent | null;
  includeOutOfStock?: boolean;
}
