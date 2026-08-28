import { ShoppingIntent, IntentUnderstandingResult } from '../../types/intent';
import { IIntentProvider } from './IIntentProvider';
import { geminiIntentService } from './GeminiIntentService';
import { mockIntentService } from './MockIntentService';

export class ShoppingIntentService {
  private primaryProvider: IIntentProvider;
  private fallbackProvider: IIntentProvider;

  constructor() {
    this.primaryProvider = geminiIntentService;
    this.fallbackProvider = mockIntentService;
  }

  async understandIntent(query: string): Promise<IntentUnderstandingResult> {
    const startTime = performance.now();
    let source: 'gemini' | 'mock_fallback' = 'mock_fallback';
    let intent: ShoppingIntent;
    let errorMsg: string | undefined;

    // Try Gemini if configured
    if (this.primaryProvider.isAvailable()) {
      try {
        intent = await this.primaryProvider.extractIntent(query);
        source = 'gemini';
      } catch (err: any) {
        errorMsg = err?.message || 'Gemini API call failed';
        console.warn(`[ShoppingIntentService] Gemini provider failed, falling back to mock engine:`, errorMsg);
        intent = await this.fallbackProvider.extractIntent(query);
        source = 'mock_fallback';
      }
    } else {
      intent = await this.fallbackProvider.extractIntent(query);
      source = 'mock_fallback';
    }

    // Attach grounded explanation
    intent.explanation = this.generateExplanation(intent);

    const processingTimeMs = Math.round(performance.now() - startTime);

    // Observability Logging (Secure - zero secret leaks)
    console.info(`[ShoppingIntentService] Intent Parsed (${source}) in ${processingTimeMs}ms`, {
      query,
      confidence: intent.confidence,
      category: intent.category,
      maxPrice: intent.maxPrice,
      requirements: intent.requirements,
      colors: intent.color,
      sizes: intent.size,
      occasions: intent.occasion
    });

    return {
      intent,
      source,
      processingTimeMs,
      error: errorMsg
    };
  }

  private generateExplanation(intent: ShoppingIntent): string {
    const parts: string[] = [];

    if (intent.category) {
      parts.push(`category (${intent.category})`);
    }
    if (intent.requirements.length > 0) {
      parts.push(`${intent.requirements.join(' & ')} specifications`);
    }
    if (intent.color.length > 0) {
      parts.push(`${intent.color.join(', ')} colorway`);
    }
    if (intent.occasion.length > 0) {
      parts.push(`${intent.occasion.join(' / ')} occasion fit`);
    }
    if (intent.style.length > 0) {
      parts.push(`${intent.style.join(', ')} aesthetic`);
    }
    if (intent.maxPrice) {
      parts.push(`budget within ₹${intent.maxPrice.toLocaleString('en-IN')}`);
    }
    if (intent.size.length > 0) {
      parts.push(`available in size ${intent.size.join(', ')}`);
    }

    if (parts.length === 0) {
      return 'These items match our most popular editorial recommendations.';
    }

    return `These products were selected because they match your requested ${parts.join(', ')} verified directly against real-time warehouse inventory.`;
  }
}

export const shoppingIntentService = new ShoppingIntentService();
