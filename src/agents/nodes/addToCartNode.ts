import { ShoppingAgentState } from '../state/ShoppingAgentState';
import { cartService } from '../../services/cart/CartService';

export async function addToCartNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();
  const actionIntent = state.cartAction;
  const product = state.candidateProducts?.[0];
  const sku = state.targetSku;
  const validation = state.cartValidation;

  if (!actionIntent) {
    return {
      executionTrace: [
        ...state.executionTrace,
        {
          node: 'addToCart',
          startedAt,
          completedAt: Date.now(),
          durationMs: 0,
          details: { skipped: true }
        }
      ]
    };
  }

  let resultMessage = '';

  if (actionIntent.action === 'ADD_TO_CART' && validation?.isValid && product && sku) {
    const size =
      actionIntent.size ||
      (typeof product.sizes?.[0] === 'string'
        ? product.sizes[0]
        : (product.sizes?.[0] as any)?.size) ||
      'Standard';
    const color =
      actionIntent.color ||
      (typeof product.colors?.[0] === 'string'
        ? product.colors[0]
        : (product.colors?.[0] as any)?.name) ||
      'Standard';
    const addRes = await cartService.addItem(
      product,
      sku,
      size,
      color,
      actionIntent.quantity || 1,
      validation.suggestedWarehouse
    );
    resultMessage = addRes.message;
  } else if (actionIntent.action === 'REMOVE_FROM_CART') {
    if (actionIntent.targetItemIndex !== undefined) {
      cartService.removeItem(actionIntent.targetItemIndex);
      resultMessage = `Removed item #${actionIntent.targetItemIndex + 1} from your shopping bag.`;
    } else if (sku) {
      cartService.removeItem(sku);
      resultMessage = `Removed item ${sku} from your shopping bag.`;
    } else {
      cartService.removeItem(0);
      resultMessage = 'Removed item from your shopping bag.';
    }
  } else if (actionIntent.action === 'CLEAR_CART') {
    cartService.clearCart();
    resultMessage = 'Cleared all items from your shopping bag.';
  } else if (actionIntent.action === 'VIEW_CART') {
    const summary = cartService.getCartSummary();
    resultMessage = summary.itemCount > 0
      ? `You have ${summary.itemCount} item(s) in your bag totaling ₹${summary.pricing.grandTotal.toLocaleString('en-IN')}.`
      : 'Your shopping bag is currently empty.';
  }

  const cartSummary = cartService.getCartSummary();
  const completedAt = Date.now();

  return {
    cartSummary,
    response: resultMessage,
    executionTrace: [
      ...state.executionTrace,
      {
        node: 'addToCart',
        startedAt,
        completedAt,
        durationMs: completedAt - startedAt,
        details: { action: actionIntent.action, itemCount: cartSummary.itemCount }
      }
    ]
  };
}
