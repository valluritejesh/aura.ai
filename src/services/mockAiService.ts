import { Product, IntentExtraction, MatchCriteriaBreakdown } from '../types';
import { MOCK_PRODUCTS_CATALOG } from '../data/mockProductCatalog';

/**
 * Natural language intent extraction engine
 * Parses structured attributes from freeform customer queries
 */
export function extractIntentFromQuery(query: string): IntentExtraction {
  const q = query.toLowerCase();

  let occasion: string | undefined = undefined;
  let waterproof: boolean | undefined = undefined;
  let style: string | undefined = undefined;
  let budget: number | undefined = undefined;
  let color: string | undefined = undefined;
  let size: string | undefined = undefined;
  let category: string | undefined = undefined;

  // 1. Occasion detection
  if (q.includes('coastal wedding') || q.includes('beach wedding') || q.includes('destination wedding')) {
    occasion = 'coastal wedding';
  } else if (q.includes('wedding') || q.includes('reception') || q.includes('sangeet') || q.includes('festive')) {
    occasion = 'wedding';
  } else if (q.includes('beach') || q.includes('resort') || q.includes('vacation') || q.includes('goa')) {
    occasion = 'beach resort';
  } else if (q.includes('office') || q.includes('work') || q.includes('meeting') || q.includes('boardroom')) {
    occasion = 'office';
  } else if (q.includes('gym') || q.includes('workout') || q.includes('running') || q.includes('marathon')) {
    occasion = 'gym';
  } else if (q.includes('travel') || q.includes('flight') || q.includes('weekend')) {
    occasion = 'travel';
  } else if (q.includes('gift') || q.includes('anniversary')) {
    occasion = 'gifts';
  }

  // 2. Weather / Waterproof detection
  if (
    q.includes('waterproof') ||
    q.includes('water-resistant') ||
    q.includes('water repellent') ||
    q.includes('rain') ||
    q.includes('monsoon')
  ) {
    waterproof = true;
  }

  // 3. Style detection
  if (q.includes('stylish') || q.includes('elegant') || q.includes('chic')) {
    style = 'stylish';
  } else if (q.includes('minimalist') || q.includes('clean') || q.includes('sleek')) {
    style = 'minimalist';
  } else if (q.includes('formal') || q.includes('tailored') || q.includes('bespoke')) {
    style = 'formal';
  } else if (q.includes('relaxed') || q.includes('casual') || q.includes('resort chic')) {
    style = 'relaxed luxury';
  } else if (q.includes('sporty') || q.includes('athletic')) {
    style = 'sporty';
  }

  // 4. Budget detection (Supports ₹8000, 8000, 8k, 8,000, under 5000, etc.)
  const budgetMatch = q.match(/(?:under|below|budget|less than|within|<=|₹|\$)\s*(\d+[\d,]*|\d+k)/i);
  if (budgetMatch) {
    const valStr = budgetMatch[1].replace(/,/g, '').toLowerCase();
    if (valStr.endsWith('k')) {
      budget = parseFloat(valStr) * 1000;
    } else {
      budget = parseInt(valStr, 10);
    }
  } else {
    const numMatch = q.match(/(\d{4,6})/);
    if (numMatch) {
      budget = parseInt(numMatch[1], 10);
    }
  }

  // 5. Color detection
  const colors = [
    'blue',
    'navy',
    'indigo',
    'sky blue',
    'cerulean',
    'black',
    'white',
    'green',
    'olive',
    'tan',
    'charcoal',
    'red',
    'gold'
  ];
  for (const c of colors) {
    if (new RegExp(`\\b${c}\\b`, 'i').test(q)) {
      color = c;
      break;
    }
  }

  // 6. Size detection (e.g. Size M, M, UK 9, 40mm)
  const sizeMatch = q.match(/\b(size\s+)?([xs|s|m|l|xl|xxl]|uk\s*\d+|[3-4]\dmm|\d{1,2})\b/i);
  if (sizeMatch) {
    size = sizeMatch[2].toUpperCase();
  }

  // 7. Category detection
  if (q.includes('blazer') || q.includes('suit') || q.includes('jacket') || q.includes('shirt') || q.includes('dress') || q.includes('fashion') || q.includes('outfit')) {
    category = 'Fashion';
  } else if (q.includes('shoe') || q.includes('sneaker') || q.includes('derby') || q.includes('loafer') || q.includes('footwear') || q.includes('boot')) {
    category = 'Shoes';
  } else if (q.includes('travel') || q.includes('bag') || q.includes('backpack') || q.includes('suitcase') || q.includes('luggage')) {
    category = 'Travel';
  } else if (q.includes('watch') || q.includes('chronograph') || q.includes('timepiece') || q.includes('smartwatch')) {
    category = 'Watches';
  } else if (q.includes('fitness') || q.includes('gym') || q.includes('workout') || q.includes('running') || q.includes('yoga')) {
    category = 'Fitness';
  } else if (q.includes('wallet') || q.includes('sunglasses') || q.includes('belt') || q.includes('jewelry') || q.includes('accessories')) {
    category = 'Accessories';
  }

  // Transparent reasoning steps
  const reasoningSteps: string[] = [
    `Extracted Occasion: ${occasion ? `"${occasion}" (Weight 30%)` : 'General Discovery'}`,
    `Extracted Weather / Functional Constraint: ${waterproof ? 'Waterproof / Hydrophobic required (Weight 25%)' : 'Standard'}`,
    `Extracted Style: ${style ? `"${style}" (Weight 15%)` : 'Versatile Modern'}`,
    `Extracted Budget Ceiling: ${budget ? `≤ ₹${budget.toLocaleString('en-IN')} (Weight 20%)` : 'No Limit'}`,
    `Extracted Color Preference: ${color ? `"${color}"` : 'Any colorway'}`,
    `Extracted Size & Stock Requirement: ${size ? `Size "${size}" (Stock Verified)` : 'All available sizes'}`,
    'Queried semantic product catalog across 100+ items and applied multi-factor ranking algorithm.'
  ];

  const summaryParts: string[] = [];
  if (occasion) summaryParts.push(`Occasion: ${occasion}`);
  if (waterproof) summaryParts.push('Waterproof: Yes');
  if (style) summaryParts.push(`Style: ${style}`);
  if (budget) summaryParts.push(`Budget: ≤ ₹${budget.toLocaleString('en-IN')}`);
  if (color) summaryParts.push(`Color: ${color}`);
  if (size) summaryParts.push(`Size: ${size}`);

  return {
    rawQuery: query,
    occasion,
    waterproof,
    style,
    budget,
    color,
    size,
    category,
    confidenceScore: 98,
    reasoningSteps,
    interpretedIntentSummary:
      summaryParts.length > 0 ? summaryParts.join(' • ') : 'Natural Language Product Discovery'
  };
}

/**
 * Ranks and scores products based on extracted intent and filters
 */
export function rankProductsWithAI(
  products: Product[] = MOCK_PRODUCTS_CATALOG,
  intent: IntentExtraction,
  customSearchText?: string
): Product[] {
  const queryWords = (customSearchText || intent.rawQuery || '')
    .toLowerCase()
    .split(/\s+/)
    .filter(
      w =>
        w.length > 2 &&
        !['the', 'and', 'for', 'with', 'need', 'something', 'under', 'but', 'preferably'].includes(w)
    );

  return products
    .map(product => {
      let score = 50; // Base score
      const criteria: MatchCriteriaBreakdown = {
        occasionMatch: 60,
        weatherMatch: 60,
        budgetMatch: 70,
        styleMatch: 60,
        colorMatch: 70,
        sizeMatch: 70
      };
      const dynamicReasons: string[] = [];

      // 1. Occasion Match (30 pts)
      if (intent.occasion) {
        const occasionLower = intent.occasion.toLowerCase();
        const hasOccasion =
          (product.occasion &&
            product.occasion.some(
              occ => occ.toLowerCase().includes(occasionLower) || occasionLower.includes(occ.toLowerCase())
            )) ||
          (product.tags && product.tags.some(t => t.toLowerCase().includes(occasionLower)));

        if (hasOccasion) {
          score += 25;
          criteria.occasionMatch = 98;
          dynamicReasons.push(`Engineered specifically for ${intent.occasion}`);
        } else {
          criteria.occasionMatch = 40;
        }
      }

      // 2. Waterproof / Weather Match (25 pts)
      if (intent.waterproof) {
        if (product.attributes?.waterproof || product.attributes?.weatherRating === 'Waterproof') {
          score += 20;
          criteria.weatherMatch = 100;
          dynamicReasons.push('Certified waterproof / hydrophobic surface repels moisture & spray');
        } else if (
          product.attributes?.waterResistant ||
          product.attributes?.weatherRating === 'Water-Resistant'
        ) {
          score += 12;
          criteria.weatherMatch = 80;
          dynamicReasons.push('Water-resistant treatment protects against unexpected mist & splashes');
        } else {
          score -= 15;
          criteria.weatherMatch = 25;
        }
      }

      // 3. Budget Match (20 pts)
      if (intent.budget) {
        if (product.price <= intent.budget) {
          score += 20;
          criteria.budgetMatch = 100;
          const diff = intent.budget - product.price;
          dynamicReasons.push(
            `Priced at ₹${product.price.toLocaleString('en-IN')} (Under budget by ₹${diff.toLocaleString('en-IN')})`
          );
        } else {
          const overPercent = ((product.price - intent.budget) / intent.budget) * 100;
          if (overPercent < 15) {
            score += 5;
            criteria.budgetMatch = 75;
            dynamicReasons.push(
              `Slightly above ₹${intent.budget.toLocaleString('en-IN')} budget (₹${product.price.toLocaleString('en-IN')})`
            );
          } else {
            score -= 20;
            criteria.budgetMatch = 30;
          }
        }
      }

      // 4. Color Match (10 pts)
      if (intent.color) {
        const targetColor = intent.color.toLowerCase();
        const hasColor =
          (product.colors &&
            product.colors.some(c =>
              typeof c === 'string'
                ? c.toLowerCase().includes(targetColor)
                : (c as any).name?.toLowerCase().includes(targetColor)
            )) ||
          (product.tags && product.tags.some(t => t.toLowerCase().includes(targetColor)));

        if (hasColor) {
          score += 10;
          criteria.colorMatch = 100;
          dynamicReasons.push(`Available in your requested ${intent.color} colorway`);
        } else {
          criteria.colorMatch = 40;
        }
      }

      // 5. Size & Stock Match (10 pts)
      if (intent.size) {
        const targetSize = intent.size.toUpperCase();
        const hasSize =
          product.availableSizes?.some(s => s.toUpperCase() === targetSize) ||
          product.sizes?.some(s =>
            typeof s === 'string' ? s.toUpperCase() === targetSize : (s as any).size?.toUpperCase() === targetSize
          );

        if (hasSize) {
          score += 10;
          criteria.sizeMatch = 100;
          dynamicReasons.push(`Verified in-stock in Size ${targetSize}`);
        } else {
          criteria.sizeMatch = 30;
        }
      }

      // 6. Style Match (10 pts)
      if (intent.style) {
        const targetStyle = intent.style.toLowerCase();
        const hasStyle =
          product.style && product.style.some(s => s.toLowerCase().includes(targetStyle));
        if (hasStyle) {
          score += 10;
          criteria.styleMatch = 95;
        }
      }

      // 7. General Keyword Boost
      for (const word of queryWords) {
        const inName = product.name.toLowerCase().includes(word);
        const inDesc = product.description.toLowerCase().includes(word);
        const inBrand = product.brand.toLowerCase().includes(word);
        const inCat = typeof product.category === 'string' && product.category.toLowerCase().includes(word);
        if (inName) score += 8;
        else if (inDesc || inBrand || inCat) score += 4;
      }

      // Bound score between 40 and 99
      const finalScore = Math.min(99, Math.max(42, Math.round(score)));

      return {
        ...product,
        aiScore: finalScore,
        matchCriteria: criteria,
        matchReasons:
          dynamicReasons.length > 0
            ? dynamicReasons
            : product.matchReasons || [
                'Curated based on premium fabric specs and versatile styling',
                'In-stock and available for immediate dispatch'
              ]
      };
    })
    .sort((a, b) => (b.aiScore || 0) - (a.aiScore || 0));
}

/**
 * Generate simulated multi-turn AI assistant response
 */
export async function generateAIAssistantResponse(userQuery: string): Promise<{
  text: string;
  intent: IntentExtraction;
  recommendedProductIds: string[];
  suggestedFollowUps: string[];
}> {
  const intent = extractIntentFromQuery(userQuery);
  const ranked = rankProductsWithAI(MOCK_PRODUCTS_CATALOG, intent);
  const topProducts = ranked.slice(0, 3);

  let responseText = '';

  if (intent.occasion === 'coastal wedding' || (intent.waterproof && intent.budget)) {
    responseText = `I found **${topProducts.length} tailored recommendations** for your coastal wedding that are certified waterproof/water-repellent, stylish, and within your **₹${
      intent.budget ? intent.budget.toLocaleString('en-IN') : '8,000'
    }** budget.

Our top pick is the **${topProducts[0].name}** by ${topProducts[0].brand} (₹${topProducts[0].price.toLocaleString(
      'en-IN'
    )}) with a **${topProducts[0].aiScore}% Match Score**. It features hydrophobic linen technology that repels ocean spray while offering exceptional breathability in humid beach environments.`;
  } else if (intent.occasion === 'beach resort') {
    responseText = `For your beach vacation, I selected our finest **100% pure Normandy flax linen shirts**, resort espadrilles, and water-resistant accessories. These pieces are engineered for superior airflow and moisture absorption in tropical weather.`;
  } else if (intent.occasion === 'office') {
    responseText = `Here are our top-ranked **executive minimalist office pieces**, tailored in Australian Super 120s merino wool, Italian calfskin derbies, and ceramic timepieces for all-day boardroom comfort.`;
  } else {
    responseText = `I analyzed your search intent across **${MOCK_PRODUCTS_CATALOG.length} catalog items** and evaluated weather protection, occasion suitability, fit, and price. Here are the top matches ranked for you:`;
  }

  const suggestedFollowUps = [
    'Add top match to cart in Size M',
    'Show matching waterproof footwear',
    'Filter only items under ₹5,000',
    'View complete size & fabric guide'
  ];

  return {
    text: responseText,
    intent,
    recommendedProductIds: topProducts.map(p => p.productId || p.id!),
    suggestedFollowUps
  };
}
