import { ShoppingAgentState } from '../state/ShoppingAgentState';

export type ShoppingNodeName =
  | 'understandIntent'
  | 'validateIntent'
  | 'clarificationResponse'
  | 'retrieveProducts'
  | 'rankProducts'
  | 'personalizeResults'
  | 'validateInventory'
  | 'noResultsResponse'
  | 'generateResponse'
  | 'errorHandler'
  | '__end__';

export function routeAfterIntentValidation(state: ShoppingAgentState): ShoppingNodeName {
  if (state.clarificationNeeded) {
    return 'clarificationResponse';
  }
  return 'retrieveProducts';
}

export function routeAfterInventoryValidation(state: ShoppingAgentState): ShoppingNodeName {
  if (!state.validInventoryProducts || state.validInventoryProducts.length === 0) {
    return 'noResultsResponse';
  }
  return 'generateResponse';
}
