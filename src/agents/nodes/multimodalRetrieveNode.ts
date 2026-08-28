import { ShoppingAgentState } from '../state/ShoppingAgentState';
import { multimodalSearchEngine } from '../../services/search/MultimodalSearchEngine';

export async function multimodalRetrieveNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();

  try {
    if (!state.visualFeatures) {
      return {
        executionTrace: [
          ...state.executionTrace,
          {
            node: 'multimodalRetrieve',
            startedAt,
            completedAt: Date.now(),
            durationMs: 0,
            details: { skipped: true }
          }
        ]
      };
    }

    const visualResults = await multimodalSearchEngine.search(state.visualFeatures, {
      intent: state.intent,
      hardFilterCriteria: state.hardFilterCriteria
    });

    const candidateProducts = visualResults.map(r => r.product);
    const visualScores = new Map<string, number>();
    const semanticScores = new Map<string, number>();
    const keywordScores = new Map<string, number>();

    for (const r of visualResults) {
      visualScores.set(r.productId, r.visualSimilarity);
      semanticScores.set(r.productId, r.semanticSimilarity);
      keywordScores.set(r.productId, r.keywordScore);
    }

    const completedAt = Date.now();
    return {
      candidateProducts,
      retrievalScores: {
        visualScores,
        semanticScores,
        keywordScores
      },
      executionTrace: [
        ...state.executionTrace,
        {
          node: 'multimodalRetrieve',
          startedAt,
          completedAt,
          durationMs: completedAt - startedAt,
          details: { candidatesFound: candidateProducts.length, topVisualScore: visualResults[0]?.visualSimilarity }
        }
      ]
    };
  } catch (err: any) {
    const completedAt = Date.now();
    return {
      errors: [...state.errors, `multimodalRetrieve error: ${err?.message || err}`],
      executionTrace: [
        ...state.executionTrace,
        {
          node: 'multimodalRetrieve',
          startedAt,
          completedAt,
          durationMs: completedAt - startedAt,
          details: { error: String(err) }
        }
      ]
    };
  }
}
