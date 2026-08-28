import { IERPAdapter } from './ERPAdapter';
import {
  ERPProduct,
  ERPSKU,
  ERPInventory,
  ERPWarehouse,
  ERPPrice,
  ERPAvailability,
  ERPStockStatus
} from '../../types/erp';
import { MOCK_PRODUCTS_CATALOG } from '../../data/mockProductCatalog';

export class MockERPAdapter implements IERPAdapter {
  name = 'MockERP';

  private warehouses: ERPWarehouse[] = [
    {
      warehouseId: 'HYD-01',
      name: 'Hyderabad Central Fulfillment Center',
      location: 'Hyderabad',
      region: 'South',
      serviceableRegions: ['Hyderabad', 'Telangana', 'Andhra Pradesh', 'South India', 'National']
    },
    {
      warehouseId: 'BLR-01',
      name: 'Bengaluru Tech-Hub Distribution Center',
      location: 'Bengaluru',
      region: 'South',
      serviceableRegions: ['Bengaluru', 'Karnataka', 'Chennai', 'Kerala', 'National']
    },
    {
      warehouseId: 'MUM-01',
      name: 'Mumbai Western Express Fulfillment',
      location: 'Mumbai',
      region: 'West',
      serviceableRegions: ['Mumbai', 'Maharashtra', 'Gujarat', 'Goa', 'National']
    },
    {
      warehouseId: 'DEL-01',
      name: 'Delhi NCR Mega Distribution Center',
      location: 'Delhi',
      region: 'North',
      serviceableRegions: ['Delhi', 'Gurgaon', 'Noida', 'Punjab', 'North India', 'National']
    }
  ];

  private products: Map<string, ERPProduct> = new Map();
  private skus: Map<string, ERPSKU> = new Map();
  private inventories: Map<string, ERPInventory[]> = new Map(); // key: sku -> ERPInventory[]
  private prices: Map<string, ERPPrice> = new Map(); // key: productId or sku -> ERPPrice

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    for (const p of MOCK_PRODUCTS_CATALOG) {
      const pId = p.productId || p.id!;
      const productSkus: ERPSKU[] = [];

      const sizes = p.availableSizes || p.sizes || ['One Size'];
      const colors = (p.colors || ['Standard']).map(c => (typeof c === 'string' ? c : c.name));

      for (const col of colors) {
        for (const sz of sizes) {
          const szCode = typeof sz === 'string' ? sz.replace(/\s+/g, '') : sz.size.replace(/\s+/g, '');
          const colCode = col.toUpperCase().slice(0, 3);
          const skuCode = `${pId}-${colCode}-${szCode}`;

          const skuObj: ERPSKU = {
            sku: skuCode,
            productId: pId,
            size: typeof sz === 'string' ? sz : sz.size,
            color: col,
            status: 'ACTIVE'
          };
          this.skus.set(skuCode, skuObj);
          productSkus.push(skuObj);

          // Generate multi-warehouse inventory
          const skuInventory: ERPInventory[] = [];

          // Check if catalog explicitly marked as out of stock
          const isCatalogOOS = p.stockStatus === 'OUT_OF_STOCK' || p.inventory === 0;

          if (isCatalogOOS) {
            for (const wh of this.warehouses) {
              skuInventory.push({
                sku: skuCode,
                warehouseId: wh.warehouseId,
                quantityOnHand: 4,
                quantityReserved: 4, // All stock reserved!
                quantityAvailable: 0,
                reorderPoint: 5,
                status: 'OUT_OF_STOCK',
                lastUpdated: new Date().toISOString()
              });
            }
          } else {
            // Normal in-stock product with stock distributed across warehouses
            skuInventory.push({
              sku: skuCode,
              warehouseId: 'HYD-01',
              quantityOnHand: 25,
              quantityReserved: 7,
              quantityAvailable: 18,
              reorderPoint: 10,
              status: 'AVAILABLE',
              lastUpdated: new Date().toISOString()
            });

            skuInventory.push({
              sku: skuCode,
              warehouseId: 'BLR-01',
              quantityOnHand: 15,
              quantityReserved: 3,
              quantityAvailable: 12,
              reorderPoint: 5,
              status: 'AVAILABLE',
              lastUpdated: new Date().toISOString()
            });

            skuInventory.push({
              sku: skuCode,
              warehouseId: 'MUM-01',
              quantityOnHand: 10,
              quantityReserved: 2,
              quantityAvailable: 8,
              reorderPoint: 5,
              status: 'AVAILABLE',
              lastUpdated: new Date().toISOString()
            });
          }

          this.inventories.set(skuCode, skuInventory);
        }
      }

      // Base ERP Product
      const erpProduct: ERPProduct = {
        productId: pId,
        name: p.name,
        brand: p.brand,
        category: p.category,
        subcategory: p.subcategory,
        description: p.description,
        status: 'ACTIVE',
        basePrice: p.price,
        currency: 'INR',
        skus: productSkus,
        attributes: p.attributes || {},
        lastUpdated: new Date().toISOString()
      };

      this.products.set(pId, erpProduct);

      // Authoritative Price
      const erpPrice: ERPPrice = {
        sku: productSkus[0]?.sku || `${pId}-DEFAULT`,
        productId: pId,
        currency: 'INR',
        basePrice: p.price,
        effectivePrice: p.price,
        taxRate: 0.18,
        lastUpdated: new Date().toISOString()
      };
      this.prices.set(pId, erpPrice);
    }
  }

  /**
   * Sets custom authoritative ERP price for safety testing.
   */
  setPriceOverride(productId: string, newEffectivePrice: number) {
    const existing = this.prices.get(productId);
    if (existing) {
      existing.effectivePrice = newEffectivePrice;
      existing.basePrice = newEffectivePrice;
      existing.lastUpdated = new Date().toISOString();
    }
  }

  /**
   * Sets custom authoritative stock for safety testing.
   */
  setStockOverride(productId: string, quantityAvailable: number) {
    const prod = this.products.get(productId);
    if (!prod) return;

    for (const sku of prod.skus) {
      const invList = this.inventories.get(sku.sku) || [];
      for (const inv of invList) {
        if (quantityAvailable === 0) {
          inv.quantityOnHand = 5;
          inv.quantityReserved = 5; // All reserved!
          inv.quantityAvailable = 0;
          inv.status = 'OUT_OF_STOCK';
        } else {
          inv.quantityOnHand = quantityAvailable + 2;
          inv.quantityReserved = 2;
          inv.quantityAvailable = quantityAvailable;
          inv.status = quantityAvailable > 5 ? 'AVAILABLE' : 'LOW_STOCK';
        }
        inv.lastUpdated = new Date().toISOString();
      }
    }
  }

  async getProduct(productId: string): Promise<ERPProduct | null> {
    const found = this.products.get(productId) || this.products.get(productId.toUpperCase());
    return found ? { ...found } : null;
  }

  async getProductBySKU(sku: string): Promise<ERPSKU | null> {
    const found = this.skus.get(sku);
    return found ? { ...found } : null;
  }

  async getProductVariants(productId: string): Promise<ERPSKU[]> {
    const p = await this.getProduct(productId);
    return p ? [...p.skus] : [];
  }

  async getInventory(sku: string): Promise<ERPInventory[]> {
    return this.inventories.get(sku) || [];
  }

  async getInventoryByWarehouse(sku: string, warehouseId: string): Promise<ERPInventory | null> {
    const list = this.inventories.get(sku) || [];
    const item = list.find(i => i.warehouseId === warehouseId);
    return item ? { ...item } : null;
  }

  async getPrice(productIdOrSku: string): Promise<ERPPrice | null> {
    if (this.prices.has(productIdOrSku)) {
      return { ...this.prices.get(productIdOrSku)! };
    }
    // Check if it's a SKU
    const skuObj = this.skus.get(productIdOrSku);
    if (skuObj && this.prices.has(skuObj.productId)) {
      return { ...this.prices.get(skuObj.productId)! };
    }
    return null;
  }

  async getWarehouses(): Promise<ERPWarehouse[]> {
    return [...this.warehouses];
  }

  async getAvailability(productIdOrSku: string, location?: string): Promise<ERPAvailability> {
    const startTime = Date.now();

    // Check if productId or SKU
    let product = await this.getProduct(productIdOrSku);
    let targetSku: ERPSKU | undefined;

    if (!product) {
      targetSku = (await this.getProductBySKU(productIdOrSku)) || undefined;
      if (targetSku) {
        product = await this.getProduct(targetSku.productId);
      }
    }

    if (!product) {
      return {
        productId: productIdOrSku,
        isAvailable: false,
        totalQuantityOnHand: 0,
        totalQuantityReserved: 0,
        totalQuantityAvailable: 0,
        status: 'OUT_OF_STOCK',
        effectivePrice: 0,
        currency: 'INR',
        availableWarehouses: [],
        availableSizes: [],
        availableColors: [],
        serviceableToLocation: false,
        fulfillmentEstimate: 'Unavailable',
        isCached: false,
        latencyMs: Date.now() - startTime
      };
    }

    const priceObj = await this.getPrice(product.productId);
    const effectivePrice = priceObj ? priceObj.effectivePrice : product.basePrice;

    // Aggregate inventory across all SKUs of the product (or single SKU)
    const skusToAudit = targetSku ? [targetSku] : product.skus;
    let totalOnHand = 0;
    let totalReserved = 0;
    let totalAvailable = 0;

    const warehouseMap = new Map<string, number>();
    const availableSizesSet = new Set<string>();
    const availableColorsSet = new Set<string>();

    for (const sku of skusToAudit) {
      const invList = await this.getInventory(sku.sku);
      for (const inv of invList) {
        totalOnHand += inv.quantityOnHand;
        totalReserved += inv.quantityReserved;
        totalAvailable += inv.quantityAvailable;

        if (inv.quantityAvailable > 0) {
          warehouseMap.set(
            inv.warehouseId,
            (warehouseMap.get(inv.warehouseId) || 0) + inv.quantityAvailable
          );
          if (sku.size) availableSizesSet.add(sku.size);
          if (sku.color) availableColorsSet.add(sku.color);
        }
      }
    }

    // Determine location serviceability
    let serviceable = totalAvailable > 0;
    let fulfillmentEstimate = 'Standard Delivery (2-3 days)';

    if (location && location.trim().length > 0) {
      const locNorm = location.toLowerCase().trim();
      const matchedWarehouse = this.warehouses.find(
        wh =>
          wh.location.toLowerCase().includes(locNorm) ||
          wh.serviceableRegions.some(r => r.toLowerCase().includes(locNorm))
      );

      if (matchedWarehouse) {
        const whAvail = warehouseMap.get(matchedWarehouse.warehouseId) || 0;
        serviceable = whAvail > 0;
        fulfillmentEstimate = serviceable
          ? `Express Same-Day Fulfillment from ${matchedWarehouse.location} Warehouse`
          : `Out of stock in ${matchedWarehouse.location}`;
      } else {
        // Fallback national shipping
        serviceable = totalAvailable > 0;
        fulfillmentEstimate = 'National Express Air Dispatch (1-2 days)';
      }
    }

    const availableWarehouses = Array.from(warehouseMap.entries()).map(([whId, qty]) => {
      const wh = this.warehouses.find(w => w.warehouseId === whId)!;
      return {
        warehouseId: whId,
        warehouseName: wh.name,
        location: wh.location,
        quantityAvailable: qty
      };
    });

    let stockStatus: ERPStockStatus = 'OUT_OF_STOCK';
    if (totalAvailable > 5) stockStatus = 'AVAILABLE';
    else if (totalAvailable > 0) stockStatus = 'LOW_STOCK';

    return {
      productId: product.productId,
      sku: targetSku?.sku,
      isAvailable: totalAvailable > 0 && serviceable,
      totalQuantityOnHand: totalOnHand,
      totalQuantityReserved: totalReserved,
      totalQuantityAvailable: totalAvailable,
      status: stockStatus,
      effectivePrice,
      currency: product.currency,
      availableWarehouses,
      availableSizes: Array.from(availableSizesSet),
      availableColors: Array.from(availableColorsSet),
      serviceableToLocation: serviceable,
      fulfillmentEstimate,
      isCached: false,
      latencyMs: Date.now() - startTime
    };
  }
}

export const mockERPAdapter = new MockERPAdapter();
