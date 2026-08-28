import { ShoppingAgentState } from '../state/ShoppingAgentState';
import { shoppingResponseGenerator } from '../response/ShoppingResponseGenerator';

export async function generateResponseNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();

  const { response, followUps } = shoppingResponseGenerator.generate(state);

  const completedAt = Date.now();
  return {
    response,
    suggestedFollowUps: followUps,
    executionTrace: [
      ...state.executionTrace,
      {
        node: 'generateResponse',
        startedAt,
        completedAt,
        durationMs: completedAt - startedAt,
        details: { responseLength: response.length, followUpsCount: followUps.length }
      }
    ]
  };
}
