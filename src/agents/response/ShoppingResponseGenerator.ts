import { ShoppingAgentState } from '../state/ShoppingAgentState';

export class ShoppingResponseGenerator {
  /**
   * Generates a grounded, authentic natural language response for recommended products.
   */
  generate(state: ShoppingAgentState): { response: string; followUps: string[] } {
    const products = state.validInventoryProducts;
    if (!products || products.length === 0) {
      return {
        response: `I couldn't find any products currently matching your search for "${state.query}".`,
        followUps: ['Try searching across all categories', 'Explore new arrivals']
      };
    }

    const topProduct = products[0];
    const count = products.length;
    const intent = state.intent;

    let headline = `I discovered ${count} ${count === 1 ? 'piece' : 'exceptional pieces'} matching your request.`;
    if (intent?.requirements.includes('waterproof') || intent?.features.includes('waterproof')) {
      headline = `I found ${count} verified waterproof ${count === 1 ? 'piece' : 'options'} matching your criteria.`;
    }

    let topHighlight = `\n\nTop Pick: **${topProduct.name}** by *${topProduct.brand}* (₹${topProduct.price.toLocaleString('en-IN')})`;

    if (topProduct.matchReasons && topProduct.matchReasons.length > 0) {
      topHighlight += `\nWhy it matches:\n` + topProduct.matchReasons.map(r => `• ${r}`).join('\n');
    }

    const response = `${headline}${topHighlight}`;

    const followUps: string[] = [];
    if (topProduct.availableSizes && topProduct.availableSizes.length > 0) {
      followUps.push(`Check size availability for ${topProduct.name}`);
    }
    if (products.length > 1) {
      followUps.push(`Compare with ${products[1].name}`);
    }
    followUps.push('Refine budget limit');

    return {
      response,
      followUps: followUps.slice(0, 3)
    };
  }
}

export const shoppingResponseGenerator = new ShoppingResponseGenerator();
