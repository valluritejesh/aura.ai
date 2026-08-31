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

    // Check for active intent or previous conversational session context
    let baseIntent = state.intent;
    if (!baseIntent && state.sessionHistory && state.sessionHistory.length > 0) {
      for (let i = state.sessionHistory.length - 1; i >= 0; i--) {
        if (state.sessionHistory[i].intent) {
          baseIntent = state.sessionHistory[i].intent;
          break;
        }
      }
    }

    // Merge or synthesize intent
    let unifiedIntent: ShoppingIntent;

    if (baseIntent) {
      // Multimodal mode: combine existing text intent (budget, occasion, weather, requirements) with visual attributes
      unifiedIntent = {
        ...baseIntent,
        category: visualFeatures.category || baseIntent.category || 'Fashion',
        // Keep subcategory only if explicitly specified in text intent
        subcategory: baseIntent.subcategory || null,
        occasion: baseIntent.occasion || [],
        requirements: baseIntent.requirements || [],
        minPrice: baseIntent.minPrice ?? null,
        maxPrice: baseIntent.maxPrice ?? null,
        color: baseIntent.color && baseIntent.color.length > 0 ? baseIntent.color : (visualFeatures.colors || []),
        // Visual style/features serve as soft visual ranking signals
        style: Array.from(new Set([...(baseIntent.style || []), ...(visualFeatures.style || [])])),
        features: Array.from(new Set([...(baseIntent.features || []), ...(visualFeatures.visualFeatures || [])])),
        confidence: Math.max(baseIntent.confidence || 0.85, visualFeatures.confidence || 0.94),
        rawQuery: state.query?.trim() || baseIntent.rawQuery || visualFeatures.summaryDescription || 'Multimodal Discovery',
        explanation: `${visualFeatures.category} piece ${baseIntent.maxPrice ? `under ₹${baseIntent.maxPrice.toLocaleString('en-IN')}` : ''} matching uploaded visual reference`
      };
    } else {
      // Image-only mode: synthesize intent strictly from visual features
      unifiedIntent = {
        category: visualFeatures.category || 'Fashion',
        subcategory: visualFeatures.subcategory || null,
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
        rawQuery: state.query?.trim() || visualFeatures.summaryDescription || 'Visual Product Search',
        explanation: visualFeatures.summaryDescription || `Visually similar items in ${visualFeatures.category}`
      };
    }

    const hardCriteria = IntentToProductFilter.convert(unifiedIntent);

    // For visual understanding, visual styles should not act as hard elimination filters
    // unless explicitly stated in the user's text query.
    if (!state.intent?.style || state.intent.style.length === 0) {
      delete hardCriteria.style;
    }

    const extractedEntities = {
      destination: (baseIntent as any)?.destination || (baseIntent?.explanation?.match(/in ([A-Za-z]+)/i)?.[1]),
      weather: (baseIntent as any)?.weather || (baseIntent?.requirements?.includes('waterproof') ? 'Cold / Wet' : undefined),
      budget: unifiedIntent.maxPrice || undefined,
      useCase: baseIntent?.occasion?.[0] ? `${baseIntent.occasion[0].charAt(0).toUpperCase() + baseIntent.occasion[0].slice(1)}` : undefined,
      category: unifiedIntent.category || undefined,
      style: unifiedIntent.style,
      requirements: unifiedIntent.requirements
    };

    const completedAt = Date.now();
    return {
      visualFeatures,
      intent: unifiedIntent,
      hardFilterCriteria: hardCriteria,
      extractedEntities,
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
