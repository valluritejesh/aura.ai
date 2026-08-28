import { ShoppingAgentState } from '../state/ShoppingAgentState';
import { cartService } from '../../services/cart/CartService';

export async function calculateCartNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();
  const cartSummary = cartService.getCartSummary();
  const completedAt = Date.now();

  return {
    cartSummary,
    executionTrace: [
      ...state.executionTrace,
      {
        node: 'calculateCart',
        startedAt,
        completedAt,
        durationMs: completedAt - startedAt,
        details: {
          itemCount: cartSummary.itemCount,
          grandTotal: cartSummary.pricing.grandTotal
        }
      }
    ]
  };
}
