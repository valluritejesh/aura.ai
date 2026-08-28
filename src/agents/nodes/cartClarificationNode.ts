import { ShoppingAgentState } from '../state/ShoppingAgentState';

export async function cartClarificationNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();
  const question = state.clarificationQuestion || 'Which size or variant would you like to add to your bag?';

  const completedAt = Date.now();
  return {
    response: question,
    executionTrace: [
      ...state.executionTrace,
      {
        node: 'cartClarification',
        startedAt,
        completedAt,
        durationMs: completedAt - startedAt,
        details: { question, suggestions: state.suggestedFollowUps }
      }
    ]
  };
}
