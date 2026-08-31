import { Product, Category } from '../../types/product';
import { MOCK_PRODUCTS_CATALOG } from '../mockProductCatalog';
import { TRENDING_CATEGORIES } from '../categories';

export interface CatalogGenerationOptions {
  seed?: number;
  totalProducts?: number;
}

export class CatalogSeeder {
  private static instance: CatalogSeeder;
  private catalog: Product[] = [...MOCK_PRODUCTS_CATALOG];
  private categories: Category[] = [...TRENDING_CATEGORIES];

  public static getInstance(): CatalogSeeder {
    if (!CatalogSeeder.instance) {
      CatalogSeeder.instance = new CatalogSeeder();
    }
    return CatalogSeeder.instance;
  }

  public getCatalog(): Product[] {
    return this.catalog;
  }

  public getCategories(): Category[] {
    return this.categories;
  }

  public getCategoryCount(): number {
    return this.categories.length;
  }

  public getSubcategoryCount(): number {
    return this.categories.reduce((acc, cat) => acc + (cat.subcategories?.length || 0), 0);
  }

  public getCatalogStats() {
    const total = this.catalog.length;
    const inStock = this.catalog.filter(p => p.stockStatus === 'IN_STOCK').length;
    const lowStock = this.catalog.filter(p => p.stockStatus === 'LOW_STOCK').length;
    const outOfStock = this.catalog.filter(p => p.stockStatus === 'OUT_OF_STOCK').length;
    const avgPrice = Math.round(this.catalog.reduce((sum, p) => sum + p.price, 0) / total);
    const withImages = this.catalog.filter(p => p.images && p.images.length > 0 && p.thumbnail).length;
    const withSemanticTags = this.catalog.filter(p => p.searchKeywords && p.searchKeywords.length > 0 && p.semanticDescription).length;

    return {
      totalProducts: total,
      categoriesCount: this.getCategoryCount(),
      subcategoriesCount: this.getSubcategoryCount(),
      inStock,
      lowStock,
      outOfStock,
      averagePrice: avgPrice,
      productsWithImages: withImages,
      productsWithSemanticTags: withSemanticTags,
      priceRange: {
        min: Math.min(...this.catalog.map(p => p.price)),
        max: Math.max(...this.catalog.map(p => p.price))
      }
    };
  }
}

export const catalogSeeder = CatalogSeeder.getInstance();
