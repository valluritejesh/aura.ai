import { Product } from '../../types/product';
import { ShoppingIntent } from '../../types/intent';
import { UserTasteProfile } from '../../types/userProfile';
import { RankedProduct } from '../../types/ranking';
import { userTasteProfileService } from '../profile/UserTasteProfileService';

export interface PersonalizedRankedProduct extends RankedProduct {
  personalizationScore: number;
  personalizedScore: number;
  personalizationReasons: string[];
}

export class PersonalizationEngine {
  /**
   * Evaluates the candidate product against the UserTasteProfile
   * to calculate an affinity score in [0.0, 1.0].
   */
  calculatePersonalizationScore(product: Product, profile: UserTasteProfile): {
    score: number;
    reasons: string[];
  } {
    if (profile.totalInteractions === 0) {
      return { score: 0.5, reasons: [] };
    }

    const reasons: string[] = [];

    // 1. Category Affinity (Weight: 0.25)
    const catAffinity = profile.preferredCategories[product.category] || 0.0;
    if (catAffinity >= 0.7) {
      reasons.push(`Aligned with your interest in ${product.category}`);
    }

    // 2. Style Affinity (Weight: 0.20)
    let styleAffinity = 0.0;
    let topMatchedStyle = '';
    if (product.style) {
      for (const s of product.style) {
        const sLow = s.toLowerCase();
        const aff = profile.preferredStyles[sLow] || 0.0;
        if (aff > styleAffinity) {
          styleAffinity = aff;
          topMatchedStyle = s;
        }
      }
    }
    if (styleAffinity >= 0.6) {
      reasons.push(`Matches your preferred ${topMatchedStyle} aesthetic`);
    }

    // 3. Brand Affinity (Weight: 0.15)
    const brandAffinity = profile.preferredBrands[product.brand] || 0.0;
    if (brandAffinity >= 0.7) {
      reasons.push(`From ${product.brand}, a brand you frequently explore`);
    }

    // 4. Color Affinity (Weight: 0.10)
    let colorAffinity = 0.0;
    if (product.colors) {
      for (const c of product.colors) {
        const cName = (typeof c === 'string' ? c : c.name).toLowerCase();
        for (const [prefCol, aff] of Object.entries(profile.preferredColors)) {
          if (cName.includes(prefCol) && aff > colorAffinity) {
            colorAffinity = aff;
          }
        }
      }
    }

    // 5. Occasion Affinity (Weight: 0.10)
    let occasionAffinity = 0.0;
    if (product.occasion) {
      for (const o of product.occasion) {
        const oLow = o.toLowerCase();
        const aff = profile.preferredOccasions[oLow] || 0.0;
        if (aff > occasionAffinity) {
          occasionAffinity = aff;
        }
      }
    }

    // 6. Price Affinity (Weight: 0.10)
    let priceAffinity = 0.5;
    if (profile.typicalPrice > 0) {
      const priceDiff = Math.abs(product.price - profile.typicalPrice);
      const span = Math.max(profile.typicalPrice, 10000);
      priceAffinity = Math.max(0.1, 1.0 - priceDiff / span);
    }

    // 7. Material Affinity (Weight: 0.05)
    let materialAffinity = 0.0;
    if (product.material) {
      const mLow = product.material.toLowerCase();
      for (const [prefMat, aff] of Object.entries(profile.preferredMaterials)) {
        if (mLow.includes(prefMat) && aff > materialAffinity) {
          materialAffinity = aff;
        }
      }
    }

    // 8. Subcategory Affinity (Weight: 0.05)
    const subcatAffinity = profile.preferredSubcategories[product.subcategory] || 0.0;

    // Negative Penalty
    let negativePenalty = 0.0;
    if (profile.negativePreferences[product.category]) {
      negativePenalty += profile.negativePreferences[product.category] * 0.25;
    }

    // Weighted composite personalization score
    const rawScore =
      catAffinity * 0.25 +
      styleAffinity * 0.20 +
      brandAffinity * 0.15 +
      colorAffinity * 0.10 +
      occasionAffinity * 0.10 +
      priceAffinity * 0.10 +
      materialAffinity * 0.05 +
      subcatAffinity * 0.05 -
      negativePenalty;

    const normalizedScore = parseFloat(Math.min(1.0, Math.max(0.0, rawScore)).toFixed(4));
    return { score: normalizedScore, reasons };
  }

  /**
   * Applies personalized reranking over the globally ranked candidate list.
   * Seamlessly blends global ranking with personalization using cold-start confidence scaling.
   */
  personalize(
    rankedList: RankedProduct[],
    profile: UserTasteProfile,
    intent?: ShoppingIntent | null
  ): PersonalizedRankedProduct[] {
    if (!rankedList || rankedList.length === 0) {
      return [];
    }

    const personalizationWeight = userTasteProfileService.getPersonalizationWeight();
    const globalWeight = 1.0 - personalizationWeight;

    const personalizedList: PersonalizedRankedProduct[] = rankedList.map(item => {
      const { score: persScore, reasons: persReasons } = this.calculatePersonalizationScore(
        item.product,
        profile
      );

      // Blended Score = (Global * (1 - α)) + (Personal * α)
      const blendedScore = parseFloat(
        (item.finalScore * globalWeight + persScore * personalizationWeight).toFixed(4)
      );

      const allReasons = [...item.matchReasons];
      if (persReasons.length > 0 && personalizationWeight >= 0.10) {
        allReasons.unshift(`✦ ${persReasons[0]}`);
      }

      // Clone product with final personalized aiScore
      const updatedProduct: Product = {
        ...item.product,
        aiScore: Math.min(99, Math.max(50, Math.round(blendedScore * 100))),
        matchReasons: allReasons.slice(0, 4)
      };

      return {
        ...item,
        product: updatedProduct,
        personalizationScore: persScore,
        personalizedScore: blendedScore,
        finalScore: blendedScore,
        personalizationReasons: persReasons,
        matchReasons: allReasons.slice(0, 4)
      };
    });

    // Sort descending by personalized score
    personalizedList.sort((a, b) => b.personalizedScore - a.personalizedScore);

    return personalizedList;
  }
}

export const personalizationEngine = new PersonalizationEngine();
