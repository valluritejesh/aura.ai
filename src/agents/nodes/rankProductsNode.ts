import { ShoppingAgentState } from '../state/ShoppingAgentState';
import { productRankingEngine } from '../../services/ranking/ProductRankingEngine';

export async function rankProductsNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();

  try {
    if (state.candidateProducts.length === 0) {
      const completedAt = Date.now();
      return {
        rankedProducts: [],
        executionTrace: [
          ...state.executionTrace,
          {
            node: 'rankProducts',
            startedAt,
            completedAt,
            durationMs: completedAt - startedAt,
            details: { rankedCount: 0 }
          }
        ]
      };
    }

    const ranked = productRankingEngine.rank(
      state.candidateProducts,
      state.retrievalScores,
      {
        intent: state.intent,
        query: state.query,
        enableDiversification: true
      }
    );

    const completedAt = Date.now();
    return {
      rankedProducts: ranked,
      executionTrace: [
        ...state.executionTrace,
        {
          node: 'rankProducts',
          startedAt,
          completedAt,
          durationMs: completedAt - startedAt,
          details: { rankedCount: ranked.length, topScore: ranked[0]?.finalScore }
        }
      ]
    };
  } catch (err: any) {
    const completedAt = Date.now();
    return {
      errors: [...state.errors, `rankProducts error: ${err?.message || err}`],
      executionTrace: [
        ...state.executionTrace,
        {
          node: 'rankProducts',
          startedAt,
          completedAt,
          durationMs: completedAt - startedAt,
          details: { error: String(err) }
        }
      ]
    };
  }
}
