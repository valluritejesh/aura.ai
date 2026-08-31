import { ERPService, erpService } from './ERPService';
import { Product } from '../../types/product';
import { productRepository } from '../../repositories/ProductRepository';

export class ProductSyncService {
  constructor(private erp: ERPService = erpService) {}

  /**
   * Synchronizes and normalizes an ERP Product master into our search-optimized Product domain model.
   */
  async syncProductToCatalog(productId: string): Promise<Product | null> {
    const erpProd = await this.erp.getProduct(productId);
    if (!erpProd) return null;

    const availability = await this.erp.getAvailability(productId);
    const existing = await productRepository.getById(productId);

    const syncedProduct: Product = {
      productId: erpProd.productId,
      id: erpProd.productId,
      sku: existing?.sku || `AUR-${erpProd.productId}`,
      name: erpProd.name,
      brand: erpProd.brand,
      category: erpProd.category,
      subcategory: erpProd.subcategory,
      description: erpProd.description,
      shortDescription: existing?.shortDescription || erpProd.description.slice(0, 120),
      semanticDescription: existing?.semanticDescription || `${erpProd.name} by ${erpProd.brand} in ${erpProd.category}.`,
      price: availability.effectivePrice,
      originalPrice: existing?.originalPrice || availability.effectivePrice,
      currency: erpProd.currency,
      discountPercentage: existing?.discountPercentage || 0,
      images: existing?.images || ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80'],
      thumbnail: existing?.thumbnail || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
      colors: existing?.colors || erpProd.skus.map(s => s.color || 'Standard'),
      sizes: existing?.sizes || erpProd.skus.map(s => s.size || 'One Size'),
      availableSizes: availability.availableSizes,
      material: existing?.material || 'Synthetic Performance Blend',
      materials: existing?.materials || [existing?.material || 'Synthetic Performance Blend'],
      rating: existing?.rating || 4.8,
      reviewCount: existing?.reviewCount || 100,
      stockStatus: availability.status === 'AVAILABLE' ? 'IN_STOCK' : (availability.status === 'LOW_STOCK' ? 'LOW_STOCK' : 'OUT_OF_STOCK'),
      inventoryCount: availability.totalQuantityAvailable,
      inventory: availability.totalQuantityAvailable,
      popularityScore: existing?.popularityScore || 90,
      createdAt: existing?.createdAt || new Date().toISOString(),
      tags: existing?.tags || [erpProd.category.toLowerCase(), erpProd.subcategory.toLowerCase()],
      searchKeywords: existing?.searchKeywords || [erpProd.name.toLowerCase(), erpProd.brand.toLowerCase(), erpProd.category.toLowerCase()],
      style: existing?.style || ['modern'],
      occasion: existing?.occasion || ['lifestyle'],
      occasions: existing?.occasions || ['lifestyle'],
      useCases: existing?.useCases || ['Daily use'],
      weatherSuitability: existing?.weatherSuitability || ['All-Weather'],
      season: existing?.season || 'All-Season',
      features: existing?.features || ['Authentic ERP Verified'],
      gender: existing?.gender || 'Unisex',
      featured: existing?.featured || false,
      trending: existing?.trending || false,
      attributes: {
        ...existing?.attributes,
        ...erpProd.attributes,
        erpVerified: true,
        lastSynced: new Date().toISOString()
      }
    };

    return syncedProduct;
  }
}

export const productSyncService = new ProductSyncService();
