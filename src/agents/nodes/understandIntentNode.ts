import { ShoppingAgentState } from '../state/ShoppingAgentState';
import { shoppingIntentService } from '../../services/ai/ShoppingIntentService';
import { IntentToProductFilter } from '../../adapters/IntentToProductFilter';
import { ShoppingIntent } from '../../types/intent';

export async function understandIntentNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();

  try {
    const rawResult = await shoppingIntentService.understandIntent(state.query);
    let finalIntent = rawResult.intent;

    // Conversational Memory: If there is previous session history and current query is short/incremental
    if (state.sessionHistory && state.sessionHistory.length > 0) {
      const lastSession = state.sessionHistory[state.sessionHistory.length - 1];
      if (lastSession.intent) {
        finalIntent = mergeConversationalIntent(lastSession.intent, finalIntent, state.query);
      }
    }

    const hardCriteria = IntentToProductFilter.convert(finalIntent);

    const completedAt = Date.now();
    return {
      intent: finalIntent,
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

/**
 * Merges previous session intent with incremental follow-up intent.
 * Example: Turn 1: "shoes for travel" + Turn 2: "black" -> category: Shoes, occasion: [travel], color: [black].
 */
function mergeConversationalIntent(
  prev: ShoppingIntent,
  current: ShoppingIntent,
  rawQuery: string
): ShoppingIntent {
  const isShortRefinement = rawQuery.trim().split(/\s+/).length <= 4;
  if (!isShortRefinement) {
    return current; // user entered a brand new complete request
  }

  const merged: ShoppingIntent = {
    ...current,
    category: current.category || prev.category,
    subcategory: current.subcategory || prev.subcategory,
    brand: current.brand.length > 0 ? current.brand : prev.brand,
    occasion: Array.from(new Set([...prev.occasion, ...current.occasion])),
    style: Array.from(new Set([...prev.style, ...current.style])),
    requirements: Array.from(new Set([...prev.requirements, ...current.requirements])),
    features: Array.from(new Set([...prev.features, ...current.features])),
    color: current.color.length > 0 ? current.color : prev.color,
    size: current.size.length > 0 ? current.size : prev.size,
    minPrice: current.minPrice ?? prev.minPrice,
    maxPrice: current.maxPrice ?? prev.maxPrice,
    rawQuery: `${prev.rawQuery} + ${current.rawQuery}`,
    confidence: Math.max(prev.confidence, current.confidence, 0.85)
  };

  return merged;
}
