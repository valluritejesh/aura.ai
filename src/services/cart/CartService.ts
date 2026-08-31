import {
  CartItem,
  CartPricing,
  CartSummary,
  CartValidationResult,
  OrderPreview
} from '../../types/cart';
import { Product } from '../../types/product';
import { ERPService, erpService } from '../erp/ERPService';
import { productRepository } from '../../repositories/ProductRepository';

export class CartService {
  private items: Map<string, CartItem> = new Map(); // key: sku

  constructor(private erp: ERPService = erpService) {}

  getItems(): CartItem[] {
    return Array.from(this.items.values());
  }

  getCartSummary(): CartSummary {
    const items = this.getItems();
    const pricing = this.calculatePricing(items);
    return {
      items,
      itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
      pricing,
      isValid: items.every(i => i.inventoryStatus !== 'OUT_OF_STOCK'),
      validationWarnings: items
        .filter(i => i.inventoryStatus === 'LOW_STOCK')
        .map(i => `Low stock warning for ${i.name} (${i.selectedColor}, ${i.selectedSize})`),
      lastUpdated: new Date().toISOString()
    };
  }

  calculatePricing(items: CartItem[]): CartPricing {
    const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const discount = items.reduce((sum, item) => {
      if (item.originalPrice && item.originalPrice > item.unitPrice) {
        return sum + (item.originalPrice - item.unitPrice) * item.quantity;
      }
      return sum;
    }, 0);
    const deliveryFee = subtotal > 5000 || items.length === 0 ? 0 : 499;
    const estimatedTax = Math.round(subtotal * 0.18); // 18% GST estimate
    const grandTotal = subtotal + deliveryFee;

    return {
      subtotal,
      discount,
      estimatedTax,
      deliveryFee,
      grandTotal,
      currency: 'INR'
    };
  }

  /**
   * Resolves productId + color + size to an exact ERP SKU.
   * If variant options are ambiguous or missing, returns list of valid choices.
   */
  async resolveSKU(
    productId: string,
    color?: string,
    size?: string
  ): Promise<{
    sku?: string;
    product?: Product;
    isAmbiguous: boolean;
    availableSizes: string[];
    availableColors: string[];
    message?: string;
  }> {
    const product = await productRepository.getById(productId);
    if (!product) {
      return { isAmbiguous: false, availableSizes: [], availableColors: [], message: 'Product not found in catalog.' };
    }

    const erpSkus = await this.erp.getProductVariants(productId);
    if (erpSkus.length === 0) {
      return { isAmbiguous: false, availableSizes: [], availableColors: [], message: 'No ERP SKUs configured for product.' };
    }

    const availableSizes = Array.from(new Set(erpSkus.map(s => s.size).filter(Boolean))) as string[];
    const availableColors = Array.from(new Set(erpSkus.map(s => s.color).filter(Boolean))) as string[];

    // 1. If only 1 SKU exists overall, uniquely resolved
    if (erpSkus.length === 1) {
      return {
        sku: erpSkus[0].sku,
        product,
        isAmbiguous: false,
        availableSizes,
        availableColors
      };
    }

    // 2. Filter SKUs by color if provided
    let matchingSkus = erpSkus;
    if (color) {
      const cNorm = color.toLowerCase().trim();
      const colorMatches = matchingSkus.filter(s => {
        const sCol = (s.color || '').toLowerCase();
        return sCol.includes(cNorm) || cNorm.includes(sCol);
      });
      if (colorMatches.length > 0) {
        matchingSkus = colorMatches;
      }
    }

    // 3. Filter SKUs by size if provided
    if (size) {
      const sNorm = size.toLowerCase().trim();
      const sizeMatches = matchingSkus.filter(s => {
        const sSz = (s.size || '').toLowerCase();
        return sSz === sNorm || sSz.includes(sNorm) || sNorm.includes(sSz);
      });
      if (sizeMatches.length > 0) {
        matchingSkus = sizeMatches;
      }
    }

    // 4. Check resolution outcome
    if (matchingSkus.length === 1) {
      return {
        sku: matchingSkus[0].sku,
        product,
        isAmbiguous: false,
        availableSizes,
        availableColors
      };
    }

    if (matchingSkus.length > 1) {
      return {
        product,
        isAmbiguous: true,
        availableSizes: Array.from(new Set(matchingSkus.map(s => s.size).filter(Boolean))) as string[],
        availableColors: Array.from(new Set(matchingSkus.map(s => s.color).filter(Boolean))) as string[],
        message: !size
          ? `Please specify a size for ${product.name}. Available sizes: ${availableSizes.join(', ')}.`
          : `Please specify a color for ${product.name}. Available colors: ${availableColors.join(', ')}.`
      };
    }

    return {
      product,
      isAmbiguous: false,
      availableSizes,
      availableColors,
      message: `Selected variant (${color || 'default'}, ${size || 'default'}) is not available.`
    };
  }

  /**
   * Deterministically validates SKU existence, active status, authoritative price,
   * available stock, and warehouse serviceability against ERP.
   */
  async validateItemAddition(
    productId: string,
    sku: string,
    quantity = 1,
    requestedPrice?: number,
    location?: string
  ): Promise<CartValidationResult> {
    const erpAvailability = await this.erp.getAvailability(sku, location);

    // 1. Stock Status Check
    if (!erpAvailability.isAvailable || erpAvailability.totalQuantityAvailable <= 0) {
      return {
        isValid: false,
        code: 'OUT_OF_STOCK',
        message: `SKU ${sku} is currently out of stock.`,
        resolvedSku: sku,
        availableQuantity: 0,
        requestedQuantity: quantity
      };
    }

    // 2. Quantity Limit Check
    if (quantity > erpAvailability.totalQuantityAvailable) {
      return {
        isValid: false,
        code: 'QUANTITY_EXCEEDED',
        message: `Only ${erpAvailability.totalQuantityAvailable} units are currently available in stock. Would you like to add ${erpAvailability.totalQuantityAvailable}?`,
        resolvedSku: sku,
        availableQuantity: erpAvailability.totalQuantityAvailable,
        requestedQuantity: quantity
      };
    }

    // 3. Price Change Verification (ERP operational price vs requested/catalog price)
    if (requestedPrice && Math.abs(requestedPrice - erpAvailability.effectivePrice) > 1) {
      return {
        isValid: false,
        code: 'PRICE_CHANGED',
        message: `Price update: The catalog price was ₹${requestedPrice.toLocaleString('en-IN')}, but authoritative ERP price is ₹${erpAvailability.effectivePrice.toLocaleString('en-IN')}.`,
        resolvedSku: sku,
        oldPrice: requestedPrice,
        newPrice: erpAvailability.effectivePrice,
        availableQuantity: erpAvailability.totalQuantityAvailable,
        requestedQuantity: quantity
      };
    }

    // 4. Warehouse Serviceability Check
    if (location && !erpAvailability.serviceableToLocation) {
      return {
        isValid: false,
        code: 'SERVICE_UNAVAILABLE',
        message: `SKU ${sku} cannot be fulfilled to ${location}.`,
        resolvedSku: sku
      };
    }

    const topWh = erpAvailability.availableWarehouses[0];

    return {
      isValid: true,
      code: 'VALID',
      message: 'Item verified and ready for cart.',
      resolvedSku: sku,
      availableQuantity: erpAvailability.totalQuantityAvailable,
      requestedQuantity: quantity,
      newPrice: erpAvailability.effectivePrice,
      suggestedWarehouse: topWh ? topWh.warehouseId : undefined
    };
  }

  /**
   * Adds an item to the cart after deterministic ERP verification.
   */
  async addItem(
    product: Product,
    sku: string,
    size: string,
    color: string,
    quantity = 1,
    warehouseId?: string,
    warehouseLocation?: string
  ): Promise<{ success: boolean; cart: CartSummary; message: string }> {
    const validQty = Math.max(1, Math.floor(quantity || 1));
    if (!sku || sku.trim().length === 0) {
      return {
        success: false,
        cart: this.getCartSummary(),
        message: 'Cannot add item to bag: Invalid SKU.'
      };
    }

    const erpAvail = await this.erp.getAvailability(sku);
    if (!erpAvail.isAvailable || erpAvail.totalQuantityAvailable <= 0) {
      return {
        success: false,
        cart: this.getCartSummary(),
        message: `Cannot add to bag: SKU ${sku} is currently out of stock.`
      };
    }

    const unitPrice = erpAvail.effectivePrice || product.price;

    const existing = this.items.get(sku);
    if (existing) {
      existing.quantity += validQty;
      existing.totalPrice = existing.quantity * unitPrice;
      existing.inventoryStatus = erpAvail.status;
      existing.lastVerifiedAt = new Date().toISOString();
    } else {
      const topWh = erpAvail.availableWarehouses[0];
      const newItem: CartItem = {
        id: `cart-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        productId: product.productId || product.id!,
        sku,
        name: product.name,
        brand: product.brand,
        image: product.thumbnail || product.images?.[0] || '',
        quantity: validQty,
        selectedSize: size,
        selectedColor: color,
        unitPrice,
        originalPrice: product.originalPrice,
        totalPrice: unitPrice * validQty,
        inventoryStatus: erpAvail.status,
        warehouseId: warehouseId || topWh?.warehouseId || 'HYD-01',
        warehouseLocation: warehouseLocation || topWh?.location || 'Hyderabad',
        product,
        lastVerifiedAt: new Date().toISOString()
      };
      this.items.set(sku, newItem);
    }

    return {
      success: true,
      cart: this.getCartSummary(),
      message: `Added ${validQty}x ${product.name} (${color}, Size ${size}) to your bag.`
    };
  }

  removeItem(skuOrIndex: string | number): CartSummary {
    if (typeof skuOrIndex === 'number') {
      const items = this.getItems();
      const target = items[skuOrIndex];
      if (target) {
        this.items.delete(target.sku);
      }
    } else {
      this.items.delete(skuOrIndex);
    }
    return this.getCartSummary();
  }

  updateQuantity(sku: string, newQuantity: number): CartSummary {
    const item = this.items.get(sku);
    if (item) {
      if (newQuantity <= 0) {
        this.items.delete(sku);
      } else {
        item.quantity = newQuantity;
        item.totalPrice = item.unitPrice * newQuantity;
        item.lastVerifiedAt = new Date().toISOString();
      }
    }
    return this.getCartSummary();
  }

  clearCart(): CartSummary {
    this.items.clear();
    return this.getCartSummary();
  }

  /**
   * Generates a non-binding, comprehensive order preview.
   * STRICTLY DOES NOT PLACE ORDERS OR MUTATE PAYMENT.
   */
  async prepareOrderPreview(location?: string): Promise<OrderPreview> {
    const items = this.getItems();
    const pricing = this.calculatePricing(items);

    const itemPreviews = [];
    for (const item of items) {
      const avail = await this.erp.getAvailability(item.sku, location);
      itemPreviews.push({
        sku: item.sku,
        productId: item.productId,
        name: item.name,
        variant: `${item.selectedColor} · Size ${item.selectedSize}`,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        totalPrice: item.totalPrice,
        warehouse: item.warehouseLocation || 'Hyderabad Central DC',
        availability: avail.isAvailable ? 'In Stock (Ready for Dispatch)' : 'Out of Stock'
      });
    }

    return {
      orderPreviewId: `ORD-PREVIEW-${Date.now().toString(36).toUpperCase()}`,
      items: itemPreviews,
      deliveryEstimate: location
        ? `Express Delivery to ${location} (1-2 business days)`
        : 'Standard Express Dispatch (2-3 business days)',
      deliveryAddress: location ? `${location}, India` : 'Saved Default Shipping Address',
      pricing,
      isReadyForCheckout: items.length > 0 && items.every(i => i.inventoryStatus !== 'OUT_OF_STOCK'),
      notice: 'This is an order preview. No charges have been made. Please review and confirm.',
      generatedAt: new Date().toISOString()
    };
  }
}

export const cartService = new CartService();
