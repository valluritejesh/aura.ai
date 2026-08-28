export type ERPProductStatus = 'ACTIVE' | 'DISCONTINUED' | 'DRAFT' | 'SUSPENDED';

export type ERPStockStatus = 'AVAILABLE' | 'LOW_STOCK' | 'OUT_OF_STOCK';

export interface ERPSKU {
  sku: string;
  productId: string;
  size?: string;
  color?: string;
  barcode?: string;
  weightGrams?: number;
  status: ERPProductStatus;
}

export interface ERPWarehouse {
  warehouseId: string;
  name: string;
  location: string;
  region: string;
  serviceableRegions: string[];
}

export interface ERPInventory {
  sku: string;
  warehouseId: string;
  quantityOnHand: number;
  quantityReserved: number;
  quantityAvailable: number; // onHand - reserved
  reorderPoint: number;
  status: ERPStockStatus;
  lastUpdated: string;
}

export interface ERPPrice {
  sku: string;
  productId: string;
  currency: string;
  basePrice: number;
  salePrice?: number;
  taxRate: number;
  effectivePrice: number;
  lastUpdated: string;
}

export interface ERPProduct {
  productId: string;
  name: string;
  brand: string;
  category: string;
  subcategory: string;
  description: string;
  status: ERPProductStatus;
  basePrice: number;
  currency: string;
  skus: ERPSKU[];
  attributes: Record<string, any>;
  lastUpdated: string;
}

export interface ERPAvailability {
  productId: string;
  sku?: string;
  isAvailable: boolean;
  totalQuantityOnHand: number;
  totalQuantityReserved: number;
  totalQuantityAvailable: number;
  status: ERPStockStatus;
  effectivePrice: number;
  currency: string;
  availableWarehouses: {
    warehouseId: string;
    warehouseName: string;
    location: string;
    quantityAvailable: number;
  }[];
  availableSizes: string[];
  availableColors: string[];
  serviceableToLocation: boolean;
  fulfillmentEstimate: string;
  isCached: boolean;
  cachedAt?: string;
  latencyMs: number;
}
