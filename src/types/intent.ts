export interface ShoppingIntent {
  category: string | null;
  subcategory: string | null;
  occasion: string[];
  style: string[];
  requirements: string[];
  color: string[];
  size: string[];
  minPrice: number | null;
  maxPrice: number | null;
  brand: string[];
  material: string[];
  features: string[];
  gender: 'Men' | 'Women' | 'Unisex' | null;
  keywords: string[];
  confidence: number;
  clarificationNeeded?: boolean;
  clarificationQuestion?: string;
  rawQuery?: string;
  explanation?: string;
}

export interface IntentUnderstandingResult {
  intent: ShoppingIntent;
  source: 'gemini' | 'mock_fallback';
  processingTimeMs: number;
  rawResponse?: string;
  error?: string;
}

export type IntentField =
  | 'category'
  | 'subcategory'
  | 'occasion'
  | 'style'
  | 'requirements'
  | 'color'
  | 'size'
  | 'maxPrice'
  | 'minPrice'
  | 'brand'
  | 'material'
  | 'features'
  | 'gender'
  | 'keywords';
