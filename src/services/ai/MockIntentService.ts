import { ShoppingIntent } from '../../types/intent';
import { IIntentProvider } from './IIntentProvider';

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
      if (!isNaN(parsed) && parsed > 100) {
        maxPrice = parsed;
      }
    }

    if (normalized.includes('affordable') || normalized.includes('budget-friendly')) {
      if (!maxPrice) maxPrice = 6000;
    }
    if (normalized.includes('cheaper') && !maxPrice) {
      maxPrice = 5000;
    }

    // 3. Category & Subcategory Resolution
    let category: string | null = null;
    let subcategory: string | null = null;

    if (
      normalized.includes('shoe') ||
      normalized.includes('shoes') ||
      normalized.includes('sneaker') ||
      normalized.includes('sneakers') ||
      normalized.includes('trainers') ||
      normalized.includes('derby') ||
      normalized.includes('derbies') ||
      normalized.includes('loafer') ||
      normalized.includes('loafers') ||
      normalized.includes('boots') ||
      normalized.includes('footwear')
    ) {
      category = 'Shoes';
      if (normalized.includes('running') || normalized.includes('runner') || normalized.includes('jogging')) {
        subcategory = 'Running Shoes';
      } else if (normalized.includes('sneaker') || normalized.includes('trainers')) {
        subcategory = 'Sneakers';
      } else if (normalized.includes('derby') || normalized.includes('formal shoe') || normalized.includes('oxford')) {
        subcategory = 'Dress Shoes';
      } else if (normalized.includes('loafer')) {
        subcategory = 'Loafers';
      }
    } else if (
      normalized.includes('watch') ||
      normalized.includes('watches') ||
      normalized.includes('chronograph') ||
      normalized.includes('timepiece')
    ) {
      category = 'Watches';
      if (normalized.includes('dive') || normalized.includes('diver')) {
        subcategory = 'Dive Watches';
      } else if (normalized.includes('smart') || normalized.includes('smartwatch')) {
        subcategory = 'Smartwatches';
      } else if (normalized.includes('gmt') || normalized.includes('pilot')) {
        subcategory = 'Pilot & GMT';
      }
    } else if (
      normalized.includes('bag') ||
      normalized.includes('luggage') ||
      normalized.includes('suitcase') ||
      normalized.includes('weekender') ||
      normalized.includes('duffel') ||
      normalized.includes('travel') ||
      normalized.includes('trip') ||
      normalized.includes('backpack')
    ) {
      category = 'Travel';
      if (normalized.includes('weekender') || normalized.includes('duffel')) {
        subcategory = 'Weekender Bags';
      } else if (normalized.includes('luggage') || normalized.includes('suitcase') || normalized.includes('spinner')) {
        subcategory = 'Luggage';
      } else if (normalized.includes('sling') || normalized.includes('backpack')) {
        subcategory = 'Backpacks & Slings';
      }
    } else if (
      normalized.includes('fitness') ||
      normalized.includes('gym') ||
      normalized.includes('workout') ||
      normalized.includes('yoga') ||
      normalized.includes('running shirt')
    ) {
      category = 'Fitness';
      if (normalized.includes('yoga') || normalized.includes('mat')) {
        subcategory = 'Yoga Equipment';
      } else if (normalized.includes('short') || normalized.includes('shorts') || normalized.includes('tee')) {
        subcategory = 'Apparel';
      }
    } else if (
      normalized.includes('jacket') ||
      normalized.includes('blazer') ||
      normalized.includes('shirt') ||
      normalized.includes('kurta') ||
      normalized.includes('dress') ||
      normalized.includes('gown') ||
      normalized.includes('suit') ||
      normalized.includes('outfit') ||
      normalized.includes('apparel') ||
      normalized.includes('clothing') ||
      normalized.includes('fashion')
    ) {
      category = 'Fashion';
      if (normalized.includes('dress') || normalized.includes('gown')) {
        subcategory = 'Dresses';
      } else if (normalized.includes('blazer') || normalized.includes('jacket') || normalized.includes('coat')) {
        subcategory = 'Jackets';
      } else if (normalized.includes('kurta') || normalized.includes('sherwani') || normalized.includes('tuxedo') || normalized.includes('formal wear')) {
        subcategory = 'Formal Wear';
      } else if (normalized.includes('shirt') || normalized.includes('linen')) {
        subcategory = 'Shirts';
      }
    } else if (
      normalized.includes('sunglass') ||
      normalized.includes('sunglasses') ||
      normalized.includes('wallet') ||
      normalized.includes('belt') ||
      normalized.includes('cufflink') ||
      normalized.includes('accessory') ||
      normalized.includes('accessories')
    ) {
      category = 'Accessories';
      if (normalized.includes('sunglass')) subcategory = 'Eyewear';
      else if (normalized.includes('wallet')) subcategory = 'Wallets';
      else if (normalized.includes('belt')) subcategory = 'Belts';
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

    // 12. Keywords
    const keywords = normalized
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length > 2 && !['and', 'for', 'the', 'under', 'with', 'need', 'something', 'show', 'find', 'want'].includes(w));

    // Calculate confidence based on resolved intent criteria
    let confidence = 0.88;
    if (category) confidence += 0.05;
    if (requirements.length > 0) confidence += 0.04;
    if (occasion.length > 0) confidence += 0.03;
    confidence = Math.min(0.98, parseFloat(confidence.toFixed(2)));

    return {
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
      clarificationNeeded: false,
      rawQuery: query
    };
  }
}

export const mockIntentService = new MockIntentService();
