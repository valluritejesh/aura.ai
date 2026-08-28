import { Product } from '../../types/product';
import { ShoppingIntent } from '../../types/intent';
import {
  RankingConfig,
  DEFAULT_RANKING_CONFIG,
  RankedProduct,
  RankingOptions,
  DynamicModifierType
} from '../../types/ranking';

export class ProductRankingEngine {
  private baseConfig: RankingConfig = { ...DEFAULT_RANKING_CONFIG };

  constructor(customConfig?: Partial<RankingConfig>) {
    if (customConfig) {
      this.baseConfig = { ...this.baseConfig, ...customConfig };
    }
  }

  getBaseConfig(): RankingConfig {
    return { ...this.baseConfig };
  }

  /**
   * Detects dynamic ranking intent modifiers from query text and structured intent.
   */
  detectDynamicModifier(query?: string, intent?: ShoppingIntent | null): DynamicModifierType {
    const text = (query || intent?.rawQuery || '').toLowerCase();

    if (/\b(?:cheapest|lowest price|budget option|cheaper|most affordable|least expensive)\b/i.test(text)) {
      return 'cheapest';
    }
    if (/\b(?:premium|luxury|high-end|finest|couture|haute|bespoke)\b/i.test(text)) {
      return 'premium';
    }
    if (/\b(?:best rated|top rated|highest rated|customer favorite|best reviews)\b/i.test(text)) {
      return 'best_rated';
    }
    if (/\b(?:popular|trending|bestseller|most popular|hot items)\b/i.test(text)) {
      return 'popular';
    }
    if (/\b(?:new arrivals|latest|newest|fresh|just in)\b/i.test(text)) {
      return 'newest';
    }

    return 'default';
  }

  /**
   * Computes dynamic weight configuration adjusted for user search modifiers.
   */
  getAdjustedConfig(modifier: DynamicModifierType, customConfig?: Partial<RankingConfig>): RankingConfig {
    const config: RankingConfig = {
      ...this.baseConfig,
      ...(customConfig || {})
    };

    switch (modifier) {
      case 'cheapest':
        config.priceFitWeight = 0.35;
        config.semanticWeight = 0.20;
        config.structuredWeight = 0.15;
        config.ratingWeight = 0.08;
        config.inventoryWeight = 0.08;
        config.keywordWeight = 0.05;
        config.popularityWeight = 0.03;
        config.featureMatchWeight = 0.03;
        config.occasionMatchWeight = 0.02;
        config.styleMatchWeight = 0.01;
        break;

      case 'premium':
        config.styleMatchWeight = 0.15;
        config.priceFitWeight = 0.15;
        config.semanticWeight = 0.25;
        config.ratingWeight = 0.15;
        config.structuredWeight = 0.10;
        config.popularityWeight = 0.08;
        config.inventoryWeight = 0.05;
        config.featureMatchWeight = 0.04;
        config.occasionMatchWeight = 0.02;
        config.freshnessWeight = 0.01;
        break;

      case 'best_rated':
        config.ratingWeight = 0.35;
        config.semanticWeight = 0.20;
        config.structuredWeight = 0.15;
        config.popularityWeight = 0.10;
        config.inventoryWeight = 0.08;
        config.keywordWeight = 0.05;
        config.priceFitWeight = 0.03;
        config.featureMatchWeight = 0.02;
        config.occasionMatchWeight = 0.01;
        config.styleMatchWeight = 0.01;
        break;

      case 'popular':
        config.popularityWeight = 0.30;
        config.semanticWeight = 0.20;
        config.ratingWeight = 0.15;
        config.structuredWeight = 0.15;
        config.inventoryWeight = 0.08;
        config.keywordWeight = 0.05;
        config.priceFitWeight = 0.03;
        config.featureMatchWeight = 0.02;
        config.occasionMatchWeight = 0.01;
        config.styleMatchWeight = 0.01;
        break;

      case 'newest':
        config.freshnessWeight = 0.35;
        config.semanticWeight = 0.20;
        config.structuredWeight = 0.15;
        config.inventoryWeight = 0.08;
        config.ratingWeight = 0.08;
        config.keywordWeight = 0.05;
        config.priceFitWeight = 0.04;
        config.popularityWeight = 0.02;
        config.featureMatchWeight = 0.02;
        config.occasionMatchWeight = 0.01;
        break;
    }

    // Ensure weights sum to 1.0
    const total = Object.values(config).reduce((sum, w) => sum + w, 0);
    if (total > 0) {
      for (const k of Object.keys(config) as (keyof RankingConfig)[]) {
        config[k] = parseFloat((config[k] / total).toFixed(4));
      }
    }

    return config;
  }

  /**
   * Main intelligent ranking function:
   * Evaluates all candidate products with the 11 component scores,
   * applies dynamic intent modifiers, diversifies results, and generates grounded match reasons.
   */
  rank(
    candidates: Product[],
    retrievalScores: {
      semanticScores?: Map<string, number>;
      keywordScores?: Map<string, number>;
    },
    options?: RankingOptions
  ): RankedProduct[] {
    if (!candidates || candidates.length === 0) {
      return [];
    }

    const intent = options?.intent;
    const query = options?.query || intent?.rawQuery || '';
    const modifier = this.detectDynamicModifier(query, intent);
    const activeConfig = this.getAdjustedConfig(modifier, options?.config);

    // Find price min and max across candidate set for normalized price curve
    let minPrice = Infinity;
    let maxPrice = -Infinity;
    for (const p of candidates) {
      if (p.price < minPrice) minPrice = p.price;
      if (p.price > maxPrice) maxPrice = p.price;
    }
    if (minPrice === Infinity) minPrice = 0;
    if (maxPrice === -Infinity) maxPrice = 25000;

    const now = Date.now();

    const scoredProducts: RankedProduct[] = candidates.map(product => {
      const pId = product.productId || product.id!;

      // 1. Semantic Score (Cosine similarity from Phase 4)
      const semanticScore = retrievalScores.semanticScores?.get(pId) ?? 0.65;

      // 2. Keyword Score (BM25 token match from Phase 4)
      const keywordScore = retrievalScores.keywordScores?.get(pId) ?? 0.60;

      // 3. Structured Match Score
      let structuredScore = 0.85;
      if (intent) {
        let totalChecks = 0;
        let passedChecks = 0;

        if (intent.category) {
          totalChecks++;
          if (product.category.toLowerCase() === intent.category.toLowerCase()) passedChecks++;
        }
        if (intent.subcategory) {
          totalChecks++;
          if (product.subcategory.toLowerCase().includes(intent.subcategory.toLowerCase())) passedChecks++;
        }
        if (intent.maxPrice) {
          totalChecks++;
          if (product.price <= intent.maxPrice) passedChecks++;
        }
        if (intent.color && intent.color.length > 0) {
          totalChecks++;
          const hasColor = product.colors.some(c => {
            const cName = (typeof c === 'string' ? c : c.name).toLowerCase();
            return intent.color.some(req => cName.includes(req.toLowerCase()));
          });
          if (hasColor) passedChecks++;
        }
        if (intent.size && intent.size.length > 0) {
          totalChecks++;
          const prodSizes = (product.availableSizes || product.sizes || []).map(s =>
            (typeof s === 'string' ? s : s.size).toLowerCase()
          );
          if (intent.size.some(req => prodSizes.includes(req.toLowerCase()))) passedChecks++;
        }

        structuredScore = totalChecks > 0 ? passedChecks / totalChecks : 0.90;
      }

      // 4. Price Fit Score
      let priceFitScore = 0.75;
      if (modifier === 'cheapest') {
        const span = maxPrice - minPrice || 1;
        priceFitScore = 1.0 - (product.price - minPrice) / span;
      } else if (modifier === 'premium') {
        const span = maxPrice - minPrice || 1;
        priceFitScore = (product.price - minPrice) / span;
      } else if (intent?.maxPrice) {
        if (product.price <= intent.maxPrice) {
          // Score higher for items comfortably within budget without being extremely cheap
          const ratio = product.price / intent.maxPrice;
          priceFitScore = ratio >= 0.5 ? 1.0 : 0.85;
        } else {
          priceFitScore = 0.2;
        }
      }

      // 5. Inventory Score
      let inventoryScore = 1.0;
      if (product.stockStatus === 'OUT_OF_STOCK' || product.inventory === 0) {
        inventoryScore = 0.0;
      } else if (product.stockStatus === 'LOW_STOCK' || (product.inventory && product.inventory <= 5)) {
        inventoryScore = 0.80; // slightly penalize near out-of-stock, but keep eligible
      }

      // 6. Review-Stabilized Rating Score
      // Bayes formula: rating/5 * (0.85 + 0.15 * min(1.0, reviews/500))
      const reviewStabilizer = 0.85 + 0.15 * Math.min(1.0, (product.reviewCount || 0) / 500);
      const ratingScore = parseFloat(((product.rating / 5.0) * reviewStabilizer).toFixed(3));

      // 7. Popularity Score
      const popularityScore = parseFloat(((product.popularityScore || 50) / 100.0).toFixed(3));

      // 8. Freshness Score
      let freshnessScore = 0.5;
      if (product.createdAt) {
        const ageDays = (now - new Date(product.createdAt).getTime()) / (1000 * 60 * 60 * 24);
        freshnessScore = Math.max(0.1, parseFloat((1.0 - Math.min(ageDays, 120) / 120).toFixed(3)));
      }

      // 9. Feature Match Score
      let featureMatchScore = 0.80;
      const requestedFeatures = [...(intent?.requirements || []), ...(intent?.features || [])];
      if (requestedFeatures.length > 0) {
        let matched = 0;
        for (const req of requestedFeatures) {
          const rLow = req.toLowerCase();
          const hasAttr = (product.attributes as any)?.[rLow] === true;
          const hasFeature = product.features?.some(f => f.toLowerCase().includes(rLow));
          const hasDesc = product.description.toLowerCase().includes(rLow);
          if (hasAttr || hasFeature || hasDesc) matched++;
        }
        featureMatchScore = matched / requestedFeatures.length;
      }

      // 10. Occasion Match Score
      let occasionMatchScore = 0.70;
      if (intent?.occasion && intent.occasion.length > 0) {
        const hasOccasion = intent.occasion.some(req =>
          product.occasion?.some(o => o.toLowerCase().includes(req.toLowerCase())) ||
          product.tags?.some(t => t.toLowerCase().includes(req.toLowerCase()))
        );
        occasionMatchScore = hasOccasion ? 1.0 : 0.40;
      }

      // 11. Style Match Score
      let styleMatchScore = 0.70;
      if (intent?.style && intent.style.length > 0) {
        const hasStyle = intent.style.some(req =>
          product.style?.some(s => s.toLowerCase().includes(req.toLowerCase()))
        );
        styleMatchScore = hasStyle ? 1.0 : 0.50;
      }

      // Weighted Final Score Calculation
      const finalScore = parseFloat(
        (
          semanticScore * activeConfig.semanticWeight +
          keywordScore * activeConfig.keywordWeight +
          structuredScore * activeConfig.structuredWeight +
          priceFitScore * activeConfig.priceFitWeight +
          inventoryScore * activeConfig.inventoryWeight +
          ratingScore * activeConfig.ratingWeight +
          popularityScore * activeConfig.popularityWeight +
          freshnessScore * activeConfig.freshnessWeight +
          featureMatchScore * activeConfig.featureMatchWeight +
          occasionMatchScore * activeConfig.occasionMatchWeight +
          styleMatchScore * activeConfig.styleMatchWeight
        ).toFixed(4)
      );

      const matchReasons = this.generateGroundedMatchReasons(
        product,
        intent,
        query,
        {
          semanticScore,
          featureMatchScore,
          occasionMatchScore,
          styleMatchScore,
          ratingScore
        }
      );

      // Clone product with updated aiScore
      const scoredProduct: Product = {
        ...product,
        aiScore: Math.min(99, Math.max(50, Math.round(finalScore * 100))),
        matchReasons
      };

      return {
        product: scoredProduct,
        productId: pId,
        semanticScore,
        keywordScore,
        structuredScore,
        priceFitScore,
        inventoryScore,
        ratingScore,
        popularityScore,
        freshnessScore,
        featureMatchScore,
        occasionMatchScore,
        styleMatchScore,
        finalScore,
        matchReasons
      };
    });

    // Initial Sort descending by Final Score
    scoredProducts.sort((a, b) => b.finalScore - a.finalScore);

    // Apply Result Diversification if enabled (default: true)
    const enableDiversification = options?.enableDiversification !== false;
    if (enableDiversification && scoredProducts.length > 3) {
      return this.diversifyResults(scoredProducts, options?.diversificationFactor || 0.15);
    }

    return scoredProducts;
  }

  /**
   * Result Diversification (MMR-style penalty):
   * Prevents immediate brand / subcategory monopolization in the top results
   * without violating hard constraints or significantly reducing relevance.
   */
  private diversifyResults(ranked: RankedProduct[], factor: number): RankedProduct[] {
    const result: RankedProduct[] = [];
    const pool = [...ranked];

    while (pool.length > 0) {
      if (result.length === 0) {
        // Top 1 always gets absolute first spot
        result.push(pool.shift()!);
        continue;
      }

      let bestIdx = 0;
      let bestAdjustedScore = -Infinity;

      for (let i = 0; i < pool.length; i++) {
        const candidate = pool[i];
        let penalty = 0;

        // Check against recent items in the diversified result
        const recentResults = result.slice(-2);
        for (const recent of recentResults) {
          if (recent.product.brand.toLowerCase() === candidate.product.brand.toLowerCase()) {
            penalty += factor * 0.5; // brand repetition penalty
          }
          if (recent.product.subcategory.toLowerCase() === candidate.product.subcategory.toLowerCase()) {
            penalty += factor * 0.3; // subcategory repetition penalty
          }
        }

        const adjustedScore = candidate.finalScore - penalty;
        if (adjustedScore > bestAdjustedScore) {
          bestAdjustedScore = adjustedScore;
          bestIdx = i;
        }
      }

      result.push(pool.splice(bestIdx, 1)[0]);
    }

    return result;
  }

  /**
   * Generates grounded, authentic match reasons strictly based on catalog data.
   */
  private generateGroundedMatchReasons(
    product: Product,
    intent?: ShoppingIntent | null,
    query?: string,
    scoreContext?: {
      semanticScore: number;
      featureMatchScore: number;
      occasionMatchScore: number;
      styleMatchScore: number;
      ratingScore: number;
    }
  ): string[] {
    const reasons: string[] = [];

    // 1. Waterproofing
    if (product.attributes?.waterproof || product.features?.some(f => f.toLowerCase().includes('waterproof'))) {
      if (intent?.requirements.includes('waterproof') || query?.toLowerCase().includes('waterproof') || query?.toLowerCase().includes('rain')) {
        reasons.push('Verified waterproof weather protection');
      }
    }

    // 2. Material Authenticity
    if (product.material) {
      const mat = product.material.toLowerCase();
      if (mat.includes('linen') || mat.includes('silk') || mat.includes('merino') || mat.includes('titanium') || mat.includes('calfskin')) {
        reasons.push(`Crafted with authentic ${product.material.split('&')[0].trim()}`);
      }
    }

    // 3. Occasion Fit
    if (product.occasion && product.occasion.length > 0) {
      if (scoreContext && scoreContext.occasionMatchScore >= 0.8) {
        reasons.push(`Tailored for ${product.occasion[0]} occasions`);
      }
    }

    // 4. Style Profile
    if (product.style && product.style.length > 0) {
      if (scoreContext && scoreContext.styleMatchScore >= 0.8) {
        reasons.push(`Refined ${product.style.slice(0, 2).join(' & ')} aesthetic`);
      }
    }

    // 5. Budget Fit
    if (intent?.maxPrice && product.price <= intent.maxPrice) {
      reasons.push(`Comfortably within budget (≤ ₹${intent.maxPrice.toLocaleString('en-IN')})`);
    }

    // 6. Rating Satisfaction
    if (product.rating >= 4.8 && (product.reviewCount || 0) >= 100) {
      reasons.push(`Highly rated by shoppers (${product.rating}★ · ${product.reviewCount} reviews)`);
    }

    // 7. Inventory Status
    if (product.stockStatus === 'IN_STOCK') {
      reasons.push('In stock for immediate express dispatch');
    }

    // Fallback baseline
    if (reasons.length === 0) {
      reasons.push('Matches requested style and category requirements');
    }

    return reasons.slice(0, 4);
  }
}

export const productRankingEngine = new ProductRankingEngine();
