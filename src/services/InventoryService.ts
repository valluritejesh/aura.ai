import { StockStatus, Product } from '../types/product';
import { productRepository } from '../repositories/ProductRepository';
import { ERPService, erpService } from './erp/ERPService';

export interface IInventoryService {
  getInventory(productId: string): Promise<number>;
  checkAvailability(productId: string, size?: string, color?: string, quantity?: number): Promise<boolean>;
  updateInventory(productId: string, quantityToDeduct: number, size?: string, color?: string): Promise<boolean>;
  getLowStockProducts(): Promise<Product[]>;
  getOutOfStockProducts(): Promise<Product[]>;
  calculateStockStatus(inventoryCount: number): StockStatus;
}

export class InventoryService implements IInventoryService {
  constructor(private erp: ERPService = erpService) {}

  calculateStockStatus(inventoryCount: number): StockStatus {
    if (inventoryCount > 10) return 'IN_STOCK';
    if (inventoryCount >= 1) return 'LOW_STOCK';
    return 'OUT_OF_STOCK';
  }

  async getInventory(productId: string): Promise<number> {
    const availability = await this.erp.getAvailability(productId);
    return availability.totalQuantityAvailable;
  }

  async checkAvailability(
    productId: string,
    size?: string,
    color?: string,
    quantity = 1
  ): Promise<boolean> {
    const availability = await this.erp.getAvailability(productId);
    if (!availability.isAvailable || availability.totalQuantityAvailable < quantity) {
      return false;
    }

    // Check size validity against ERP SKUs if specified
    if (size && availability.availableSizes && availability.availableSizes.length > 0) {
      const hasSize = availability.availableSizes.some(s => s.toLowerCase() === size.toLowerCase());
      if (!hasSize) return false;
    }

    // Check color validity against ERP SKUs if specified
    if (color && availability.availableColors && availability.availableColors.length > 0) {
      const hasColor = availability.availableColors.some(c => c.toLowerCase().includes(color.toLowerCase()));
      if (!hasColor) return false;
    }

    return true;
  }

  async updateInventory(
    productId: string,
    quantityToDeduct: number,
    size?: string,
    color?: string
  ): Promise<boolean> {
    const isAvailable = await this.checkAvailability(productId, size, color, quantityToDeduct);
    return isAvailable;
  }

  async getLowStockProducts(): Promise<Product[]> {
    const all = await productRepository.getAll();
    const results: Product[] = [];
    for (const p of all) {
      const stock = await this.getInventory(p.productId);
      if (stock >= 1 && stock <= 10) {
        results.push(p);
      }
    }
    return results;
  }

  async getOutOfStockProducts(): Promise<Product[]> {
    const all = await productRepository.getAll();
    const results: Product[] = [];
    for (const p of all) {
      const stock = await this.getInventory(p.productId);
      if (stock === 0) {
        results.push(p);
      }
    }
    return results;
  }
}

export const inventoryService = new InventoryService();
