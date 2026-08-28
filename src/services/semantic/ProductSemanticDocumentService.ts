import { Product } from '../../types/product';

export class ProductSemanticDocumentService {
  /**
   * Generates a canonical, densely informative semantic text document
   * from a Product domain object for embedding and vector similarity.
   */
  static generateDocument(product: Product): string {
    const parts: string[] = [];

    // Title & Brand Identification
    parts.push(`${product.name} by ${product.brand}.`);

    // Hierarchy
    parts.push(`Category: ${product.category} — ${product.subcategory}.`);

    // Descriptions
    if (product.shortDescription) {
      parts.push(product.shortDescription);
    }
    if (product.description && product.description !== product.shortDescription) {
      parts.push(product.description);
    }

    // Material
    if (product.material) {
      parts.push(`Engineered with ${product.material}.`);
    }

    // Occasions
    if (product.occasion && product.occasion.length > 0) {
      parts.push(`Ideal for ${product.occasion.join(', ')}.`);
    }

    // Styles & Aesthetics
    if (product.style && product.style.length > 0) {
      parts.push(`Aesthetic and style profile: ${product.style.join(', ')}.`);
    }

    // Key Proprietary Features
    if (product.features && product.features.length > 0) {
      parts.push(`Key features: ${product.features.join('; ')}.`);
    }

    // Colorways
    const colorNames = (product.colors || []).map(c =>
      typeof c === 'string' ? c : c.name
    );
    if (colorNames.length > 0) {
      parts.push(`Available colors: ${colorNames.join(', ')}.`);
    }

    // Functional Attributes
    const functionalSpecs: string[] = [];
    if (product.attributes?.waterproof) functionalSpecs.push('waterproof weather protection');
    if (product.attributes?.waterResistant) functionalSpecs.push('water-resistant finish');
    if (product.attributes?.breathable) functionalSpecs.push('high breathability');
    if (product.attributes?.lightweight) functionalSpecs.push('lightweight packable construction');
    if (product.attributes?.stretch) functionalSpecs.push('flexible 4-way stretch');
    if (product.attributes?.wrinkleResistant) functionalSpecs.push('wrinkle-resistant travel fabric');
    if (product.attributes?.insulated) functionalSpecs.push('thermal insulation');

    if (functionalSpecs.length > 0) {
      parts.push(`Technical specifications: ${functionalSpecs.join(', ')}.`);
    }

    // Tags
    if (product.tags && product.tags.length > 0) {
      parts.push(`Tags: ${product.tags.join(', ')}.`);
    }

    return parts.join(' ');
  }
}
