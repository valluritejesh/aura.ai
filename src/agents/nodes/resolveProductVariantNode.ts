import { ShoppingAgentState } from '../state/ShoppingAgentState';
import { cartService } from '../../services/cart/CartService';
import { productRepository } from '../../repositories/ProductRepository';
import { Product } from '../../types/product';

export async function resolveProductVariantNode(
  state: ShoppingAgentState
): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();
  const actionIntent = state.cartAction;

  if (!actionIntent || (actionIntent.action !== 'ADD_TO_CART' && actionIntent.action !== 'CHANGE_SIZE' && actionIntent.action !== 'CHANGE_COLOR')) {
    return {
      executionTrace: [
        ...state.executionTrace,
        {
          node: 'resolveProductVariant',
          startedAt,
          completedAt: Date.now(),
          durationMs: 0,
          details: { skipped: true }
        }
      ]
    };
  }

  // 1. Locate Target Product
  let targetProduct: Product | null = null;

  // Check if direct productId or SKU in query
  const idMatch = state.query.match(/\b([A-Z]{4}-\d{3})\b/i);
  if (idMatch) {
    targetProduct = await productRepository.getById(idMatch[1].toUpperCase());
  }

  // Check session history or candidates
  if (!targetProduct && state.candidateProducts && state.candidateProducts.length > 0) {
    targetProduct = state.candidateProducts[0];
  }

  if (!targetProduct && state.sessionHistory && state.sessionHistory.length > 0) {
    // Look at last turn's intent or query
    for (let i = state.sessionHistory.length - 1; i >= 0; i--) {
      const entry = state.sessionHistory[i];
      if (entry.intent?.category) {
        const found = await productRepository.filter({
          category: [entry.intent.category],
          colors: entry.intent.color.length > 0 ? entry.intent.color : undefined
        });
        if (found.length > 0) {
          targetProduct = found[0];
          break;
        }
      }
    }
  }

  // Fallback: match by name or keywords
  if (!targetProduct) {
    const all = await productRepository.getAll();
    const qTokens = state.query.toLowerCase().split(/\s+/);
    for (const p of all) {
      if (qTokens.some(t => t.length > 3 && p.name.toLowerCase().includes(t))) {
        targetProduct = p;
        break;
      }
    }
    if (!targetProduct) {
      targetProduct = all.find(p => p.category.toLowerCase() === 'shoes') || all[0];
    }
  }

  const pId = targetProduct.productId || targetProduct.id!;
  const resolution = await cartService.resolveSKU(pId, actionIntent.color, actionIntent.size);

  if (resolution.isAmbiguous) {
    const completedAt = Date.now();
    return {
      clarificationNeeded: true,
      clarificationQuestion: resolution.message,
      suggestedFollowUps: resolution.availableSizes.map(s => `Size ${s}`),
      executionTrace: [
        ...state.executionTrace,
        {
          node: 'resolveProductVariant',
          startedAt,
          completedAt,
          durationMs: completedAt - startedAt,
          details: { isAmbiguous: true, message: resolution.message }
        }
      ]
    };
  }

  const completedAt = Date.now();
  return {
    targetSku: resolution.sku,
    candidateProducts: [resolution.product || targetProduct],
    executionTrace: [
      ...state.executionTrace,
      {
        node: 'resolveProductVariant',
        startedAt,
        completedAt,
        durationMs: completedAt - startedAt,
        details: { resolvedSku: resolution.sku, productId: pId }
      }
    ]
  };
}
