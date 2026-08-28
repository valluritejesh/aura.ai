import { Product } from './product';
import { ERPStockStatus } from './erp';

export type CartActionType =
  | 'ADD_TO_CART'
  | 'REMOVE_FROM_CART'
  | 'UPDATE_QUANTITY'
  | 'CHANGE_SIZE'
  | 'CHANGE_COLOR'
  | 'VIEW_CART'
  | 'CLEAR_CART'
  | 'PREPARE_ORDER';

export interface CartItemVariant {
  size?: string;
  color?: string;
  sku: string;
}

export interface CartItem {
  id: string;
  productId: string;
  sku: string;
  name: string;
  brand: string;
  image: string;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
  unitPrice: number;
  originalPrice?: number;
  totalPrice: number;
  inventoryStatus: ERPStockStatus;
  warehouseId?: string;
  warehouseLocation?: string;
  product: Product;
  lastVerifiedAt: string;
}

export interface CartPricing {
  subtotal: number;
  discount: number;
  estimatedTax: number;
  deliveryFee: number;
  grandTotal: number;
  currency: string;
}

export interface CartValidationResult {
  isValid: boolean;
  code: 'VALID' | 'AMBIGUOUS_VARIANT' | 'INVALID_SIZE' | 'INVALID_COLOR' | 'OUT_OF_STOCK' | 'QUANTITY_EXCEEDED' | 'PRICE_CHANGED' | 'PRODUCT_NOT_FOUND' | 'SERVICE_UNAVAILABLE';
  message: string;
  resolvedSku?: string;
  availableQuantity?: number;
  requestedQuantity?: number;
  oldPrice?: number;
  newPrice?: number;
  availableSizes?: string[];
  availableColors?: string[];
  suggestedWarehouse?: string;
}

export interface CartSummary {
  items: CartItem[];
  itemCount: number;
  pricing: CartPricing;
  isValid: boolean;
  validationWarnings: string[];
  lastUpdated: string;
}

export interface OrderPreview {
  orderPreviewId: string;
  items: {
    sku: string;
    productId: string;
    name: string;
    variant: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    warehouse: string;
    availability: string;
  }[];
  deliveryEstimate: string;
  deliveryAddress?: string;
  pricing: CartPricing;
  isReadyForCheckout: boolean;
  notice: string;
  generatedAt: string;
}

export interface CartActionIntent {
  action: CartActionType;
  productId?: string;
  productNameQuery?: string;
  sku?: string;
  color?: string;
  size?: string;
  quantity?: number;
  targetItemIndex?: number;
  location?: string;
  rawCommand: string;
  confidence: number;
}
