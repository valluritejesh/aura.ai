import { ShoppingAgentState } from '../state/ShoppingAgentState';
import { shoppingIntentService } from '../../services/ai/ShoppingIntentService';
import { IntentToProductFilter } from '../../adapters/IntentToProductFilter';
import { ShoppingIntent } from '../../types/intent';
import { taxonomyNormalizer } from '../../services/taxonomy/TaxonomyNormalizer';
import { ExtractedEntitiesSummary, AgentUIAction } from '../../types/agent';
import { Product } from '../../types/product';

export async function understandIntentNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();
  const q = state.query.toLowerCase().trim();

  try {
    // 1. Contextual UI Actions (Studio, Product Selection)
    if (isStudioQuery(q)) {
      const targetProduct = resolveTargetProduct(state, 0);
      const action: AgentUIAction = {
        type: 'OPEN_STUDIO',
        targetProductId: targetProduct?.productId || targetProduct?.id,
        label: 'Open in Studio'
      };
      const completedAt = Date.now();
      return {
        selectedProduct: targetProduct,
        validInventoryProducts: targetProduct ? [targetProduct] : state.currentProducts || [],
        uiAction: action,
        executionTrace: [
          ...state.executionTrace,
          {
            node: 'understandIntent',
            startedAt,
            completedAt,
            durationMs: completedAt - startedAt,
            details: { action: 'OPEN_STUDIO', targetProductId: targetProduct?.productId }
          }
        ]
      };
    }

    if (isProductSelectionQuery(q)) {
      const index = resolveOrdinalIndex(q);
      const targetProduct = resolveTargetProduct(state, index);
      const action: AgentUIAction = {
        type: 'SELECT_PRODUCT',
        targetProductId: targetProduct?.productId || targetProduct?.id,
        label: 'Select Product'
      };
      const completedAt = Date.now();
      return {
        selectedProduct: targetProduct,
        validInventoryProducts: targetProduct ? [targetProduct] : state.currentProducts || [],
        uiAction: action,
        executionTrace: [
          ...state.executionTrace,
          {
            node: 'understandIntent',
            startedAt,
            completedAt,
            durationMs: completedAt - startedAt,
            details: { action: 'SELECT_PRODUCT', targetIndex: index, targetProductId: targetProduct?.productId }
          }
        ]
      };
    }

    // 2. Parse Raw Intent
    const rawResult = await shoppingIntentService.understandIntent(state.query);
    let finalIntent = taxonomyNormalizer.normalizeIntent(rawResult.intent);

    // 3. Conversational Memory: If there is previous session history and current query is a contextual follow-up
    if (state.sessionHistory && state.sessionHistory.length > 0) {
      const lastSession = state.sessionHistory[state.sessionHistory.length - 1];
      if (lastSession.intent) {
        finalIntent = taxonomyNormalizer.normalizeIntent(
          mergeConversationalIntent(lastSession.intent, finalIntent, state.query)
        );
      }
    }

    // 4. Extract Structured Entities Summary
    const extractedEntities = extractEntitiesSummary(finalIntent, state.query);

    const hardCriteria = IntentToProductFilter.convert(finalIntent);

    const completedAt = Date.now();
    return {
      intent: finalIntent,
      extractedEntities,
      hardFilterCriteria: hardCriteria,
      clarificationNeeded: finalIntent.clarificationNeeded || finalIntent.confidence < 0.40,
      clarificationQuestion: finalIntent.clarificationQuestion || undefined,
      executionTrace: [
        ...state.executionTrace,
        {
          node: 'understandIntent',
          startedAt,
          completedAt,
          durationMs: completedAt - startedAt,
          details: {
            confidence: finalIntent.confidence,
            category: finalIntent.category,
            requirements: finalIntent.requirements
          }
        }
      ]
    };
  } catch (err: any) {
    const completedAt = Date.now();
    return {
      errors: [...state.errors, `understandIntent error: ${err?.message || err}`],
      executionTrace: [
        ...state.executionTrace,
        {
          node: 'understandIntent',
          startedAt,
          completedAt,
          durationMs: completedAt - startedAt,
          details: { error: String(err) }
        }
      ]
    };
  }
}

function isStudioQuery(q: string): boolean {
  return (
    q.includes('try in studio') ||
    q.includes('open in studio') ||
    q.includes('try the first one in studio') ||
    q.includes('open the first one in studio') ||
    q.includes('try the first one') ||
    q.includes('show in studio') ||
    q.includes('view in 3d') ||
    q.includes('open studio')
  );
}

function isProductSelectionQuery(q: string): boolean {
  return (
    q.includes('show the second one') ||
    q.includes('show the 2nd one') ||
    q.includes('show the first one') ||
    q.includes('show the 1st one') ||
    q.includes('show the third one') ||
    q.includes('show the 3rd one') ||
    q.includes('show me the best option') ||
    q.includes('show the best option') ||
    q.includes('the best option') ||
    q.includes('the second one') ||
    q.includes('the first one')
  );
}

function resolveOrdinalIndex(q: string): number {
  if (q.includes('second') || q.includes('2nd')) return 1;
  if (q.includes('third') || q.includes('3rd')) return 2;
  if (q.includes('fourth') || q.includes('4th')) return 3;
  return 0; // Default to first / best
}

function resolveTargetProduct(state: ShoppingAgentState, index: number): Product | null {
  if (state.currentProducts && state.currentProducts.length > index) {
    return state.currentProducts[index];
  }
  if (state.selectedProduct) {
    return state.selectedProduct;
  }
  if (state.candidateProducts && state.candidateProducts.length > index) {
    return state.candidateProducts[index];
  }
  return null;
}

/**
 * Merges previous session intent with incremental follow-up intent.
 */
function mergeConversationalIntent(
  prev: ShoppingIntent,
  current: ShoppingIntent,
  rawQuery: string
): ShoppingIntent {
  const q = rawQuery.toLowerCase().trim();
  const words = q.split(/\s+/);
  const isShortRefinement = words.length <= 8 ||
    q.includes('only ') ||
    q.includes('make them') ||
    q.includes('cheaper') ||
    q.includes('lighter') ||
    q.includes('premium') ||
    q.includes('under ') ||
    q.includes('best option');

  if (!isShortRefinement && current.category && current.category !== prev.category) {
    return current; // Brand new categorical intent
  }

  // Handle color refinements (e.g. "only black", "make them black")
  let color = current.color.length > 0 ? current.color : prev.color;
  if (q.includes('only black') || q.includes('black') || q.includes('make them black')) {
    color = ['black'];
  } else if (q.includes('only blue') || q.includes('blue')) {
    color = ['blue'];
  } else if (q.includes('only white') || q.includes('white')) {
    color = ['white'];
  }

  // Handle requirements (e.g. "make them waterproof", "something lighter")
  const reqs = new Set([...prev.requirements, ...current.requirements]);
  const feats = new Set([...prev.features, ...current.features]);
  if (q.includes('waterproof')) {
    reqs.add('waterproof');
    feats.add('waterproof');
  }
  if (q.includes('lighter') || q.includes('lightweight')) {
    reqs.add('lightweight');
    feats.add('lightweight');
  }

  // Handle pricing & ranking (e.g. "show cheaper options", "under 8000")
  let minPrice = current.minPrice ?? prev.minPrice;
  let maxPrice = current.maxPrice ?? prev.maxPrice;
  if (q.includes('cheaper') || q.includes('more affordable')) {
    if (prev.maxPrice) {
      maxPrice = Math.round(prev.maxPrice * 0.8);
    } else {
      maxPrice = 6000;
    }
  }

  return {
    ...current,
    category: current.category || prev.category,
    subcategory: current.subcategory || prev.subcategory,
    brand: current.brand.length > 0 ? current.brand : prev.brand,
    occasion: Array.from(new Set([...prev.occasion, ...current.occasion])),
    style: Array.from(new Set([...prev.style, ...current.style])),
    requirements: Array.from(reqs),
    features: Array.from(feats),
    color,
    size: current.size.length > 0 ? current.size : prev.size,
    minPrice,
    maxPrice,
    rawQuery: `${prev.rawQuery} + ${current.rawQuery}`,
    confidence: Math.max(prev.confidence, current.confidence, 0.88)
  };
}

function extractEntitiesSummary(intent: ShoppingIntent, query: string): ExtractedEntitiesSummary {
  const q = query.toLowerCase();
  let destination: string | undefined;
  let weather: string | undefined;
  let useCase: string | undefined;

  if (q.includes('kashmir')) destination = 'Kashmir';
  else if (q.includes('goa')) destination = 'Goa';
  else if (q.includes('ladakh')) destination = 'Ladakh';
  else if (q.includes('mumbai')) destination = 'Mumbai';
  else if (q.includes('paris')) destination = 'Paris';

  if (q.includes('monsoon') || q.includes('rain')) weather = 'Rainy / Monsoon';
  else if (q.includes('winter') || q.includes('cold') || q.includes('kashmir')) weather = 'Cold / Winter';
  else if (q.includes('summer') || q.includes('beach') || q.includes('goa')) weather = 'Warm / Tropical';

  if (intent.occasion.includes('travel') || q.includes('trip') || q.includes('vacation')) useCase = 'Travel';
  else if (intent.occasion.includes('coastal wedding') || intent.occasion.includes('wedding')) useCase = 'Wedding';
  else if (intent.occasion.includes('office')) useCase = 'Work / Office';
  else if (intent.occasion.includes('fitness')) useCase = 'Fitness / Sport';

  return {
    destination,
    weather,
    budget: intent.maxPrice || undefined,
    useCase,
    category: intent.category || undefined,
    subcategory: intent.subcategory || undefined,
    style: intent.style.length > 0 ? intent.style : undefined,
    requirements: intent.requirements.length > 0 ? intent.requirements : undefined,
    color: intent.color.length > 0 ? intent.color : undefined,
    size: intent.size.length > 0 ? intent.size : undefined,
    gender: intent.gender || undefined
  };
}
