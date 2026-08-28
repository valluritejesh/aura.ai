import { Product } from '../../types/product';
import { ShoppingIntent } from '../../types/intent';
import {
  HybridSearchResult,
  HybridSearchOptions
} from '../../types/search';
import { productRepository } from '../../repositories/ProductRepository';
import { IntentToProductFilter } from '../../adapters/IntentToProductFilter';
import { embeddingService } from '../embedding/EmbeddingService';
import { vectorStore } from '../vector/VectorStore';
import { productRankingEngine } from '../ranking/ProductRankingEngine';
import { personalizationEngine } from '../personalization/PersonalizationEngine';
import { userTasteProfileService } from '../profile/UserTasteProfileService';

export class HybridSearchEngine {
  private isIndexed = false;
  private indexingPromise: Promise<void> | null = null;

  /**
   * Initializes / indexes the product catalog into VectorStore once.
   */
  async ensureCatalogIndexed(products?: Product[]): Promise<void> {
    if (this.isIndexed) return;
    if (this.indexingPromise) return this.indexingPromise;

    this.indexingPromise = (async () => {
      const allProducts = products || (await productRepository.getAll());

      for (const p of allProducts) {
        const pId = p.productId || p.id!;
        if (!vectorStore.has(pId)) {
          const embedding = await embeddingService.generateProductEmbedding(p);
          await vectorStore.upsert(pId, embedding, {
            category: p.category,
            brand: p.brand,
            price: p.price
          });
        }
      }

      this.isIndexed = true;
      this.indexingPromise = null;
    })();

    return this.indexingPromise;
  }

  /**
   * Two-Stage Hybrid Product Search Pipeline with Personalization:
   * 1. Hard Filtering (Stage 1) -> Candidate Set
   * 2. Semantic & Keyword Retrieval Scores (Stage 2)
   * 3. Global Multi-Signal Ranking & Diversification (ProductRankingEngine)
   * 4. User Taste Profile Personalization Re-Ranking (PersonalizationEngine)
   */
  async search(
    query: string,
    options?: HybridSearchOptions
  ): Promise<HybridSearchResult[]> {
    await this.ensureCatalogIndexed();

    // ==========================================
    // STAGE 1: Hard Constraints Filtering
    // ==========================================
    const hardCriteria =
      options?.hardFilterCriteria ||
      (options?.intent ? IntentToProductFilter.convert(options.intent) : {});

    // Deterministic candidate set from ProductRepository (Strict Hard Filtering)
    const candidateProducts = await productRepository.filter(hardCriteria);

    if (candidateProducts.length === 0) {
      return [];
    }

    const candidateIds = candidateProducts.map(p => p.productId || p.id!);

    // ==========================================
    // STAGE 2: Semantic & Keyword Scoring
    // ==========================================
    const cleanQuery = query.trim();

    // 1. Semantic Similarity via Vector Store (Restricted to candidate subset)
    const semanticScoreMap = new Map<string, number>();
    if (cleanQuery) {
      try {
        const queryEmbedding = await embeddingService.generateQueryEmbedding(cleanQuery);
        const vectorMatches = await vectorStore.search(
          queryEmbedding,
          candidateProducts.length,
          candidateIds
        );
        for (const match of vectorMatches) {
          semanticScoreMap.set(match.productId, match.score);
        }
      } catch (e) {
        console.warn('[HybridSearchEngine] Semantic vector search fallback triggered:', e);
      }
    }

    // 2. Keyword Relevance Scoring (BM25 token match approximation)
    const keywordScoreMap = new Map<string, number>();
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

      keywordScoreMap.set(pId, parseFloat(kwScore.toFixed(3)));
    }

    // ==========================================
    // STAGE 3: Global Multi-Signal Ranking & Diversification
    // ==========================================
    const globallyRanked = productRankingEngine.rank(
      candidateProducts,
      {
        semanticScores: semanticScoreMap,
        keywordScores: keywordScoreMap
      },
      {
        intent: options?.intent,
        query: cleanQuery,
        enableDiversification: true
      }
    );

    // ==========================================
    // STAGE 4: Personalization Engine Re-Ranking
    // ==========================================
    const userProfile = userTasteProfileService.getProfile();
    const personalizedList = personalizationEngine.personalize(
      globallyRanked,
      userProfile,
      options?.intent
    );

    // Map into HybridSearchResult
    const results: HybridSearchResult[] = personalizedList.map(r => ({
      product: r.product,
      productId: r.productId,
      semanticScore: r.semanticScore,
      keywordScore: r.keywordScore,
      structuredMatchScore: r.structuredScore,
      hybridScore: r.finalScore,
      matchReasons: r.matchReasons,
      isSemanticMatch: r.semanticScore >= 0.75
    }));

    const topK = options?.topK || results.length;
    return results.slice(0, topK);
  }
}

export const hybridSearchEngine = new HybridSearchEngine();
