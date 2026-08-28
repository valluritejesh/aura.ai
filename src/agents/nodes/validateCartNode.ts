import { ShoppingAgentState } from '../state/ShoppingAgentState';
import { cartService } from '../../services/cart/CartService';
import { CartValidationResult } from '../../types/cart';

export async function validateCartNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();
  const targetSku = state.targetSku;
  const product = state.candidateProducts?.[0];
  const actionIntent = state.cartAction;

  if (!targetSku || !product || !actionIntent) {
    return {
      executionTrace: [
        ...state.executionTrace,
        {
          node: 'validateCart',
          startedAt,
          completedAt: Date.now(),
          durationMs: 0,
          details: { skipped: true }
        }
      ]
    };
  }

  const pId = product.productId || product.id!;
  const quantity = actionIntent.quantity || 1;
  const location = actionIntent.location;

  const validation: CartValidationResult = await cartService.validateItemAddition(
    pId,
    targetSku,
    quantity,
    product.price,
    location
  );

  const completedAt = Date.now();
  return {
    cartValidation: validation,
    executionTrace: [
      ...state.executionTrace,
      {
        node: 'validateCart',
        startedAt,
        completedAt,
        durationMs: completedAt - startedAt,
        details: { code: validation.code, isValid: validation.isValid, sku: targetSku }
      }
    ]
  };
}
