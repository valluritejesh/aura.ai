import { ShoppingAgentState } from '../state/ShoppingAgentState';

export async function noResultsResponseNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();
  const intent = state.intent;

  let details = '';
  if (intent?.brand && intent.brand.length > 0) {
    details += ` by ${intent.brand.join(', ')}`;
  }
  if (intent?.category) {
    details += ` in ${intent.category}`;
  }
  if (intent?.maxPrice) {
    details += ` under ₹${intent.maxPrice.toLocaleString('en-IN')}`;
  }
  if (intent?.color && intent.color.length > 0) {
    details += ` in ${intent.color.join('/')}`;
  }

  const response = `I couldn't find any products currently matching your exact criteria${details || ` for "${state.query}"`}. All explicit constraints were strictly checked against active catalog inventory.`;

  const suggestedFollowUps = [
    'Explore similar items from all designer brands',
    'Increase price range to see luxury options',
    'Show all available colorways'
  ];

  const completedAt = Date.now();
  return {
    response,
    suggestedFollowUps,
    validInventoryProducts: [],
    executionTrace: [
      ...state.executionTrace,
      {
        node: 'noResultsResponse',
        startedAt,
        completedAt,
        durationMs: completedAt - startedAt,
        details: { query: state.query, intentSummary: details }
      }
    ]
  };
}
