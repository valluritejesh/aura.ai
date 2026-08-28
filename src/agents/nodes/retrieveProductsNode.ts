import { ShoppingAgentState } from '../state/ShoppingAgentState';
import { productRepository } from '../../repositories/ProductRepository';
import { embeddingService } from '../../services/embedding/EmbeddingService';
import { vectorStore } from '../../services/vector/VectorStore';
import { hybridSearchEngine } from '../../services/search/HybridSearchEngine';

export async function retrieveProductsNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();

  try {
    await hybridSearchEngine.ensureCatalogIndexed();

    // Stage 1: Deterministic Hard Constraints Filter
    const hardCriteria = state.hardFilterCriteria || {};
    const candidateProducts = await productRepository.filter(hardCriteria);

    if (candidateProducts.length === 0) {
      const completedAt = Date.now();
      return {
        candidateProducts: [],
        retrievalScores: {
          semanticScores: new Map(),
          keywordScores: new Map()
        },
        executionTrace: [
          ...state.executionTrace,
          {
            node: 'retrieveProducts',
            startedAt,
            completedAt,
            durationMs: completedAt - startedAt,
            details: { candidatesFound: 0 }
          }
        ]
      };
    }

    const candidateIds = candidateProducts.map(p => p.productId || p.id!);
    const cleanQuery = state.query.trim();

    // 1. Semantic Vector Score (Restricted to candidate subset)
    const semanticScores = new Map<string, number>();
    if (cleanQuery) {
      try {
        const queryEmbedding = await embeddingService.generateQueryEmbedding(cleanQuery);
        const vectorMatches = await vectorStore.search(
          queryEmbedding,
          candidateProducts.length,
          candidateIds
        );
        for (const match of vectorMatches) {
          semanticScores.set(match.productId, match.score);
        }
      } catch (e) {
        console.warn('[retrieveProductsNode] Semantic vector search fallback triggered:', e);
      }
    }

    // 2. Keyword Relevance Score (BM25 token match approximation)
    const keywordScores = new Map<string, number>();
    const queryTokens = cleanQuery
      .toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(t => t.length > 1 && !['and', 'for', 'the', 'with', 'under', 'need', 'show', 'find'].includes(t));

    for (const product of candidateProducts) {
      const pId = product.productId || product.id!;
      let kwScore = 0.5;

      if (queryTokens.length > 0) {
        const docText = [
          product.name,
          product.brand,
          product.category,
          product.subcategory,
          product.description,
          product.material,
          ...(product.features || []),
          ...(product.tags || []),
          ...(product.occasion || []),
          ...(product.style || [])
        ]
          .join(' ')
          .toLowerCase();

        let matchedTokens = 0;
        for (const token of queryTokens) {
          if (docText.includes(token)) {
            matchedTokens++;
            if (product.name.toLowerCase().includes(token) || product.brand.toLowerCase().includes(token)) {
              kwScore += 0.25;
            }
          }
        }
        const tokenRatio = matchedTokens / queryTokens.length;
        kwScore = Math.min(1.0, kwScore * 0.5 + tokenRatio * 0.5);
      }

      keywordScores.set(pId, parseFloat(kwScore.toFixed(3)));
    }

    const completedAt = Date.now();
    return {
      candidateProducts,
      retrievalScores: {
        semanticScores,
        keywordScores
      },
      executionTrace: [
        ...state.executionTrace,
        {
          node: 'retrieveProducts',
          startedAt,
          completedAt,
          durationMs: completedAt - startedAt,
          details: { candidatesFound: candidateProducts.length }
        }
      ]
    };
  } catch (err: any) {
    const completedAt = Date.now();
    return {
      errors: [...state.errors, `retrieveProducts error: ${err?.message || err}`],
      executionTrace: [
        ...state.executionTrace,
        {
          node: 'retrieveProducts',
          startedAt,
          completedAt,
          durationMs: completedAt - startedAt,
          details: { error: String(err) }
        }
      ]
    };
  }
}
