import { Product, ProductFilterCriteria } from './product';
import { ShoppingIntent } from './intent';

export type InputDiscoveryMode = 'TEXT' | 'IMAGE' | 'MULTIMODAL';

export interface ImageSearchInput {
  dataUrl?: string;
  base64?: string;
  mimeType?: string;
  fileName?: string;
  fileSize?: number;
  imageUrl?: string;
}

export interface VisualProductFeatures {
  category?: string;
  subcategory?: string;
  colors: string[];
  style?: string[];
  materialAppearance?: string[];
  silhouette?: string[];
  patterns?: string[];
  visualFeatures?: string[];
  confidence: number;
  summaryDescription?: string;
}

export interface MultimodalShoppingIntent extends ShoppingIntent {
  visualFeatures?: VisualProductFeatures;
  inputMode: InputDiscoveryMode;
  imageThumbnail?: string;
}

export interface VisualSearchResult {
  product: Product;
  productId: string;
  visualSimilarity: number;
  semanticSimilarity: number;
  structuredMatchScore: number;
  keywordScore: number;
  overallScore: number;
  visualMatchReasons: string[];
  catalogVerifiedReasons: string[];
}

export interface MultimodalSearchOptions {
  topK?: number;
  hardFilterCriteria?: ProductFilterCriteria;
  intent?: MultimodalShoppingIntent | ShoppingIntent | null;
  visualFeatures?: VisualProductFeatures;
  weights?: {
    visualSimilarity: number;    // 0.45
    semanticSimilarity: number;  // 0.25
    structuredMatch: number;     // 0.20
    keywordSimilarity: number;   // 0.10
  };
}
