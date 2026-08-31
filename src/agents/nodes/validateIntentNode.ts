import { ShoppingAgentState } from '../state/ShoppingAgentState';

export async function validateIntentNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();
  const intent = state.intent;

  let needsClarification = state.clarificationNeeded;
  let clarificationQuestion = state.clarificationQuestion;

  if (!intent) {
    needsClarification = true;
    clarificationQuestion = 'What specific items or style are you looking for today?';
  } else {
    // Check if query is extremely vague and has virtually no constraints
    const isVague =
      !intent.category &&
      intent.occasion.length === 0 &&
      intent.style.length === 0 &&
      intent.requirements.length === 0 &&
      intent.color.length === 0 &&
      !intent.maxPrice;

    if (isVague && (intent.confidence < 0.50 || /^(something|something good|i need something|show me something|show me stuff|find stuff|find something|anything)$/i.test(state.query.trim()))) {
      needsClarification = true;
      clarificationQuestion =
        'What type of product or occasion are you shopping for? (e.g., waterproof shoes, formal wedding blazer, smart watch)';
    }
  }

  const completedAt = Date.now();
  return {
    clarificationNeeded: needsClarification,
    clarificationQuestion,
    executionTrace: [
      ...state.executionTrace,
      {
        node: 'validateIntent',
        startedAt,
        completedAt,
        durationMs: completedAt - startedAt,
        details: { needsClarification, clarificationQuestion }
      }
    ]
  };
}
