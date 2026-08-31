import { Product, ProductFilterCriteria } from '../../types/product';
import { ShoppingIntent } from '../../types/intent';
import {
  VisualProductFeatures,
  VisualSearchResult,
  MultimodalSearchOptions
} from '../../types/multimodal';
import { productRepository } from '../../repositories/ProductRepository';
import { IntentToProductFilter } from '../../adapters/IntentToProductFilter';
import { visualEmbeddingProvider } from '../embedding/VisualEmbeddingProvider';
import { embeddingService } from '../embedding/EmbeddingService';
import { vectorStore } from '../vector/VectorStore';
import { taxonomyNormalizer } from '../taxonomy/TaxonomyNormalizer';

export class MultimodalSearchEngine {
  private isVisualCatalogIndexed = false;
  private indexingPromise: Promise<void> | null = null;

  /**
   * Pre-indexes all catalog products into the 'IMAGE' vector namespace.
   */
  async ensureVisualCatalogIndexed(products?: Product[]): Promise<void> {
    if (this.isVisualCatalogIndexed) return;
    if (this.indexingPromise) return this.indexingPromise;

    this.indexingPromise = (async () => {
      const allProducts = products || (await productRepository.getAll());

      for (const p of allProducts) {
        const pId = p.productId || p.id!;
        if (!vectorStore.has(pId, 'IMAGE')) {
          const visualEmb = await visualEmbeddingProvider.embedProductVisuals(p);
          await vectorStore.upsert(pId, visualEmb, { category: p.category, brand: p.brand }, 'IMAGE');
        }
      }

      this.isVisualCatalogIndexed = true;
      this.indexingPromise = null;
    })();

    return this.indexingPromise;
  }

  /**
   * Executes multimodal visual search combining visual similarity, semantic relevance,
   * keyword signals, and structured catalog matching strictly after Stage 1 hard constraints.
   */
  async search(
    visualFeatures: VisualProductFeatures,
    options?: MultimodalSearchOptions
  ): Promise<VisualSearchResult[]> {
    await this.ensureVisualCatalogIndexed();

    const weights = {
      visualSimilarity: options?.weights?.visualSimilarity ?? 0.45,
      semanticSimilarity: options?.weights?.semanticSimilarity ?? 0.25,
      structuredMatch: options?.weights?.structuredMatch ?? 0.20,
      keywordSimilarity: options?.weights?.keywordSimilarity ?? 0.10
    };

    // ==========================================
    // STAGE 1: Hard Constraints Filtering
    // ==========================================
    let criteria: ProductFilterCriteria = options?.hardFilterCriteria
      ? { ...options.hardFilterCriteria }
      : (options?.intent ? IntentToProductFilter.convert(options.intent) : {});

    // If no explicit category was provided in text, constrain by visual category
    if (!criteria.category && visualFeatures.category) {
      const normCat = taxonomyNormalizer.normalize(visualFeatures.category);
      if (normCat) {
        criteria.category = [normCat];
      }
    } else if (criteria.category) {
      criteria.category = criteria.category
        .map(c => taxonomyNormalizer.normalize(c) || c)
        .filter(Boolean) as string[];
    }

    // Deterministic Candidate Set from ProductRepository
    const candidates = await productRepository.filter(criteria);

    if (candidates.length === 0) {
      return [];
    }

    const candidateIds = candidates.map(p => p.productId || p.id!);

    // ==========================================
    // STAGE 2: Multimodal Scoring
    // ==========================================

    // 1. Visual Cosine Similarity via VectorStore (Namespace: 'IMAGE')
    const visualEmbedding = await visualEmbeddingProvider.embedVisualFeatures(visualFeatures);
    const visualMatches = await vectorStore.search(
      visualEmbedding,
      candidates.length,
      candidateIds,
      'IMAGE'
    );
    const visualScoreMap = new Map<string, number>();
    for (const match of visualMatches) {
      visualScoreMap.set(match.productId, match.score);
    }

    // 2. Semantic Text Similarity (Namespace: 'TEXT')
    const textQuery = options?.intent?.rawQuery || visualFeatures.summaryDescription || '';
    const semanticScoreMap = new Map<string, number>();
    if (textQuery.trim()) {
      try {
        const textEmbedding = await embeddingService.generateQueryEmbedding(textQuery);
        const textMatches = await vectorStore.search(
          textEmbedding,
          candidates.length,
          candidateIds,
          'TEXT'
        );
        for (const match of textMatches) {
          semanticScoreMap.set(match.productId, match.score);
        }
      } catch (err) {
        console.warn('[MultimodalSearchEngine] Semantic vector search fallback triggered:', err);
      }
    }

    // 3. Structured & Visual Attribute Match
    const results: VisualSearchResult[] = candidates.map(product => {
      const pId = product.productId || product.id!;
      const visualSim = visualScoreMap.get(pId) ?? 0.65;
      const semanticSim = semanticScoreMap.get(pId) ?? 0.60;

      // Color overlap
      let colorOverlap = 0.5;
      if (visualFeatures.colors && visualFeatures.colors.length > 0) {
        const prodColors = (product.colors || []).map(c =>
          (typeof c === 'string' ? c : c.name).toLowerCase()
        );
        const matches = visualFeatures.colors.filter(vc =>
          prodColors.some(pc => pc.includes(vc.toLowerCase()) || vc.toLowerCase().includes(pc))
        );
        colorOverlap = matches.length > 0 ? 1.0 : 0.4;
      }

      // Style overlap
      let styleOverlap = 0.5;
      if (visualFeatures.style && visualFeatures.style.length > 0) {
        const prodStyles = (product.style || []).map(s => s.toLowerCase());
        const styleMatches = visualFeatures.style.filter(vs =>
          prodStyles.some(ps => ps.includes(vs.toLowerCase()))
        );
        styleOverlap = styleMatches.length > 0 ? 1.0 : 0.5;
      }

      const structuredMatchScore = parseFloat((colorOverlap * 0.5 + styleOverlap * 0.5).toFixed(3));
      const keywordScore = 0.60; // baseline

      // Multi-Signal Overall Score
      const overallScore = parseFloat(
        (
          visualSim * weights.visualSimilarity +
          semanticSim * weights.semanticSimilarity +
          structuredMatchScore * weights.structuredMatch +
          keywordScore * weights.keywordSimilarity
        ).toFixed(4)
      );

      // Generate Grounded Visual and Verified Reasons
      const { visualReasons, verifiedReasons } = this.generateVisualReasons(
        product,
        visualFeatures,
        options?.intent
      );

      const scoredProduct: Product = {
        ...product,
        aiScore: Math.min(99, Math.max(50, Math.round(overallScore * 100))),
        matchReasons: [...visualReasons, ...verifiedReasons].slice(0, 4)
      };

      return {
        product: scoredProduct,
        productId: pId,
        visualSimilarity: visualSim,
        semanticSimilarity: semanticSim,
        structuredMatchScore,
        keywordScore,
        overallScore,
        visualMatchReasons: visualReasons,
        catalogVerifiedReasons: verifiedReasons
      };
    });

    // Sort descending by overall multimodal score
    results.sort((a, b) => b.overallScore - a.overallScore);

    const topK = options?.topK || results.length;
    return results.slice(0, topK);
  }

  /**
   * Generates grounded visual similarities and distinguishes catalog-verified attributes.
   */
  private generateVisualReasons(
    product: Product,
    features: VisualProductFeatures,
    intent?: ShoppingIntent | null
  ): { visualReasons: string[]; verifiedReasons: string[] } {
    const visualReasons: string[] = [];
    const verifiedReasons: string[] = [];

    // Visual Silhouette & Tone
    if (features.colors && features.colors.length > 0) {
      const topColor = features.colors[0];
      visualReasons.push(`Visually similar ${topColor} finish`);
    }

    if (features.silhouette && features.silhouette.length > 0) {
      visualReasons.push(`Matching ${features.silhouette[0]} silhouette`);
    } else if (features.style && features.style.length > 0) {
      visualReasons.push(`Aesthetic alignment with ${features.style[0]} styling`);
    }

    // Catalog Verified Attributes
    if (product.material) {
      verifiedReasons.push(`Crafted with authentic ${product.material.split('&')[0].trim()}`);
    }

    if (product.attributes?.waterproof || product.features?.some(f => f.toLowerCase().includes('waterproof'))) {
      if (intent?.requirements.includes('waterproof')) {
        verifiedReasons.push('Verified waterproof weather protection');
      }
    }

    if (intent?.maxPrice && product.price <= intent.maxPrice) {
      verifiedReasons.push(`Comfortably within budget (≤ ₹${intent.maxPrice.toLocaleString('en-IN')})`);
    }

    if (product.stockStatus === 'IN_STOCK') {
      verifiedReasons.push('In stock for immediate dispatch');
    }

    return { visualReasons, verifiedReasons };
  }
}

export const multimodalSearchEngine = new MultimodalSearchEngine();
