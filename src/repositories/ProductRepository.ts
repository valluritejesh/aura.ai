import { Product, ProductFilterCriteria } from '../types/product';
import { MOCK_PRODUCTS_CATALOG } from '../data/mockProductCatalog';
import { taxonomyNormalizer } from '../services/taxonomy/TaxonomyNormalizer';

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
    const canonical = taxonomyNormalizer.normalizeCategory(category) || category;
    const norm = canonical.toLowerCase().trim();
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

    const rawLower = query.toLowerCase().trim();
    const stopWords = new Set([
      'a', 'an', 'the', 'for', 'in', 'of', 'with', 'and', 'or', 'to', 'some',
      'something', 'me', 'i', 'need', 'find', 'looking', 'who', 'loves', 'like'
    ]);

    // Extract price constraints if present in query like "under 5000" or "under ₹3000"
    let maxPriceConstraint: number | null = null;
    const priceMatch = rawLower.match(/under\s*(?:₹|rs\.?|inr)?\s*(\d+)/i) || rawLower.match(/(?:below|less than)\s*(?:₹|rs\.?|inr)?\s*(\d+)/i);
    if (priceMatch) {
      maxPriceConstraint = parseInt(priceMatch[1], 10);
    }

    const tokens = rawLower
      .replace(/[^\w\s₹]/g, ' ')
      .split(/\s+/)
      .filter(t => t.length > 1 && !stopWords.has(t) && isNaN(Number(t)));

    if (tokens.length === 0 && maxPriceConstraint !== null) {
      return this.products.filter(p => p.price <= maxPriceConstraint!);
    }

    // Score products based on keyword and semantic matches
    const scoredProducts = this.products.map(product => {
      const searchBlob = [
        product.name,
        product.brand,
        product.category,
        product.subcategory,
        product.description,
        product.shortDescription,
        product.semanticDescription || '',
        product.material,
        ...(product.materials || []),
        ...(product.features || []),
        ...(product.tags || []),
        ...(product.searchKeywords || []),
        ...(product.occasion || []),
        ...(product.occasions || []),
        ...(product.style || []),
        ...(product.useCases || []),
        ...(product.weatherSuitability || []),
        Array.isArray(product.season) ? product.season.join(' ') : (product.season || '')
      ]
        .join(' ')
        .toLowerCase();

      let matchCount = 0;
      for (const token of tokens) {
        if (searchBlob.includes(token)) {
          matchCount++;
        }
      }

      // If price constraint is violated, lower priority or filter out
      if (maxPriceConstraint !== null && product.price > maxPriceConstraint) {
        matchCount = 0;
      }

      return { product, matchCount, totalTokens: tokens.length };
    });

    const matching = scoredProducts
      .filter(item => item.matchCount > 0)
      .sort((a, b) => b.matchCount - a.matchCount || b.product.popularityScore - a.product.popularityScore)
      .map(item => item.product);

    return matching.length > 0 ? matching : [...this.products].slice(0, 24);
  }

  /**
   * Deterministic Hard Constraint Filtering.
   * Every product in the returned candidate set MUST strictly satisfy all active criteria.
   */
  async filter(criteria: ProductFilterCriteria): Promise<Product[]> {
    let result = [...this.products];

    // 1. Hard Constraint: Category (Normalized with canonical synonyms)
    if (criteria.category && criteria.category.length > 0) {
      const canonicalCats = criteria.category.map(c => {
        const norm = taxonomyNormalizer.normalizeCategory(c);
        return (norm || c).toLowerCase().trim();
      });
      result = result.filter(p => {
        const pCat = p.category.toLowerCase().trim();
        return canonicalCats.some(c => pCat === c || pCat.includes(c) || c.includes(pCat));
      });
    }

    // 2. Hard Constraint: Subcategory
    if (criteria.subcategory && criteria.subcategory.length > 0) {
      const subcats = criteria.subcategory.map(s => {
        const subRes = taxonomyNormalizer.normalizeSubcategory(s);
        return (subRes.canonicalSubcategory || s).toLowerCase().trim();
      });
      result = result.filter(p => {
        const pSub = p.subcategory.toLowerCase().trim();
        return subcats.some(
          sc =>
            pSub === sc ||
            pSub.includes(sc) ||
            sc.includes(pSub) ||
            (p.tags && p.tags.some(t => t.toLowerCase() === sc || t.toLowerCase().includes(sc)))
        );
      });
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

    // 7. Hard Constraint: Waterproof (Comprehensive Weather/Water Resistance Check)
    if (criteria.waterproofOnly) {
      result = result.filter(
        p =>
          p.attributes?.waterproof === true ||
          p.attributes?.weatherRating === 'Waterproof' ||
          p.attributes?.weatherRating === 'Water-Resistant' ||
          p.attributes?.weatherRating === 'All-Weather' ||
          (p.features && p.features.some(f => {
            const fl = f.toLowerCase();
            return fl.includes('waterproof') || fl.includes('water-resistant') || fl.includes('water-repellent') || fl.includes('hydroshield') || fl.includes('weatherproof');
          })) ||
          (p.weatherSuitability && p.weatherSuitability.some(w => {
            const wl = w.toLowerCase();
            return wl.includes('rain') || wl.includes('monsoon') || wl.includes('all-weather');
          })) ||
          (p.searchKeywords && p.searchKeywords.some(k => {
            const kl = k.toLowerCase();
            return kl.includes('waterproof') || kl.includes('water-resistant') || kl.includes('water-repellent');
          })) ||
          (p.tags && p.tags.some(t => {
            const tl = t.toLowerCase();
            return tl.includes('waterproof') || tl.includes('water-resistant') || tl.includes('rain') || tl.includes('weatherproof');
          }))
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
      const qTokens = criteria.searchQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
      result = result.filter(product => {
        const searchBlob = [
          product.name,
          product.brand,
          product.category,
          product.subcategory,
          product.description,
          product.shortDescription,
          product.semanticDescription || '',
          product.material,
          ...(product.materials || []),
          ...(product.features || []),
          ...(product.tags || []),
          ...(product.searchKeywords || []),
          ...(product.occasion || []),
          ...(product.style || []),
          ...(product.useCases || []),
          ...(product.weatherSuitability || [])
        ]
          .join(' ')
          .toLowerCase();

        return qTokens.some(token => searchBlob.includes(token));
      });
    }

    return result;
  }
}

export const productRepository = new MockProductRepository();

