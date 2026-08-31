import { ShoppingIntent } from '../../types/intent';
import { IIntentProvider } from './IIntentProvider';
import { taxonomyNormalizer } from '../taxonomy/TaxonomyNormalizer';

export class MockIntentService implements IIntentProvider {
  name = 'mock_deterministic';

  isAvailable(): boolean {
    return true;
  }

  async extractIntent(query: string): Promise<ShoppingIntent> {
    const normalized = query.toLowerCase().trim();

    // 1. Handle underspecified / vague requests with high specificity
    if (
      normalized === 'something good' ||
      normalized === 'show me stuff' ||
      normalized === 'anything' ||
      normalized === 'best items' ||
      normalized === 'recommend something'
    ) {
      return {
        category: null,
        subcategory: null,
        occasion: [],
        style: [],
        requirements: [],
        color: [],
        size: [],
        minPrice: null,
        maxPrice: null,
        brand: [],
        material: [],
        features: [],
        gender: null,
        keywords: ['popular', 'recommended'],
        confidence: 0.35,
        clarificationNeeded: true,
        clarificationQuestion:
          'What kind of items or occasion are you shopping for? (e.g. Wedding, Travel, Running, or Watches)',
        rawQuery: query
      };
    }

    if (
      normalized === 'find something for my trip' ||
      normalized === 'something for travel' ||
      normalized === 'trip clothes'
    ) {
      return {
        category: 'Travel',
        subcategory: null,
        occasion: ['travel'],
        style: [],
        requirements: [],
        color: [],
        size: [],
        minPrice: null,
        maxPrice: null,
        brand: [],
        material: [],
        features: [],
        gender: null,
        keywords: ['trip', 'travel'],
        confidence: 0.55,
        clarificationNeeded: true,
        clarificationQuestion:
          'What kind of trip are you planning? (e.g. coastal beach, rainy mountain trek, or city weekend)',
        rawQuery: query
      };
    }

    // 2. Price Extraction & Normalization
    let maxPrice: number | null = null;
    let minPrice: number | null = null;

    // Above / over / more than / starting from / at least (e.g. "above 50000", "above ₹50,000", "over 50k")
    const minPriceKMatch = normalized.match(/(?:above|over|more than|at least|starting from|min|minimum)\s*(?:₹|rs\.?|inr)?\s*(\d+(?:\.\d+)?)\s*k\b/i);
    const minPriceThousandMatch = normalized.match(/(?:above|over|more than|at least|starting from|min|minimum)\s*(?:₹|rs\.?|inr)?\s*(\d+)\s*thousand\b/i);
    const minPriceDirectMatch = normalized.match(/(?:above|over|more than|at least|starting from|min|minimum)\s*(?:₹|rs\.?|inr)?\s*([\d,]+)\b/i);

    if (minPriceKMatch) {
      minPrice = Math.round(parseFloat(minPriceKMatch[1]) * 1000);
    } else if (minPriceThousandMatch) {
      minPrice = parseInt(minPriceThousandMatch[1], 10) * 1000;
    } else if (minPriceDirectMatch) {
      const numStr = minPriceDirectMatch[1].replace(/,/g, '');
      const parsed = parseInt(numStr, 10);
      if (!isNaN(parsed) && parsed > 0) {
        minPrice = parsed;
      }
    }

    // Below / under / less than / up to (e.g. "under 8k", "under ₹8,000", "below 10 thousand", "under 50000", "cheaper")
    const priceKMatch = normalized.match(/(?:under|below|less than|within|max|budget(?: of)?)\s*(?:₹|rs\.?|inr)?\s*(\d+(?:\.\d+)?)\s*k\b/i);
    const priceThousandMatch = normalized.match(/(?:under|below|less than|within|max|budget(?: of)?)\s*(?:₹|rs\.?|inr)?\s*(\d+)\s*thousand\b/i);
    const priceDirectMatch = normalized.match(/(?:under|below|less than|within|max|budget(?: of)?)\s*(?:₹|rs\.?|inr)?\s*([\d,]+)\b/i);

    if (priceKMatch) {
      maxPrice = Math.round(parseFloat(priceKMatch[1]) * 1000);
    } else if (priceThousandMatch) {
      maxPrice = parseInt(priceThousandMatch[1], 10) * 1000;
    } else if (priceDirectMatch) {
      const numStr = priceDirectMatch[1].replace(/,/g, '');
      const parsed = parseInt(numStr, 10);
      if (!isNaN(parsed) && parsed > 0) {
        maxPrice = parsed;
      }
    }

    if (normalized.includes('affordable') || normalized.includes('budget-friendly')) {
      if (!maxPrice) maxPrice = 6000;
    }
    if (normalized.includes('cheaper') && !maxPrice) {
      maxPrice = 5000;
    }

    // 3. Category & Subcategory Resolution via Centralized Taxonomy
    let category: string | null = taxonomyNormalizer.inferCategoryFromQuery(normalized);
    let subcategory: string | null = null;

    const subRes = taxonomyNormalizer.normalizeSubcategory(normalized, category);
    if (subRes.canonicalSubcategory) {
      subcategory = subRes.canonicalSubcategory;
    }
    if (!category && subRes.canonicalCategory) {
      category = subRes.canonicalCategory;
    }

    // 4. Occasion
    const occasion: string[] = [];
    if (normalized.includes('coastal wedding')) {
      occasion.push('coastal wedding');
    } else if (normalized.includes('beach wedding')) {
      occasion.push('beach wedding', 'coastal wedding');
    } else if (normalized.includes('wedding')) {
      occasion.push('wedding');
    }

    if (normalized.includes('beach') || normalized.includes('resort') || normalized.includes('coastal')) {
      if (!occasion.includes('beach resort')) occasion.push('beach resort');
    }
    if (normalized.includes('office') || normalized.includes('work') || normalized.includes('boardroom')) {
      occasion.push('office');
    }
    if (normalized.includes('trip') || normalized.includes('travel') || normalized.includes('holiday') || normalized.includes('vacation')) {
      occasion.push('travel');
    }
    if (normalized.includes('rainy') || normalized.includes('monsoon') || normalized.includes('wet weather')) {
      occasion.push('rainy');
    }
    if (normalized.includes('gym') || normalized.includes('fitness') || normalized.includes('training') || normalized.includes('workout')) {
      occasion.push('fitness');
    }
    if (normalized.includes('gift') || normalized.includes('gifting')) {
      occasion.push('gifts');
    }

    // 5. Requirements & Features
    const requirements: string[] = [];
    const features: string[] = [];

    if (
      normalized.includes('waterproof') ||
      normalized.includes('water proof') ||
      normalized.includes('rain proof') ||
      normalized.includes('rainproof') ||
      normalized.includes('water resistant') ||
      normalized.includes('hydroshield') ||
      normalized.includes('rainy')
    ) {
      requirements.push('waterproof');
      features.push('waterproof');
    }

    if (normalized.includes('lightweight') || normalized.includes('light weight') || normalized.includes('packable')) {
      requirements.push('lightweight');
      features.push('lightweight');
    }

    if (normalized.includes('breathable') || normalized.includes('airy') || normalized.includes('ventilation')) {
      requirements.push('breathable');
      features.push('breathable');
    }

    if (normalized.includes('wrinkle') || normalized.includes('non-iron') || normalized.includes('crease resistant')) {
      requirements.push('wrinkle-resistant');
      features.push('wrinkle-resistant');
    }

    // 6. Style
    const style: string[] = [];
    if (normalized.includes('stylish')) style.push('stylish');
    if (normalized.includes('formal')) style.push('formal');
    if (normalized.includes('casual')) style.push('casual');
    if (normalized.includes('minimalist') || normalized.includes('clean')) style.push('minimalist');
    if (normalized.includes('premium') || normalized.includes('luxury') || normalized.includes('high-end')) style.push('premium');
    if (normalized.includes('affordable') || normalized.includes('cheaper')) style.push('affordable');

    // 7. Color Extraction & Normalization
    const color: string[] = [];
    const colorMap: Record<string, string> = {
      'navy blue': 'navy',
      'navy': 'navy',
      'blue coloured': 'blue',
      'blue': 'blue',
      'black': 'black',
      'white': 'white',
      'olive': 'olive',
      'tan': 'tan',
      'brown': 'brown',
      'red': 'red',
      'green': 'green',
      'grey': 'grey',
      'gray': 'grey',
      'silver': 'silver',
      'gold': 'gold'
    };

    for (const [colKey, canonical] of Object.entries(colorMap)) {
      if (new RegExp(`\\b${colKey}\\b`, 'i').test(normalized)) {
        if (!color.includes(canonical)) {
          color.push(canonical);
        }
      }
    }

    // 8. Size Extraction & Normalization
    const size: string[] = [];
    if (/\bsize\s*m\b|\bmedium\b|\bsize:\s*m\b/i.test(normalized) || /\b(size\s+m|in\s+m)\b/i.test(normalized)) {
      size.push('M');
    } else if (/\bsize\s*s\b|\bsmall\b/i.test(normalized)) {
      size.push('S');
    } else if (/\bsize\s*l\b|\blarge\b/i.test(normalized)) {
      size.push('L');
    } else if (/\bsize\s*xl\b/i.test(normalized)) {
      size.push('XL');
    }

    const shoeSizeMatch = normalized.match(/\b(?:size|uk)\s*([789]|10|11)\b/i);
    if (shoeSizeMatch) {
      size.push(shoeSizeMatch[1]);
    }

    const watchSizeMatch = normalized.match(/\b(38mm|40mm|42mm)\b/i);
    if (watchSizeMatch) {
      size.push(watchSizeMatch[1]);
    }

    // 9. Brands
    const brand: string[] = [];
    const knownBrands = [
      'Nike',
      'Adidas',
      'On Cloud',
      'Salomon',
      'Rolex',
      'Omega',
      'Patagonia',
      'AURA Atelier',
      'Aethelstan & Co.',
      'Nomad & Peak',
      'VALIANT Timepieces',
      'Velocity Lab',
      'Kinetix Lab',
      'Tumi',
      'Rimowa'
    ];
    for (const b of knownBrands) {
      if (new RegExp(`\\b${b}\\b`, 'i').test(normalized)) {
        brand.push(b);
      }
    }

    // 10. Materials
    const material: string[] = [];
    const knownMaterials = ['linen', 'leather', 'merino wool', 'silk', 'titanium', 'canvas', 'polycarbonate', 'cotton'];
    for (const m of knownMaterials) {
      if (new RegExp(`\\b${m}\\b`, 'i').test(normalized)) {
        material.push(m);
      }
    }

    // 11. Gender
    let gender: 'Men' | 'Women' | 'Unisex' | null = null;
    if (/\b(?:women|womens|ladies|her)\b/i.test(normalized)) {
      gender = 'Women';
    } else if (/\b(?:men|mens|gentlemen|him)\b/i.test(normalized)) {
      gender = 'Men';
    }

    // Destinations & Climate
    if (normalized.includes('kashmir') || normalized.includes('ladakh') || normalized.includes('manali') || normalized.includes('himalayas')) {
      if (!occasion.includes('travel')) occasion.push('travel');
      if (!style.includes('winter')) style.push('winter', 'cold weather');
    } else if (normalized.includes('goa') || normalized.includes('bali') || normalized.includes('phuket') || normalized.includes('maldives')) {
      if (!occasion.includes('beach resort')) occasion.push('beach resort');
      if (!occasion.includes('travel')) occasion.push('travel');
    }

    // 12. Keywords
    const keywords = normalized
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length > 2 && !['and', 'for', 'the', 'under', 'with', 'need', 'something', 'show', 'find', 'want'].includes(w));

    // Ambiguity / Clarification Detection for vague broad queries
    let clarificationNeeded = false;
    let clarificationQuestion: string | undefined = undefined;

    const isVagueTrip =
      (normalized === 'i need something for a trip' ||
       normalized === 'something for a trip' ||
       normalized === 'i need something for vacation' ||
       normalized === 'for a trip' ||
       normalized === 'travel outfit') &&
      !category &&
      !maxPrice;

    if (isVagueTrip) {
      clarificationNeeded = true;
      clarificationQuestion = 'Where are you traveling?';
    }

    // Calculate confidence based on resolved intent criteria
    let confidence = 0.88;
    if (category) confidence += 0.05;
    if (requirements.length > 0) confidence += 0.04;
    if (occasion.length > 0) confidence += 0.03;
    if (clarificationNeeded) confidence = 0.50;
    confidence = Math.min(0.98, parseFloat(confidence.toFixed(2)));

    const rawIntent: ShoppingIntent = {
      category,
      subcategory,
      occasion,
      style,
      requirements,
      color,
      size,
      minPrice,
      maxPrice,
      brand,
      material,
      features,
      gender,
      keywords,
      confidence,
      clarificationNeeded,
      clarificationQuestion,
      rawQuery: query
    };

    return taxonomyNormalizer.normalizeIntent(rawIntent);
  }
}

export const mockIntentService = new MockIntentService();
