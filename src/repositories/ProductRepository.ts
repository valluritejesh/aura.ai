import { Product, ProductFilterCriteria } from '../types/product';
import { MOCK_PRODUCTS_CATALOG } from '../data/mockProductCatalog';

export interface IProductRepository {
  getAll(): Promise<Product[]>;
  getById(productId: string): Promise<Product | null>;
  getByCategory(category: string): Promise<Product[]>;
  getBySubcategory(subcategory: string): Promise<Product[]>;
  search(query: string): Promise<Product[]>;
  filter(criteria: ProductFilterCriteria): Promise<Product[]>;
}

export class MockProductRepository implements IProductRepository {
  private products: Product[] = [...MOCK_PRODUCTS_CATALOG];

  async getAll(): Promise<Product[]> {
    return [...this.products];
  }

  async getById(productId: string): Promise<Product | null> {
    const found = this.products.find(
      p =>
        p.productId.toLowerCase() === productId.toLowerCase() ||
        (p.id && p.id.toLowerCase() === productId.toLowerCase())
    );
    return found ? { ...found } : null;
  }

  async getByCategory(category: string): Promise<Product[]> {
    const norm = category.toLowerCase().trim();
    return this.products.filter(
      p => p.category.toLowerCase() === norm || (p.tags && p.tags.some(t => t.toLowerCase() === norm))
    );
  }

  async getBySubcategory(subcategory: string): Promise<Product[]> {
    const norm = subcategory.toLowerCase().trim();
    return this.products.filter(
      p =>
        p.subcategory.toLowerCase() === norm ||
        p.subcategory.toLowerCase().includes(norm) ||
        norm.includes(p.subcategory.toLowerCase())
    );
  }

  async search(query: string): Promise<Product[]> {
    if (!query || query.trim() === '') {
      return [...this.products];
    }

    const tokens = query
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    return this.products.filter(product => {
      const searchBlob = [
        product.name,
        product.brand,
        product.category,
        product.subcategory,
        product.description,
        product.shortDescription,
        product.material,
        ...(product.features || []),
        ...(product.tags || []),
        ...(product.occasion || []),
        ...(product.style || [])
      ]
        .join(' ')
        .toLowerCase();

      return tokens.every(token => searchBlob.includes(token));
    });
  }

  /**
   * Deterministic Hard Constraint Filtering.
   * Every product in the returned candidate set MUST strictly satisfy all active criteria.
   */
  async filter(criteria: ProductFilterCriteria): Promise<Product[]> {
    let result = [...this.products];

    // 1. Hard Constraint: Category
    if (criteria.category && criteria.category.length > 0) {
      const cats = criteria.category.map(c => c.toLowerCase().trim());
      result = result.filter(p =>
        cats.some(c => p.category.toLowerCase() === c || p.category.toLowerCase().includes(c))
      );
    }

    // 2. Hard Constraint: Subcategory
    if (criteria.subcategory && criteria.subcategory.length > 0) {
      const subcats = criteria.subcategory.map(s => s.toLowerCase().trim());
      result = result.filter(p =>
        subcats.some(
          sc =>
            p.subcategory.toLowerCase() === sc ||
            p.subcategory.toLowerCase().includes(sc) ||
            sc.includes(p.subcategory.toLowerCase()) ||
            (p.tags && p.tags.some(t => t.toLowerCase() === sc || t.toLowerCase().includes(sc)))
        )
      );
    }

    // 3. Hard Constraint: Brand
    if (criteria.brand && criteria.brand.length > 0) {
      const brands = criteria.brand.map(b => b.toLowerCase().trim());
      result = result.filter(p =>
        brands.some(b => p.brand.toLowerCase() === b || p.brand.toLowerCase().includes(b))
      );
    }

    // 4. Hard Constraint: Price Range (Budget Limit)
    if (criteria.priceRange) {
      const [minPrice, maxPrice] = criteria.priceRange;
      result = result.filter(p => p.price >= minPrice && p.price <= maxPrice);
    }

    // 5. Hard Constraint: Colors
    if (criteria.colors && criteria.colors.length > 0) {
      const selectedColors = criteria.colors.map(c => c.toLowerCase().trim());
      result = result.filter(p =>
        p.colors.some(c => {
          const colName = (typeof c === 'string' ? c : c.name).toLowerCase();
          return selectedColors.some(sc => {
            if (sc === 'blue') {
              return colName.includes('blue') || colName.includes('navy') || colName.includes('azure') || colName.includes('sky') || colName.includes('sapphire') || colName.includes('ocean');
            }
            if (sc === 'navy') {
              return colName.includes('navy') || colName.includes('midnight blue');
            }
            if (sc === 'black') {
              return colName.includes('black') || colName.includes('onyx') || colName.includes('midnight') || colName.includes('shadow');
            }
            if (sc === 'red') {
              return colName.includes('red') || colName.includes('burgundy') || colName.includes('ruby') || colName.includes('crimson') || colName.includes('scarlet');
            }
            if (sc === 'green') {
              return colName.includes('green') || colName.includes('emerald') || colName.includes('olive') || colName.includes('sage');
            }
            if (sc === 'white') {
              return colName.includes('white') || colName.includes('ivory') || colName.includes('cream');
            }
            return colName.includes(sc) || sc.includes(colName);
          });
        })
      );
    }

    // 6. Hard Constraint: Sizes
    if (criteria.sizes && criteria.sizes.length > 0) {
      const reqSizes = criteria.sizes.map(s => s.toLowerCase().trim());
      result = result.filter(p => {
        const prodSizes = (p.availableSizes || p.sizes || []).map(s =>
          (typeof s === 'string' ? s : s.size).toLowerCase().trim()
        );
        return reqSizes.some(req =>
          prodSizes.some(ps => ps === req || ps.split(/\s+/).includes(req) || req.split(/\s+/).includes(ps))
        );
      });
    }

    // 7. Hard Constraint: Waterproof (Strict Waterproof Protection)
    if (criteria.waterproofOnly) {
      result = result.filter(
        p =>
          p.attributes?.waterproof === true ||
          p.attributes?.weatherRating === 'Waterproof' ||
          (p.features && p.features.some(f => f.toLowerCase().includes('waterproof')))
      );
    }

    // 8. Hard Constraint: Stock Status / Availability
    if (criteria.inStockOnly) {
      result = result.filter(p => p.stockStatus === 'IN_STOCK' || p.stockStatus === 'LOW_STOCK');
    }
    if (criteria.availability && criteria.availability.length > 0) {
      result = result.filter(p => criteria.availability!.includes(p.stockStatus));
    }

    // 9. Hard Constraint: Minimum Rating
    if (criteria.minRating !== undefined && criteria.minRating > 0) {
      result = result.filter(p => p.rating >= criteria.minRating!);
    }

    // 10. Hard Constraint: Gender
    if (criteria.gender && criteria.gender.length > 0) {
      const reqGenders = criteria.gender.map(g => g.toLowerCase());
      result = result.filter(
        p =>
          p.gender === 'Unisex' ||
          reqGenders.includes(p.gender.toLowerCase())
      );
    }

    // 11. Search Query Tokens
    if (criteria.searchQuery && criteria.searchQuery.trim() !== '') {
      const tokens = criteria.searchQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
      result = result.filter(product => {
        const searchBlob = [
          product.name,
          product.brand,
          product.category,
          product.subcategory,
          product.description,
          product.material,
          ...(product.features || []),
          ...(product.tags || []),
          ...(product.occasion || []),
          ...(product.style || [])
        ]
          .join(' ')
          .toLowerCase();

        return tokens.every(token => searchBlob.includes(token));
      });
    }

    // 12. Style (Soft/Semi-hard preference)
    if (criteria.style && criteria.style.length > 0) {
      const styles = criteria.style.map(s => s.toLowerCase());
      result = result.filter(p =>
        styles.some(reqStyle =>
          p.style.some(s => {
            const low = s.toLowerCase();
            return (
              low.includes(reqStyle) ||
              reqStyle.includes(low) ||
              (reqStyle === 'premium' && (low === 'luxury' || low === 'heritage' || low === 'classic')) ||
              (reqStyle === 'affordable' && p.price <= 7000)
            );
          })
        )
      );
    }

    // 13. Occasion (Soft/Semi-hard preference)
    if (criteria.occasion && criteria.occasion.length > 0) {
      const occs = criteria.occasion.map(o => o.toLowerCase());
      result = result.filter(p =>
        occs.some(reqOcc =>
          (p.occasion || []).some(o => {
            const low = o.toLowerCase();
            return (
              low.includes(reqOcc) ||
              reqOcc.includes(low) ||
              (reqOcc.includes('wedding') && (low.includes('wedding') || low.includes('formal') || low.includes('celebration'))) ||
              (reqOcc.includes('trip') && (low.includes('travel') || low.includes('vacation') || low.includes('journey') || low.includes('daily') || low.includes('running'))) ||
              (reqOcc.includes('travel') && (low.includes('travel') || low.includes('vacation') || low.includes('daily') || low.includes('walking') || low.includes('lifestyle') || low.includes('running') || low.includes('marathon'))) ||
              (reqOcc.includes('fitness') && (low.includes('gym') || low.includes('workout') || low.includes('running')))
            );
          }) ||
          (p.tags || []).some(t => {
            const low = t.toLowerCase();
            return low.includes(reqOcc) || reqOcc.includes(low) || (reqOcc === 'travel' && (low === 'packable' || low === 'lightweight' || low === 'versatile' || low === 'running'));
          })
        )
      );
    }

    return result;
  }
}

export const productRepository = new MockProductRepository();
