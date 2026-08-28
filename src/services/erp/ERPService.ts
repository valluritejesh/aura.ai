import { IERPAdapter } from './ERPAdapter';
import { mockERPAdapter } from './MockERPAdapter';
import {
  ERPProduct,
  ERPSKU,
  ERPInventory,
  ERPWarehouse,
  ERPPrice,
  ERPAvailability
} from '../../types/erp';

export interface ERPServiceOptions {
  adapter?: IERPAdapter;
  cacheTtlMs?: number; // default 60,000ms (60 seconds)
}

export interface ERPObservabilityLog {
  requestId: string;
  endpoint: string;
  targetId: string;
  durationMs: number;
  isCached: boolean;
  success: boolean;
  timestamp: string;
}

export class ERPService {
  private adapter: IERPAdapter;
  private cacheTtlMs: number;
  private availabilityCache = new Map<string, { data: ERPAvailability; cachedAt: number }>();
  private priceCache = new Map<string, { data: ERPPrice; cachedAt: number }>();
  private logs: ERPObservabilityLog[] = [];

  constructor(options?: ERPServiceOptions) {
    this.adapter = options?.adapter || mockERPAdapter;
    this.cacheTtlMs = options?.cacheTtlMs ?? 60000;
  }

  setAdapter(adapter: IERPAdapter) {
    this.adapter = adapter;
    this.clearCache();
  }

  clearCache() {
    this.availabilityCache.clear();
    this.priceCache.clear();
  }

  getLogs(): ERPObservabilityLog[] {
    return [...this.logs];
  }

  /**
   * Retrieves operational availability, stock levels, warehouse locations,
   * size/color variants, and location serviceability with short-TTL caching.
   */
  async getAvailability(productIdOrSku: string, location?: string): Promise<ERPAvailability> {
    const startTime = Date.now();
    const requestId = `erp-req-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const cacheKey = `${productIdOrSku}_${location || 'ALL'}`.toUpperCase();

    // 1. Check Safe Read Cache
    const cachedEntry = this.availabilityCache.get(cacheKey);
    if (cachedEntry && Date.now() - cachedEntry.cachedAt < this.cacheTtlMs) {
      this.recordLog(requestId, 'getAvailability', productIdOrSku, Date.now() - startTime, true, true);
      return {
        ...cachedEntry.data,
        isCached: true,
        cachedAt: new Date(cachedEntry.cachedAt).toISOString(),
        latencyMs: Date.now() - startTime
      };
    }

    // 2. Fetch from ERP Adapter
    try {
      const liveData = await this.adapter.getAvailability(productIdOrSku, location);
      this.availabilityCache.set(cacheKey, { data: liveData, cachedAt: Date.now() });

      this.recordLog(requestId, 'getAvailability', productIdOrSku, Date.now() - startTime, false, true);
      return {
        ...liveData,
        isCached: false,
        latencyMs: Date.now() - startTime
      };
    } catch (err) {
      console.error(`[ERPService] Failed to query ERP availability for ${productIdOrSku}:`, err);
      this.recordLog(requestId, 'getAvailability', productIdOrSku, Date.now() - startTime, false, false);

      // Safe Degradation: Never hallucinate stock upon ERP outage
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
        fulfillmentEstimate: 'Live availability is temporarily unavailable.',
        isCached: false,
        latencyMs: Date.now() - startTime
      };
    }
  }

  /**
   * Retrieves authoritative operational price with caching.
   */
  async getPrice(productIdOrSku: string): Promise<ERPPrice | null> {
    const startTime = Date.now();
    const requestId = `erp-req-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const cacheKey = productIdOrSku.toUpperCase();

    const cached = this.priceCache.get(cacheKey);
    if (cached && Date.now() - cached.cachedAt < this.cacheTtlMs) {
      this.recordLog(requestId, 'getPrice', productIdOrSku, Date.now() - startTime, true, true);
      return cached.data;
    }

    try {
      const price = await this.adapter.getPrice(productIdOrSku);
      if (price) {
        this.priceCache.set(cacheKey, { data: price, cachedAt: Date.now() });
      }
      this.recordLog(requestId, 'getPrice', productIdOrSku, Date.now() - startTime, false, true);
      return price;
    } catch (err) {
      console.error(`[ERPService] Price query error for ${productIdOrSku}:`, err);
      this.recordLog(requestId, 'getPrice', productIdOrSku, Date.now() - startTime, false, false);
      return null;
    }
  }

  async getProduct(productId: string): Promise<ERPProduct | null> {
    return this.adapter.getProduct(productId);
  }

  async getProductVariants(productId: string): Promise<ERPSKU[]> {
    return this.adapter.getProductVariants(productId);
  }

  async getWarehouses(): Promise<ERPWarehouse[]> {
    return this.adapter.getWarehouses();
  }

  private recordLog(
    requestId: string,
    endpoint: string,
    targetId: string,
    durationMs: number,
    isCached: boolean,
    success: boolean
  ) {
    this.logs.push({
      requestId,
      endpoint,
      targetId,
      durationMs,
      isCached,
      success,
      timestamp: new Date().toISOString()
    });
    if (this.logs.length > 500) {
      this.logs.shift();
    }
  }
}

export const erpService = new ERPService();
