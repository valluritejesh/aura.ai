import {
  ShoppingAgentState,
  createInitialAgentState,
  SessionHistoryEntry
} from '../state/ShoppingAgentState';
import { classifyInputNode } from '../nodes/classifyInputNode';
import { understandIntentNode } from '../nodes/understandIntentNode';
import { understandImageNode } from '../nodes/understandImageNode';
import { validateIntentNode } from '../nodes/validateIntentNode';
import { clarificationResponseNode } from '../nodes/clarificationResponseNode';
import { retrieveProductsNode } from '../nodes/retrieveProductsNode';
import { multimodalRetrieveNode } from '../nodes/multimodalRetrieveNode';
import { rankProductsNode } from '../nodes/rankProductsNode';
import { personalizeResultsNode } from '../nodes/personalizeResultsNode';
import { validateERPAvailabilityNode } from '../nodes/validateERPAvailabilityNode';
import { noResultsResponseNode } from '../nodes/noResultsResponseNode';
import { generateResponseNode } from '../nodes/generateResponseNode';
import { errorHandlerNode } from '../nodes/errorHandlerNode';
import { resolveCartActionNode } from '../nodes/resolveCartActionNode';
import { resolveProductVariantNode } from '../nodes/resolveProductVariantNode';
import { validateCartNode } from '../nodes/validateCartNode';
import { addToCartNode } from '../nodes/addToCartNode';
import { calculateCartNode } from '../nodes/calculateCartNode';
import { prepareOrderNode } from '../nodes/prepareOrderNode';
import { cartClarificationNode } from '../nodes/cartClarificationNode';
import {
  routeAfterIntentValidation,
  routeAfterInventoryValidation
} from '../routing/shoppingRoutes';
import { UserTasteProfile } from '../../types/userProfile';
import { CanonicalAgentResult, AgentUIAction } from '../../types/agent';
import { Product } from '../../types/product';

export interface GraphExecutionResult {
  state: ShoppingAgentState;
  success: boolean;
  totalDurationMs: number;
  result: CanonicalAgentResult;
}

export class ShoppingAgentGraph {
  /**
   * Orchestrates the agentic state machine across Text Search, Image Search, Multimodal Discovery,
   * Intelligent Cart Management, and Order Preparation.
   */
  async execute(
    query: string,
    options?: {
      sessionHistory?: SessionHistoryEntry[];
      userProfile?: UserTasteProfile;
      imageInput?: string;
      selectedProduct?: Product | null;
      currentProducts?: Product[];
    }
  ): Promise<GraphExecutionResult> {
    const overallStart = Date.now();
    let state = createInitialAgentState(
      query,
      options?.sessionHistory || [],
      options?.userProfile,
      options?.imageInput,
      options?.selectedProduct,
      options?.currentProducts
    );

    try {
      // 1. Node: classifyInput (Determines TEXT, IMAGE, or MULTIMODAL mode)
      const classifyUpdate = await classifyInputNode(state);
      state = { ...state, ...classifyUpdate };

      // Check for Cart Intent vs Product Discovery Intent
      if (!state.imageInput && this.isCartIntent(state.query)) {
        return await this.executeCartPipeline(state, overallStart);
      }

      // ==========================================
      // PRODUCT DISCOVERY & CONVERSATIONAL PIPELINE
      // ==========================================

      // 2. Node: understandIntent (if text is present)
      if (state.query && state.query.trim().length > 0) {
        const intentUpdate = await understandIntentNode(state);
        state = { ...state, ...intentUpdate };
      }

      // Short-circuit for direct UI actions (Studio / Product Selection)
      if (state.uiAction && (state.uiAction.type === 'OPEN_STUDIO' || state.uiAction.type === 'SELECT_PRODUCT')) {
        const genUpdate = await generateResponseNode(state);
        state = { ...state, ...genUpdate };
        state.totalDurationMs = Date.now() - overallStart;
        return {
          state,
          success: true,
          totalDurationMs: state.totalDurationMs,
          result: this.toCanonicalResult(state)
        };
      }

      // 3. Node: understandImage (if image is present)
      if (state.imageInput) {
        const visionUpdate = await understandImageNode(state);
        state = { ...state, ...visionUpdate };
      }

      // 4. Node: validateIntent
      const validateUpdate = await validateIntentNode(state);
      state = { ...state, ...validateUpdate };

      // Conditional Edge: Intent & Clarification Check
      const nextNodeAfterValidation = routeAfterIntentValidation(state);

      if (nextNodeAfterValidation === 'clarificationResponse') {
        const clarifyUpdate = await clarificationResponseNode(state);
        state = { ...state, ...clarifyUpdate };
        state.totalDurationMs = Date.now() - overallStart;
        return {
          state,
          success: true,
          totalDurationMs: state.totalDurationMs,
          result: this.toCanonicalResult(state)
        };
      }

      // 5. Node: Retrieval (Multimodal or Hybrid Semantic)
      if (state.imageInput && state.visualFeatures) {
        const mmUpdate = await multimodalRetrieveNode(state);
        state = { ...state, ...mmUpdate };
      } else {
        const retrieveUpdate = await retrieveProductsNode(state);
        state = { ...state, ...retrieveUpdate };
      }

      // 6. Node: rankProducts (Global 11-Signal Ranking)
      const rankUpdate = await rankProductsNode(state);
      state = { ...state, ...rankUpdate };

      // 7. Node: personalizeResults (User Taste Profile Re-Ranking)
      const persUpdate = await personalizeResultsNode(state);
      state = { ...state, ...persUpdate };

      // 8. Node: validateERPAvailability (Authoritative ERP Stock, Price & Warehouse Check)
      const erpUpdate = await validateERPAvailabilityNode(state);
      state = { ...state, ...erpUpdate };

      // Conditional Edge: Inventory & Result Check
      const nextNodeAfterInventory = routeAfterInventoryValidation(state);

      if (nextNodeAfterInventory === 'noResultsResponse') {
        const noResUpdate = await noResultsResponseNode(state);
        state = { ...state, ...noResUpdate };
      } else {
        // 9. Node: generateResponse
        const genUpdate = await generateResponseNode(state);
        state = { ...state, ...genUpdate };
      }

      state.totalDurationMs = Date.now() - overallStart;
      return {
        state,
        success: true,
        totalDurationMs: state.totalDurationMs,
        result: this.toCanonicalResult(state)
      };
    } catch (err: any) {
      console.error('[ShoppingAgentGraph] Graph Execution Error:', err);
      state.errors.push(err?.message || String(err));
      const errorUpdate = await errorHandlerNode(state);
      state = { ...state, ...errorUpdate };
      state.totalDurationMs = Date.now() - overallStart;
      return {
        state,
        success: false,
        totalDurationMs: state.totalDurationMs,
        result: this.toCanonicalResult(state)
      };
    }
  }

  /**
   * Executes the dedicated Intelligent Cart & Order Preparation sub-graph.
   */
  private async executeCartPipeline(
    initialState: ShoppingAgentState,
    overallStart: number
  ): Promise<GraphExecutionResult> {
    let state = initialState;

    // 1. Resolve Cart Action
    const actionUpdate = await resolveCartActionNode(state);
    state = { ...state, ...actionUpdate };

    // 2. Resolve Product Variant & SKU
    const variantUpdate = await resolveProductVariantNode(state);
    state = { ...state, ...variantUpdate };

    // Clarification Edge for ambiguous variant
    if (state.clarificationNeeded) {
      const clarifyUpdate = await cartClarificationNode(state);
      state = { ...state, ...clarifyUpdate };
      state.totalDurationMs = Date.now() - overallStart;
      return { state, success: true, totalDurationMs: state.totalDurationMs, result: this.toCanonicalResult(state) };
    }

    // 3. Prepare Order Branch
    if (state.cartAction?.action === 'PREPARE_ORDER') {
      const prepUpdate = await prepareOrderNode(state);
      state = { ...state, ...prepUpdate };
      state.totalDurationMs = Date.now() - overallStart;
      return { state, success: true, totalDurationMs: state.totalDurationMs, result: this.toCanonicalResult(state) };
    }

    // 4. Validate Cart against ERP
    const valUpdate = await validateCartNode(state);
    state = { ...state, ...valUpdate };

    // 5. Add / Remove / Update Cart Item
    const addUpdate = await addToCartNode(state);
    state = { ...state, ...addUpdate };

    // 6. Calculate Cart Totals
    const calcUpdate = await calculateCartNode(state);
    state = { ...state, ...calcUpdate };

    state.totalDurationMs = Date.now() - overallStart;
    return { state, success: true, totalDurationMs: state.totalDurationMs, result: this.toCanonicalResult(state) };
  }

  private toCanonicalResult(state: ShoppingAgentState): CanonicalAgentResult {
    const topPick = state.validInventoryProducts.length > 0 ? state.validInventoryProducts[0] : undefined;
    const action: AgentUIAction = state.uiAction || (
      state.clarificationNeeded
        ? { type: 'CLARIFICATION', label: 'Clarification Needed' }
        : state.cartAction
        ? { type: 'ADD_TO_CART', targetSku: state.targetSku }
        : state.validInventoryProducts.length === 0
        ? { type: 'NO_RESULTS', label: 'No Results' }
        : { type: 'DISCOVERY', targetProductId: topPick?.productId, label: 'View Results' }
    );

    return {
      requestId: state.requestId,
      query: state.query,
      intent: state.intent || null,
      visualFeatures: state.visualFeatures,
      extractedEntities: state.extractedEntities || {},
      products: state.validInventoryProducts,
      totalMatches: state.validInventoryProducts.length,
      topPick,
      conversationalResponse: state.response || '',
      suggestedFollowUps: state.suggestedFollowUps,
      clarificationNeeded: state.clarificationNeeded,
      clarificationQuestion: state.clarificationQuestion,
      clarificationOptions: state.clarificationOptions,
      action,
      cartSummary: state.cartSummary,
      orderPreview: state.orderPreview,
      executionTrace: state.executionTrace,
      totalDurationMs: state.totalDurationMs,
      errors: state.errors
    };
  }

  private isCartIntent(query: string): boolean {
    const q = query.toLowerCase().trim();
    if (
      q.startsWith('add ') ||
      q.startsWith('put ') ||
      q.includes('add to cart') ||
      q.includes('add to bag') ||
      q.includes('add two') ||
      q.includes('add 2') ||
      q.includes('add 3') ||
      q.includes('add 4') ||
      q.includes('add 5') ||
      q.includes('remove') ||
      q.includes('change size') ||
      q.includes('change color') ||
      q.includes('show my cart') ||
      q.includes('show cart') ||
      q.includes('view cart') ||
      q.includes('my cart') ||
      q.includes('my bag') ||
      q.includes('clear cart') ||
      q.includes('empty cart') ||
      q.includes('prepare order') ||
      q.includes('prepare my order') ||
      q.includes('ready to checkout')
    ) {
      return true;
    }
    return false;
  }
}

export const shoppingAgentGraph = new ShoppingAgentGraph();
