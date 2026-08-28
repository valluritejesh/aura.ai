import { ShoppingAgentState } from '../state/ShoppingAgentState';
import { inventoryService } from '../../services/InventoryService';
import { Product } from '../../types/product';

export async function validateInventoryNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();

  try {
    const candidateList = state.personalizedProducts.length > 0
      ? state.personalizedProducts.map(p => p.product)
      : state.rankedProducts.map(p => p.product);

    if (candidateList.length === 0) {
      const completedAt = Date.now();
      return {
        validInventoryProducts: [],
        executionTrace: [
          ...state.executionTrace,
          {
            node: 'validateInventory',
            startedAt,
            completedAt,
            durationMs: completedAt - startedAt,
            details: { validStockCount: 0 }
          }
        ]
      };
    }

    // Verify stock availability for top candidates
    const validProducts: Product[] = [];
    for (const p of candidateList) {
      const pId = p.productId || p.id!;
      const isAvailable = await inventoryService.checkAvailability(pId);
      if (isAvailable && p.stockStatus !== 'OUT_OF_STOCK') {
        validProducts.push(p);
      }
    }

    const completedAt = Date.now();
    return {
      validInventoryProducts: validProducts,
      executionTrace: [
        ...state.executionTrace,
        {
          node: 'validateInventory',
          startedAt,
          completedAt,
          durationMs: completedAt - startedAt,
          details: {
            inputCount: candidateList.length,
            validStockCount: validProducts.length,
            filteredOutCount: candidateList.length - validProducts.length
          }
        }
      ]
    };
  } catch (err: any) {
    const completedAt = Date.now();
    return {
      errors: [...state.errors, `validateInventory error: ${err?.message || err}`],
      executionTrace: [
        ...state.executionTrace,
        {
          node: 'validateInventory',
          startedAt,
          completedAt,
          durationMs: completedAt - startedAt,
          details: { error: String(err) }
        }
      ]
    };
  }
}
