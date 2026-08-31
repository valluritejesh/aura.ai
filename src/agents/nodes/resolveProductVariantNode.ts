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
  const q = state.query.toLowerCase();

  // Check if direct productId or SKU in query
  const idMatch = state.query.match(/\b([A-Z]{3,4}-\d{3,4})\b/i);
  if (idMatch) {
    targetProduct = await productRepository.getById(idMatch[1].toUpperCase());
  }

  // Check ordinal index (e.g. "second one", "first one")
  if (!targetProduct && actionIntent.targetItemIndex !== undefined) {
    const idx = actionIntent.targetItemIndex;
    if (state.currentProducts && state.currentProducts.length > idx) {
      targetProduct = state.currentProducts[idx];
    } else if (state.candidateProducts && state.candidateProducts.length > idx) {
      targetProduct = state.candidateProducts[idx];
    }
  }

  // Check pronoun or explicit "it" / "that" / "this" referencing selectedProduct
  const isPronounRef = /\b(it|that|this|the item|the piece|the one)\b/i.test(q);
  if (!targetProduct && isPronounRef && state.selectedProduct) {
    targetProduct = state.selectedProduct;
  }

  // Check currentProducts / candidateProducts top item
  if (!targetProduct && state.currentProducts && state.currentProducts.length > 0) {
    targetProduct = state.currentProducts[0];
  } else if (!targetProduct && state.candidateProducts && state.candidateProducts.length > 0) {
    targetProduct = state.candidateProducts[0];
  } else if (!targetProduct && state.selectedProduct) {
    targetProduct = state.selectedProduct;
  }

  // Check session history
  if (!targetProduct && state.sessionHistory && state.sessionHistory.length > 0) {
    for (let i = state.sessionHistory.length - 1; i >= 0; i--) {
      const entry = state.sessionHistory[i];
      if (entry.selectedProductId) {
        targetProduct = await productRepository.getById(entry.selectedProductId);
        if (targetProduct) break;
      }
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

  // Fallback: match by name tokens
  if (!targetProduct) {
    const all = await productRepository.getAll();
    const qTokens = state.query.toLowerCase().split(/\s+/);
    for (const p of all) {
      if (qTokens.some(t => t.length > 3 && p.name.toLowerCase().includes(t))) {
        targetProduct = p;
        break;
      }
    }
  }

  // If still no target product could be safely identified, request clarification instead of guessing
  if (!targetProduct) {
    const completedAt = Date.now();
    return {
      clarificationNeeded: true,
      clarificationQuestion: 'Which product would you like to add to your bag? Please choose or specify a piece from our catalog.',
      suggestedFollowUps: ['Show waterproof jackets under ₹10,000', 'Explore footwear', 'View travel bags'],
      executionTrace: [
        ...state.executionTrace,
        {
          node: 'resolveProductVariant',
          startedAt,
          completedAt,
          durationMs: completedAt - startedAt,
          details: { error: 'Ambiguous product reference', query: state.query }
        }
      ]
    };
  }

  const pId = targetProduct.productId || targetProduct.id!;
  let targetColor = actionIntent.color || state.intent?.color?.[0];
  let targetSize = actionIntent.size || state.intent?.size?.[0];

  if (!targetColor && state.sessionHistory && state.sessionHistory.length > 0) {
    for (let i = state.sessionHistory.length - 1; i >= 0; i--) {
      if (state.sessionHistory[i].intent?.color?.length) {
        targetColor = state.sessionHistory[i].intent!.color[0];
        break;
      }
    }
  }

  if (!targetSize && (actionIntent.targetItemIndex !== undefined || state.selectedProduct)) {
    targetSize = targetProduct.availableSizes?.[0] || 'M';
  }

  let resolution = await cartService.resolveSKU(pId, targetColor, targetSize);

  if (resolution.isAmbiguous || !resolution.sku) {
    const completedAt = Date.now();
    return {
      clarificationNeeded: true,
      clarificationQuestion: resolution.message || `Please specify a size for ${targetProduct.name}.`,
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
