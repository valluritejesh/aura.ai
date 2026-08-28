import {
  ERPProduct,
  ERPSKU,
  ERPInventory,
  ERPWarehouse,
  ERPPrice,
  ERPAvailability
} from '../../types/erp';

export interface IERPAdapter {
  name: string;

  /**
   * Retrieves product master record by product ID.
   */
  getProduct(productId: string): Promise<ERPProduct | null>;

  /**
   * Retrieves specific SKU record by SKU code.
   */
  getProductBySKU(sku: string): Promise<ERPSKU | null>;

  /**
   * Retrieves all SKU variants belonging to a product.
   */
  getProductVariants(productId: string): Promise<ERPSKU[]>;

  /**
   * Retrieves inventory levels across all warehouses for a given SKU.
   */
  getInventory(sku: string): Promise<ERPInventory[]>;

  /**
   * Retrieves inventory for a specific SKU in a given warehouse.
   */
  getInventoryByWarehouse(sku: string, warehouseId: string): Promise<ERPInventory | null>;

  /**
   * Calculates comprehensive operational availability, stock levels,
   * price, variant options, and warehouse routing for a product/SKU.
   */
  getAvailability(productIdOrSku: string, location?: string): Promise<ERPAvailability>;

  /**
   * Retrieves authoritative operational pricing for a product or SKU.
   */
  getPrice(productIdOrSku: string): Promise<ERPPrice | null>;

  /**
   * Lists all operational distribution centers and warehouses.
   */
  getWarehouses(): Promise<ERPWarehouse[]>;
}
