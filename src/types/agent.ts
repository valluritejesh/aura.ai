import { Product } from './product';
import { ShoppingIntent } from './intent';
import { CartSummary, OrderPreview } from './cart';
import { VisualProductFeatures } from './multimodal';
import { ExecutionTraceStep } from '../agents/state/ShoppingAgentState';

export type AgentUIActionType =
  | 'DISCOVERY'
  | 'SELECT_PRODUCT'
  | 'OPEN_STUDIO'
  | 'OPEN_QUICK_VIEW'
  | 'ADD_TO_CART'
  | 'VIEW_CART'
  | 'CLARIFICATION'
  | 'NO_RESULTS';

export interface AgentUIAction {
  type: AgentUIActionType;
  targetProductId?: string;
  targetSku?: string;
  label?: string;
  details?: Record<string, any>;
}

export interface ExtractedEntitiesSummary {
  destination?: string;
  weather?: string;
  budget?: number;
  useCase?: string;
  category?: string;
  subcategory?: string;
  style?: string[];
  requirements?: string[];
  color?: string[];
  size?: string[];
  gender?: string;
}

export interface CanonicalAgentResult {
  requestId: string;
  query: string;
  intent: ShoppingIntent | null;
  visualFeatures?: VisualProductFeatures;
  extractedEntities: ExtractedEntitiesSummary;
  products: Product[];
  totalMatches: number;
  topPick?: Product;
  conversationalResponse: string;
  suggestedFollowUps: string[];
  clarificationNeeded: boolean;
  clarificationQuestion?: string;
  clarificationOptions?: string[];
  action: AgentUIAction;
  cartSummary?: CartSummary;
  orderPreview?: OrderPreview;
  executionTrace: ExecutionTraceStep[];
  totalDurationMs: number;
  errors: string[];
}
