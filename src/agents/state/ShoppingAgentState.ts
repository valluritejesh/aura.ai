import { Product, ProductFilterCriteria } from '../../types/product';
import { ShoppingIntent } from '../../types/intent';
import { RankedProduct } from '../../types/ranking';
import { PersonalizedRankedProduct } from '../../services/personalization/PersonalizationEngine';
import { UserTasteProfile } from '../../types/userProfile';
import { VisualProductFeatures, InputDiscoveryMode } from '../../types/multimodal';
import { CartActionIntent, CartValidationResult, CartSummary, OrderPreview } from '../../types/cart';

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
}

export interface ShoppingAgentState {
  // Identity & Input
  requestId: string;
  query: string;
  imageInput?: string; // Data URL / Base64 image
  inputMode: InputDiscoveryMode;
  sessionHistory: SessionHistoryEntry[];

  // User Context
  userProfile?: UserTasteProfile;

  // Cart & Order Agent State (Phase 10)
  cartAction?: CartActionIntent;
  targetSku?: string;
  cartValidation?: CartValidationResult;
  cartSummary?: CartSummary;
  orderPreview?: OrderPreview;

  // Intent & Visual Understanding
  intent?: ShoppingIntent | null;
  visualFeatures?: VisualProductFeatures;
  hardFilterCriteria?: ProductFilterCriteria;
  clarificationNeeded: boolean;
  clarificationQuestion?: string;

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
  errors: string[];
  executionTrace: ExecutionTraceStep[];
  totalDurationMs: number;
}

export function createInitialAgentState(
  query: string,
  sessionHistory: SessionHistoryEntry[] = [],
  userProfile?: UserTasteProfile,
  imageInput?: string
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
