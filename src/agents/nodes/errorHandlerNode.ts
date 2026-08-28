import { ShoppingAgentState } from '../state/ShoppingAgentState';

export async function errorHandlerNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();

  const response = `I encountered an unexpected issue while retrieving products. Please try refining your query or browsing our curated collections.`;

  const completedAt = Date.now();
  return {
    response,
    suggestedFollowUps: ['Browse all shoes', 'Browse watches', 'Explore new arrivals'],
    executionTrace: [
      ...state.executionTrace,
      {
        node: 'errorHandler',
        startedAt,
        completedAt,
        durationMs: completedAt - startedAt,
        details: { errorsCount: state.errors.length }
      }
    ]
  };
}
