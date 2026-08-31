import { ShoppingIntent, IntentField } from '../types/intent';
import { ProductFilterCriteria } from '../types/product';
import { taxonomyNormalizer, CATALOG_PRICE_FLOOR, CATALOG_PRICE_CEILING } from '../services/taxonomy/TaxonomyNormalizer';

export class IntentToProductFilter {
  /**
   * Converts a structured ShoppingIntent into a ProductFilterCriteria
   * for execution by ProductService.
   */
  static convert(intent: ShoppingIntent): ProductFilterCriteria {
    const criteria: ProductFilterCriteria = {};

    // Category Normalization
    if (intent.category) {
      const normCat = taxonomyNormalizer.normalizeCategory(intent.category) || intent.category;
      criteria.category = [normCat];
    }

    // Subcategory Normalization
    if (intent.subcategory) {
      const subRes = taxonomyNormalizer.normalizeSubcategory(intent.subcategory, intent.category);
      criteria.subcategory = [subRes.canonicalSubcategory || intent.subcategory];
      if (!criteria.category && subRes.canonicalCategory) {
        criteria.category = [subRes.canonicalCategory];
      }
    }

    // Brand
    if (intent.brand && intent.brand.length > 0) {
      criteria.brand = [...intent.brand];
    }

    // Price Bounds: Default max ceiling is the full catalog limit (150,000) rather than 25,000
    if (intent.minPrice !== null || intent.maxPrice !== null) {
      const min = intent.minPrice !== null && intent.minPrice !== undefined ? Math.max(0, intent.minPrice) : CATALOG_PRICE_FLOOR;
      const max = intent.maxPrice !== null && intent.maxPrice !== undefined ? intent.maxPrice : CATALOG_PRICE_CEILING;
      criteria.priceRange = [min, max];
    }

    // Colors
    if (intent.color && intent.color.length > 0) {
      criteria.colors = [...intent.color];
    }

    // Sizes
    if (intent.size && intent.size.length > 0) {
      criteria.sizes = [...intent.size];
    }

    // Waterproof / Weather Requirement
    if (
      intent.requirements?.includes('waterproof') ||
      intent.features?.includes('waterproof')
    ) {
      criteria.waterproofOnly = true;
    }

    // Occasions
    if (intent.occasion && intent.occasion.length > 0) {
      criteria.occasion = [...intent.occasion];
    }

    // Style
    if (intent.style && intent.style.length > 0) {
      criteria.style = [...intent.style];
    }

    // Features
    if (intent.features && intent.features.length > 0) {
      criteria.features = [...intent.features];
    }

    // Gender
    if (intent.gender) {
      criteria.gender = [intent.gender];
    }

    return criteria;
  }

  /**
   * Implements editable intent chips:
   * Returns a copy of the ShoppingIntent with the specified constraint removed.
   */
  static removeConstraint(
    intent: ShoppingIntent,
    field: IntentField,
    value?: string
  ): ShoppingIntent {
    const updated: ShoppingIntent = {
      ...intent,
      occasion: [...intent.occasion],
      style: [...intent.style],
      requirements: [...intent.requirements],
      color: [...intent.color],
      size: [...intent.size],
      brand: [...intent.brand],
      material: [...intent.material],
      features: [...intent.features],
      keywords: [...intent.keywords]
    };

    switch (field) {
      case 'category':
        updated.category = null;
        break;
      case 'subcategory':
        updated.subcategory = null;
        break;
      case 'maxPrice':
        updated.maxPrice = null;
        break;
      case 'minPrice':
        updated.minPrice = null;
        break;
      case 'gender':
        updated.gender = null;
        break;
      case 'color':
        if (value) {
          updated.color = updated.color.filter(c => c.toLowerCase() !== value.toLowerCase());
        } else {
          updated.color = [];
        }
        break;
      case 'size':
        if (value) {
          updated.size = updated.size.filter(s => s !== value);
        } else {
          updated.size = [];
        }
        break;
      case 'occasion':
        if (value) {
          updated.occasion = updated.occasion.filter(o => o.toLowerCase() !== value.toLowerCase());
        } else {
          updated.occasion = [];
        }
        break;
      case 'style':
        if (value) {
          updated.style = updated.style.filter(st => st.toLowerCase() !== value.toLowerCase());
        } else {
          updated.style = [];
        }
        break;
      case 'requirements':
        if (value) {
          updated.requirements = updated.requirements.filter(r => r.toLowerCase() !== value.toLowerCase());
          updated.features = updated.features.filter(f => f.toLowerCase() !== value.toLowerCase());
        } else {
          updated.requirements = [];
        }
        break;
      case 'features':
        if (value) {
          updated.features = updated.features.filter(f => f.toLowerCase() !== value.toLowerCase());
        } else {
          updated.features = [];
        }
        break;
      case 'brand':
        if (value) {
          updated.brand = updated.brand.filter(b => b.toLowerCase() !== value.toLowerCase());
        } else {
          updated.brand = [];
        }
        break;
      case 'material':
        if (value) {
          updated.material = updated.material.filter(m => m.toLowerCase() !== value.toLowerCase());
        } else {
          updated.material = [];
        }
        break;
      case 'keywords':
        if (value) {
          updated.keywords = updated.keywords.filter(k => k.toLowerCase() !== value.toLowerCase());
        } else {
          updated.keywords = [];
        }
        break;
    }

    return updated;
  }
}
