import { ShoppingAgentState } from '../state/ShoppingAgentState';
import { cartService } from '../../services/cart/CartService';

export async function prepareOrderNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();
  const location = state.cartAction?.location;
  const orderPreview = await cartService.prepareOrderPreview(location);

  const responseText = [
    `✦ Order Preview Prepared (${orderPreview.orderPreviewId})`,
    `Items in Order: ${orderPreview.items.length}`,
    ...orderPreview.items.map(
      i => `• ${i.name} (${i.variant}) — ${i.quantity}x @ ₹${i.unitPrice.toLocaleString('en-IN')} [Fulfillment: ${i.warehouse}]`
    ),
    `Subtotal: ₹${orderPreview.pricing.subtotal.toLocaleString('en-IN')}`,
    `Delivery: ${orderPreview.pricing.deliveryFee === 0 ? 'FREE' : `₹${orderPreview.pricing.deliveryFee}`}`,
    `Estimated GST (18%): ₹${orderPreview.pricing.estimatedTax.toLocaleString('en-IN')}`,
    `Grand Total: ₹${orderPreview.pricing.grandTotal.toLocaleString('en-IN')}`,
    `Delivery: ${orderPreview.deliveryEstimate}`,
    `Notice: ${orderPreview.notice}`
  ].join('\n');

  const completedAt = Date.now();
  return {
    orderPreview,
    response: responseText,
    executionTrace: [
      ...state.executionTrace,
      {
        node: 'prepareOrder',
        startedAt,
        completedAt,
        durationMs: completedAt - startedAt,
        details: { orderPreviewId: orderPreview.orderPreviewId, grandTotal: orderPreview.pricing.grandTotal }
      }
    ]
  };
}
