import { Product, ProductFilterCriteria } from '../../types/product';
import { ShoppingIntent } from '../../types/intent';
import { RankedProduct } from '../../types/ranking';
import { PersonalizedRankedProduct } from '../../services/personalization/PersonalizationEngine';
import { UserTasteProfile } from '../../types/userProfile';
import { VisualProductFeatures, InputDiscoveryMode } from '../../types/multimodal';
import { CartActionIntent, CartValidationResult, CartSummary, OrderPreview } from '../../types/cart';
import { AgentUIAction, ExtractedEntitiesSummary } from '../../types/agent';

export interface ExecutionTraceStep {
  node: string;
  startedAt: number;
  completedAt: number;
  durationMs: number;
  details?: Record<string, any>;
}

export interface SessionHistoryEntry {
  query: string;
  intent?: ShoppingIntent;
  timestamp: number;
  selectedProductId?: string;
  candidateProductIds?: string[];
}

export interface ShoppingAgentState {
  // Identity & Input
  requestId: string;
  query: string;
  imageInput?: string; // Data URL / Base64 image
  inputMode: InputDiscoveryMode;
  sessionHistory: SessionHistoryEntry[];

  // Active Context Passed from UI / ShopContext
  selectedProduct?: Product | null;
  currentProducts?: Product[];

  // User Context
  userProfile?: UserTasteProfile;

  // Cart & Order Agent State
  cartAction?: CartActionIntent;
  targetSku?: string;
  cartValidation?: CartValidationResult;
  cartSummary?: CartSummary;
  orderPreview?: OrderPreview;

  // Intent, Entities & Visual Understanding
  intent?: ShoppingIntent | null;
  extractedEntities?: ExtractedEntitiesSummary;
  visualFeatures?: VisualProductFeatures;
  hardFilterCriteria?: ProductFilterCriteria;
  clarificationNeeded: boolean;
  clarificationQuestion?: string;
  clarificationOptions?: string[];

  // Intermediate Product Pipeline
  candidateProducts: Product[];
  retrievalScores: {
    semanticScores: Map<string, number>;
    keywordScores: Map<string, number>;
    visualScores?: Map<string, number>;
  };
  rankedProducts: RankedProduct[];
  personalizedProducts: PersonalizedRankedProduct[];
  validInventoryProducts: Product[];

  // Output & Observability
  response?: string;
  suggestedFollowUps: string[];
  uiAction?: AgentUIAction;
  errors: string[];
  executionTrace: ExecutionTraceStep[];
  totalDurationMs: number;
}

export function createInitialAgentState(
  query: string,
  sessionHistory: SessionHistoryEntry[] = [],
  userProfile?: UserTasteProfile,
  imageInput?: string,
  selectedProduct?: Product | null,
  currentProducts?: Product[]
): ShoppingAgentState {
  let inputMode: InputDiscoveryMode = 'TEXT';
  if (imageInput && query.trim()) {
    inputMode = 'MULTIMODAL';
  } else if (imageInput) {
    inputMode = 'IMAGE';
  }

  return {
    requestId: `req-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    query,
    imageInput,
    inputMode,
    sessionHistory,
    selectedProduct,
    currentProducts: currentProducts ? [...currentProducts] : [],
    userProfile,
    intent: null,
    hardFilterCriteria: {},
    clarificationNeeded: false,
    candidateProducts: [],
    retrievalScores: {
      semanticScores: new Map<string, number>(),
      keywordScores: new Map<string, number>()
    },
    rankedProducts: [],
    personalizedProducts: [],
    validInventoryProducts: [],
    response: '',
    suggestedFollowUps: [],
    errors: [],
    executionTrace: [],
    totalDurationMs: 0
  };
}
