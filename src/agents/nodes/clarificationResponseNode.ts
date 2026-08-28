import { ShoppingAgentState } from '../state/ShoppingAgentState';

export async function clarificationResponseNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();

  const question =
    state.clarificationQuestion ||
    'Could you tell me a little more about what you are looking for? (e.g. category, preferred style, or budget)';

  const response = `I'd love to help you find the perfect match. ${question}`;

  const suggestedFollowUps = [
    'Waterproof shoes under ₹8,000',
    'Minimalist watches for formal events',
    'Lightweight travel backpacks',
    'Executive wool blazers'
  ];

  const completedAt = Date.now();
  return {
    response,
    suggestedFollowUps,
    candidateProducts: [],
    rankedProducts: [],
    validInventoryProducts: [],
    executionTrace: [
      ...state.executionTrace,
      {
        node: 'clarificationResponse',
        startedAt,
        completedAt,
        durationMs: completedAt - startedAt,
        details: { question, followUpsCount: suggestedFollowUps.length }
      }
    ]
  };
}
