import { ShoppingAgentState } from '../state/ShoppingAgentState';
import { visualProductUnderstandingService } from '../../services/vision/VisualProductUnderstandingService';
import { IntentToProductFilter } from '../../adapters/IntentToProductFilter';
import { ShoppingIntent } from '../../types/intent';

export async function understandImageNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();

  try {
    if (!state.imageInput) {
      return {
        executionTrace: [
          ...state.executionTrace,
          {
            node: 'understandImage',
            startedAt,
            completedAt: Date.now(),
            durationMs: 0,
            details: { skipped: true }
          }
        ]
      };
    }

    const visualFeatures = await visualProductUnderstandingService.understandImage(state.imageInput);

    // Merge or synthesize intent
    let unifiedIntent: ShoppingIntent;

    if (state.intent) {
      // Multimodal mode: combine existing text intent with visual attributes
      unifiedIntent = {
        ...state.intent,
        category: state.intent.category || visualFeatures.category || null,
        // Keep subcategory only if explicitly specified in text intent
        subcategory: state.intent.subcategory || null,
        color: state.intent.color.length > 0 ? state.intent.color : (visualFeatures.colors || []),
        // Visual style/features serve as soft visual ranking signals
        style: Array.from(new Set([...state.intent.style, ...(visualFeatures.style || [])])),
        features: Array.from(new Set([...state.intent.features, ...(visualFeatures.visualFeatures || [])])),
        confidence: Math.max(state.intent.confidence, visualFeatures.confidence)
      };
    } else {
      // Image-only mode: synthesize intent strictly from visual features
      unifiedIntent = {
        category: visualFeatures.category || 'Shoes',
        subcategory: null,
        occasion: [],
        style: visualFeatures.style || [],
        requirements: [],
        color: visualFeatures.colors || [],
        size: [],
        minPrice: null,
        maxPrice: null,
        brand: [],
        material: visualFeatures.materialAppearance || [],
        features: visualFeatures.visualFeatures || [],
        gender: null,
        keywords: visualFeatures.silhouette || [],
        confidence: visualFeatures.confidence,
        rawQuery: visualFeatures.summaryDescription || 'Visual Product Search'
      };
    }

    const hardCriteria = IntentToProductFilter.convert(unifiedIntent);

    // For visual understanding, visual styles should not act as hard elimination filters
    // unless explicitly stated in the user's text query.
    if (!state.intent?.style || state.intent.style.length === 0) {
      delete hardCriteria.style;
    }

    const completedAt = Date.now();
    return {
      visualFeatures,
      intent: unifiedIntent,
      hardFilterCriteria: hardCriteria,
      executionTrace: [
        ...state.executionTrace,
        {
          node: 'understandImage',
          startedAt,
          completedAt,
          durationMs: completedAt - startedAt,
          details: {
            category: visualFeatures.category,
            colors: visualFeatures.colors,
            confidence: visualFeatures.confidence
          }
        }
      ]
    };
  } catch (err: any) {
    const completedAt = Date.now();
    return {
      errors: [...state.errors, `understandImage error: ${err?.message || err}`],
      executionTrace: [
        ...state.executionTrace,
        {
          node: 'understandImage',
          startedAt,
          completedAt,
          durationMs: completedAt - startedAt,
          details: { error: String(err) }
        }
      ]
    };
  }
}
