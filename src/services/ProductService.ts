import { Product, ProductFilterCriteria, ProductSortOption, Category } from '../types/product';
import { HybridSearchResult, HybridSearchOptions } from '../types/search';
import { productRepository, IProductRepository } from '../repositories/ProductRepository';
import { categoryRepository, ICategoryRepository } from '../repositories/CategoryRepository';
import { hybridSearchEngine } from './search/HybridSearchEngine';

export interface IProductService {
  getProducts(): Promise<Product[]>;
  getProductById(productId: string): Promise<Product | null>;
  getProductsByCategory(category: string): Promise<Product[]>;
  getProductsBySubcategory(subcategory: string): Promise<Product[]>;
  getFeaturedProducts(limit?: number): Promise<Product[]>;
  getTrendingProducts(limit?: number): Promise<Product[]>;
  getPopularProducts(limit?: number): Promise<Product[]>;
  getRecentlyViewedProducts(productIds: string[]): Promise<Product[]>;
  searchProducts(query: string): Promise<Product[]>;
  filterProducts(criteria: ProductFilterCriteria): Promise<Product[]>;
  hybridSearch(query: string, options?: HybridSearchOptions): Promise<HybridSearchResult[]>;
  sortProducts(products: Product[], sortOption?: ProductSortOption | string): Product[];
  getCategories(): Promise<Category[]>;
}

export class ProductService implements IProductService {
  constructor(
    private prodRepo: IProductRepository = productRepository,
    private catRepo: ICategoryRepository = categoryRepository
  ) {}

  async getProducts(): Promise<Product[]> {
    return this.prodRepo.getAll();
  }

  async getProductById(productId: string): Promise<Product | null> {
    if (!productId || typeof productId !== 'string') return null;
    return this.prodRepo.getById(productId);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    if (!category) return this.prodRepo.getAll();
    return this.prodRepo.getByCategory(category);
  }

  async getProductsBySubcategory(subcategory: string): Promise<Product[]> {
    if (!subcategory) return this.prodRepo.getAll();
    return this.prodRepo.getBySubcategory(subcategory);
  }

  async getFeaturedProducts(limit = 8): Promise<Product[]> {
    const all = await this.prodRepo.getAll();
    const featured = all.filter(p => p.featured);
    return (featured.length > 0 ? featured : all).slice(0, limit);
  }

  async getTrendingProducts(limit = 10): Promise<Product[]> {
    const all = await this.prodRepo.getAll();
    const trending = all.filter(p => p.trending || p.popularityScore >= 90);
    return (trending.length > 0 ? trending : all).slice(0, limit);
  }

  async getPopularProducts(limit = 12): Promise<Product[]> {
    const all = await this.prodRepo.getAll();
    return [...all]
      .sort((a, b) => b.popularityScore - a.popularityScore)
      .slice(0, limit);
  }

  async getRecentlyViewedProducts(productIds: string[]): Promise<Product[]> {
    if (!productIds || productIds.length === 0) return [];
    const all = await this.prodRepo.getAll();

    // Map according to the exact order of productIds (newest viewed first, max 10)
    const result: Product[] = [];
    const uniqueIds = Array.from(new Set(productIds)).slice(0, 10);

    for (const id of uniqueIds) {
      const found = all.find(p => p.productId === id || p.id === id);
      if (found) {
        result.push(found);
      }
    }

    return result;
  }

  async searchProducts(query: string): Promise<Product[]> {
    return this.prodRepo.search(query);
  }

  async filterProducts(criteria: ProductFilterCriteria): Promise<Product[]> {
    const filtered = await this.prodRepo.filter(criteria);
    if (criteria.sortOption) {
      return this.sortProducts(filtered, criteria.sortOption);
    }
    return filtered;
  }

  async hybridSearch(query: string, options?: HybridSearchOptions): Promise<HybridSearchResult[]> {
    return hybridSearchEngine.search(query, options);
  }

  sortProducts(products: Product[], sortOption: ProductSortOption | string = 'best_match'): Product[] {
    const list = [...products];

    switch (sortOption) {
      case 'price_low_high':
        return list.sort((a, b) => a.price - b.price);

      case 'price_high_low':
        return list.sort((a, b) => b.price - a.price);

      case 'rating':
        return list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);

      case 'popularity':
        return list.sort((a, b) => b.popularityScore - a.popularityScore);

      case 'newest':
        return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

      case 'ai_match':
      case 'best_match':
      default:
        // Best match prioritizes AI score if available, then popularity and rating
        return list.sort((a, b) => {
          if (a.aiScore !== undefined && b.aiScore !== undefined) {
            return b.aiScore - a.aiScore;
          }
          return b.popularityScore - a.popularityScore;
        });
    }
  }

  async getCategories(): Promise<Category[]> {
    return this.catRepo.getAll();
  }

  async getCatalogDiagnostics(): Promise<{
    totalProducts: number;
    categoryCount: number;
    subcategoryCount: number;
    categories: { name: string; count: number; subcategories: string[] }[];
    inStockCount: number;
    lowStockCount: number;
    outOfStockCount: number;
    averagePrice: number;
    priceRange: { min: number; max: number };
    priceTiers: {
      budget: number;
      midRange: number;
      premium: number;
      luxury: number;
    };
    productsWithImages: number;
    productsWithSemanticTags: number;
    duplicateIdCount: number;
    duplicateSkuCount: number;
  }> {
    const products = await this.prodRepo.getAll();
    const categories = await this.catRepo.getAll();

    const idSet = new Set<string>();
    let duplicateIds = 0;
    const skuSet = new Set<string>();
    let duplicateSkus = 0;

    for (const p of products) {
      if (idSet.has(p.productId)) duplicateIds++;
      idSet.add(p.productId);

      if (p.sku) {
        if (skuSet.has(p.sku)) duplicateSkus++;
        skuSet.add(p.sku);
      }
    }

    const inStock = products.filter(p => p.stockStatus === 'IN_STOCK').length;
    const lowStock = products.filter(p => p.stockStatus === 'LOW_STOCK').length;
    const outOfStock = products.filter(p => p.stockStatus === 'OUT_OF_STOCK').length;

    const prices = products.map(p => p.price);
    const avgPrice = Math.round(prices.reduce((sum, val) => sum + val, 0) / (products.length || 1));

    const priceTiers = {
      budget: products.filter(p => p.price < 2000).length,
      midRange: products.filter(p => p.price >= 2000 && p.price < 8000).length,
      premium: products.filter(p => p.price >= 8000 && p.price < 30000).length,
      luxury: products.filter(p => p.price >= 30000).length
    };

    const withImages = products.filter(p => p.images && p.images.length > 0 && p.thumbnail).length;
    const withSemanticTags = products.filter(p => p.searchKeywords && p.searchKeywords.length > 0 && p.semanticDescription).length;

    const subcatsCount = categories.reduce((acc, c) => acc + (c.subcategories?.length || 0), 0);

    const categoryBreakdown = categories.map(c => ({
      name: c.name,
      count: products.filter(p => p.category === c.name).length,
      subcategories: c.subcategories || []
    }));

    return {
      totalProducts: products.length,
      categoryCount: categories.length,
      subcategoryCount: subcatsCount,
      categories: categoryBreakdown,
      inStockCount: inStock,
      lowStockCount: lowStock,
      outOfStockCount: outOfStock,
      averagePrice: avgPrice,
      priceRange: {
        min: Math.min(...prices),
        max: Math.max(...prices)
      },
      priceTiers,
      productsWithImages: withImages,
      productsWithSemanticTags: withSemanticTags,
      duplicateIdCount: duplicateIds,
      duplicateSkuCount: duplicateSkus
    };
  }
}

export const productService = new ProductService();

