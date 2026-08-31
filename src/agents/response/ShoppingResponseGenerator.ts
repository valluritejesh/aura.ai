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
    const entities = state.extractedEntities;

    let headline = `I discovered ${count} ${count === 1 ? 'piece' : 'exceptional pieces'} matching your request.`;

    if (state.uiAction?.type === 'OPEN_STUDIO' && topProduct) {
      return {
        response: `I've opened the **${topProduct.name}** in Product Studio for 360° virtual inspection, color decks, and material customization.`,
        followUps: [`Add ${topProduct.name} to cart`, 'Compare with other pieces', 'Explore all options']
      };
    }

    if (state.uiAction?.type === 'SELECT_PRODUCT' && topProduct) {
      return {
        response: `Here is the **${topProduct.name}** by *${topProduct.brand}* (₹${topProduct.price.toLocaleString('en-IN')}).\n\n${topProduct.description || ''}`,
        followUps: ['Try this in Product Studio', 'Add to bag', 'Show other options']
      };
    }

    if (state.imageInput && state.visualFeatures) {
      if (entities?.destination && intent?.maxPrice) {
        headline = `I found ${count} visually matching ${state.visualFeatures.category || 'pieces'} for ${entities.destination} under ₹${intent.maxPrice.toLocaleString('en-IN')}.`;
      } else if (intent?.maxPrice) {
        headline = `I discovered ${count} visually similar ${state.visualFeatures.category || 'options'} matching your uploaded reference under ₹${intent.maxPrice.toLocaleString('en-IN')}.`;
      } else {
        headline = `I found ${count} visually similar ${state.visualFeatures.category || 'options'} matching your uploaded image reference.`;
      }
    } else if (entities?.destination && entities?.weather && intent?.maxPrice) {
      headline = `I found ${count} ${count === 1 ? 'option' : 'options'} suited for ${entities.weather.toLowerCase()} travel in ${entities.destination} under ₹${intent.maxPrice.toLocaleString('en-IN')}.`;
    } else if (entities?.destination && intent?.maxPrice) {
      headline = `I discovered ${count} tailored travel options for ${entities.destination} under ₹${intent.maxPrice.toLocaleString('en-IN')}.`;
    } else if (intent?.requirements.includes('waterproof') || intent?.features.includes('waterproof')) {
      headline = `I found ${count} verified waterproof ${count === 1 ? 'piece' : 'options'} matching your criteria.`;
    }

    let topHighlight = `\n\nTop Pick: **${topProduct.name}** by *${topProduct.brand}* (₹${topProduct.price.toLocaleString('en-IN')})`;

    if (topProduct.matchReasons && topProduct.matchReasons.length > 0) {
      topHighlight += `\nWhy it matches:\n` + topProduct.matchReasons.map(r => `• ${r}`).join('\n');
    }

    const response = `${headline}${topHighlight}`;

    const followUps: string[] = [];
    followUps.push(`Try ${topProduct.name} in Studio`);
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
