import { Product } from '../../types/product';
import { IEmbeddingProvider } from './IEmbeddingProvider';
import { geminiEmbeddingProvider } from './GeminiEmbeddingProvider';
import { localSemanticEmbeddingProvider } from './LocalSemanticEmbeddingProvider';
import { ProductSemanticDocumentService } from '../semantic/ProductSemanticDocumentService';

export class EmbeddingService {
  private primaryProvider: IEmbeddingProvider;
  private fallbackProvider: IEmbeddingProvider;

  // In-memory cache for fast O(1) embedding retrieval
  private embeddingCache: Map<string, number[]> = new Map();

  constructor() {
    this.primaryProvider = geminiEmbeddingProvider;
    this.fallbackProvider = localSemanticEmbeddingProvider;
  }

  getActiveProviderName(): string {
    return this.primaryProvider.isAvailable()
      ? this.primaryProvider.name
      : this.fallbackProvider.name;
  }

  async generateEmbedding(text: string): Promise<number[]> {
    const trimmed = text.trim();
    if (!trimmed) return new Array(this.fallbackProvider.dimension).fill(0);

    const cacheKey = `txt:${trimmed}`;
    if (this.embeddingCache.has(cacheKey)) {
      return this.embeddingCache.get(cacheKey)!;
    }

    let embedding: number[];
    if (this.primaryProvider.isAvailable()) {
      try {
        embedding = await this.primaryProvider.embedText(trimmed);
      } catch (e) {
        console.warn('[EmbeddingService] Primary embedding provider failed, using fallback:', e);
        embedding = await this.fallbackProvider.embedText(trimmed);
      }
    } else {
      embedding = await this.fallbackProvider.embedText(trimmed);
    }

    this.embeddingCache.set(cacheKey, embedding);
    return embedding;
  }

  async generateProductEmbedding(product: Product): Promise<number[]> {
    const pId = product.productId || product.id!;
    const cacheKey = `prod:${pId}`;

    if (this.embeddingCache.has(cacheKey)) {
      return this.embeddingCache.get(cacheKey)!;
    }

    const documentText = ProductSemanticDocumentService.generateDocument(product);
    const embedding = await this.generateEmbedding(documentText);

    this.embeddingCache.set(cacheKey, embedding);
    return embedding;
  }

  async generateQueryEmbedding(query: string): Promise<number[]> {
    return this.generateEmbedding(query);
  }

  clearCache(): void {
    this.embeddingCache.clear();
  }
}

export const embeddingService = new EmbeddingService();
