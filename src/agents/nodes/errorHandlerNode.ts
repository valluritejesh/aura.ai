import { ShoppingAgentState } from '../state/ShoppingAgentState';

export async function errorHandlerNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();

  let response: string;
  let suggestedFollowUps: string[] = ['Discover Footwear', 'Explore Watches', 'New Arrivals', 'Clear Filters'];

  if (state.errors.length > 0) {
    const lastError = state.errors[state.errors.length - 1];
    if (lastError.includes('image') || lastError.includes('visual') || lastError.includes('MIME')) {
      response = `I couldn't process the uploaded image reference (${lastError}). You can try uploading a clear JPEG/PNG/WebP image or typing what you're looking for.`;
      suggestedFollowUps = ['Black sneakers', 'Waterproof jacket', 'Minimalist watch'];
    } else if (lastError.includes('SKU') || lastError.includes('variant') || lastError.includes('Cart')) {
      response = `I ran into an issue modifying your bag (${lastError}). Please select an available size or color in the Product Studio.`;
      suggestedFollowUps = ['View Cart', 'Explore Collections', 'Try in Studio'];
    } else {
      response = `I encountered an unexpected issue while processing your request: ${lastError}. Please try a different query or explore our verified catalog.`;
    }
  } else {
    response = `I encountered an unexpected issue while retrieving products. Please try refining your query or browsing our curated collections.`;
  }

  const completedAt = Date.now();
  return {
    response,
    suggestedFollowUps,
    executionTrace: [
      ...state.executionTrace,
      {
        node: 'errorHandler',
        startedAt,
        completedAt,
        durationMs: completedAt - startedAt,
        details: { errorsCount: state.errors.length, lastError: state.errors[state.errors.length - 1] }
      }
    ]
  };
}
