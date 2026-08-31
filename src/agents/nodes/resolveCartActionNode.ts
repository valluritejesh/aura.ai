import { ShoppingAgentState } from '../state/ShoppingAgentState';
import { CartActionIntent, CartActionType } from '../../types/cart';

export async function resolveCartActionNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();
  const q = state.query.toLowerCase().trim();

  let action: CartActionType = 'VIEW_CART';
  let quantity = 1;
  let size: string | undefined;
  let color: string | undefined;
  let targetIndex: number | undefined;
  let location: string | undefined;

  // 1. Detect Action
  if (q.includes('prepare order') || q.includes('prepare my order') || q.includes('checkout') || q.includes('ready to order')) {
    action = 'PREPARE_ORDER';
  } else if (q.includes('clear cart') || q.includes('empty cart') || q.includes('clear my bag')) {
    action = 'CLEAR_CART';
  } else if (q.includes('remove') || q.includes('delete') || q.includes('take out')) {
    action = 'REMOVE_FROM_CART';
  } else if (q.includes('change size') || q.includes('size to')) {
    action = 'CHANGE_SIZE';
  } else if (q.includes('change color') || q.includes('color to')) {
    action = 'CHANGE_COLOR';
  } else if (q.includes('add') || q.includes('buy') || q.includes('put') || q.includes('get')) {
    action = 'ADD_TO_CART';
  } else if (q.includes('cart') || q.includes('bag') || q.includes('show cart') || q.includes('view cart')) {
    action = 'VIEW_CART';
  }

  // 2. Quantity Extraction
  const qtyMatch = q.match(/(?:add|quantity|qty|need|want|order)\s+(\d+|two|three|four|five|six|a pair of|2|3|4|5)/i);
  if (qtyMatch) {
    const val = qtyMatch[1].toLowerCase();
    if (val === 'two' || val === 'a pair of') quantity = 2;
    else if (val === 'three') quantity = 3;
    else if (val === 'four') quantity = 4;
    else if (val === 'five') quantity = 5;
    else if (!isNaN(Number(val))) quantity = Number(val);
  } else {
    const directNum = q.match(/\b(\d+)\s+(?:of those|units|pairs|items|pieces)\b/i);
    if (directNum) quantity = Number(directNum[1]);
  }

  // 3. Size Extraction
  const sizeMatch = q.match(/\bsize\s+(\d+|[smlex]{1,3}|uk\s*\d+|us\s*\d+)\b/i) || q.match(/\b(uk\s*\d+|us\s*\d+)\b/i);
  if (sizeMatch) {
    size = sizeMatch[1].replace(/uk|us/i, '').trim();
  }

  // 4. Color Extraction
  const colors = ['black', 'blue', 'navy', 'white', 'brown', 'tan', 'red', 'green', 'gold', 'silver', 'onyx', 'charcoal'];
  for (const c of colors) {
    if (q.includes(c)) {
      color = c;
      break;
    }
  }

  // 5. Ordinal Index (for additions / removals / modifications)
  if (
    q.includes('first one') ||
    q.includes('1st one') ||
    q.includes('first item') ||
    q.includes('1st item') ||
    q.includes('the first')
  ) {
    targetIndex = 0;
  } else if (
    q.includes('second one') ||
    q.includes('2nd one') ||
    q.includes('second item') ||
    q.includes('2nd item') ||
    q.includes('the second')
  ) {
    targetIndex = 1;
  } else if (
    q.includes('third one') ||
    q.includes('3rd one') ||
    q.includes('third item') ||
    q.includes('3rd item') ||
    q.includes('the third')
  ) {
    targetIndex = 2;
  }

  // 6. Location
  if (q.includes('hyderabad')) location = 'Hyderabad';
  else if (q.includes('mumbai')) location = 'Mumbai';
  else if (q.includes('bengaluru') || q.includes('bangalore')) location = 'Bengaluru';
  else if (q.includes('delhi')) location = 'Delhi';

  const cartActionIntent: CartActionIntent = {
    action,
    quantity,
    size,
    color,
    targetItemIndex: targetIndex,
    location,
    rawCommand: state.query,
    confidence: 0.95
  };

  const completedAt = Date.now();
  return {
    cartAction: cartActionIntent,
    executionTrace: [
      ...state.executionTrace,
      {
        node: 'resolveCartAction',
        startedAt,
        completedAt,
        durationMs: completedAt - startedAt,
        details: { action, quantity, size, color, location }
      }
    ]
  };
}
