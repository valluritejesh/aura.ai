import { VisualProductFeatures } from '../../types/multimodal';
import { Product } from '../../types/product';

export interface IVisualEmbeddingProvider {
  embedVisualFeatures(features: VisualProductFeatures): Promise<number[]>;
  embedProductVisuals(product: Product): Promise<number[]>;
}

export class LocalVisualEmbeddingProvider implements IVisualEmbeddingProvider {
  private readonly dimension = 128;

  // Visual Ontology Dimensions
  private visualOntology: string[] = [
    // Categories
    'fashion', 'travel', 'fitness', 'watches', 'shoes', 'accessories',
    // Subcategories & Silhouettes
    'sneaker', 'derby', 'oxford', 'boot', 'chelsea', 'loafer', 'slide', 'runner',
    'diver', 'chronograph', 'smartwatch', 'automatic', 'minimalist_watch',
    'blazer', 'jacket', 'tuxedo', 'dress', 'kurta', 'hoodie', 'tights',
    'backpack', 'duffle', 'luggage', 'tote', 'crossbody', 'wallet', 'belt',
    // Color Palette
    'black', 'onyx', 'charcoal', 'navy', 'blue', 'azure', 'white', 'ivory',
    'brown', 'tan', 'cognac', 'gold', 'silver', 'titanium', 'olive', 'green', 'red', 'ruby',
    // Materials & Textures
    'leather', 'calfskin', 'suede', 'silk', 'merino', 'linen', 'mesh', 'rubber',
    'stainless', 'sapphire', 'ceramic', 'matte', 'glossy', 'metallic', 'textured',
    // Aesthetics & Styles
    'minimalist', 'formal', 'luxury', 'sporty', 'athletic', 'modern', 'vintage',
    'tailored', 'sleek', 'chunky', 'low-profile', 'high-top', 'structured'
  ];

  /**
   * Generates a 128-dimensional normalized visual embedding from extracted VisualProductFeatures.
   */
  async embedVisualFeatures(features: VisualProductFeatures): Promise<number[]> {
    const textBlob = [
      features.category || '',
      features.subcategory || '',
      ...(features.colors || []),
      ...(features.style || []),
      ...(features.materialAppearance || []),
      ...(features.silhouette || []),
      ...(features.visualFeatures || []),
      features.summaryDescription || ''
    ].join(' ').toLowerCase();

    return this.vectorizeText(textBlob);
  }

  /**
   * Generates a 128-dimensional visual embedding directly from a catalog Product domain object.
   */
  async embedProductVisuals(product: Product): Promise<number[]> {
    const textBlob = [
      product.category,
      product.subcategory,
      product.name,
      ...(product.colors || []).map(c => (typeof c === 'string' ? c : c.name)),
      ...(product.style || []),
      product.material || '',
      ...(product.features || []),
      ...(product.tags || []),
      product.description
    ].join(' ').toLowerCase();

    return this.vectorizeText(textBlob);
  }

  private vectorizeText(text: string): number[] {
    const vec = new Array(this.dimension).fill(0);

    for (let i = 0; i < this.visualOntology.length; i++) {
      const term = this.visualOntology[i];
      if (text.includes(term)) {
        vec[i % this.dimension] += 1.0;
        // Positional dispersion
        const hash = this.simpleHash(term);
        vec[Math.abs(hash) % this.dimension] += 0.5;
      }
    }

    // Hash remaining words
    const words = text.split(/\s+/).filter(w => w.length > 2);
    for (const w of words) {
      const h = Math.abs(this.simpleHash(w));
      vec[h % this.dimension] += 0.2;
    }

    // L2 Normalize
    const norm = Math.sqrt(vec.reduce((sum, val) => sum + val * val, 0));
    if (norm === 0) {
      vec[0] = 1.0;
      return vec;
    }

    return vec.map(v => parseFloat((v / norm).toFixed(5)));
  }

  private simpleHash(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    return hash;
  }
}

export const visualEmbeddingProvider = new LocalVisualEmbeddingProvider();
