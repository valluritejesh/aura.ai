export type VectorNamespace = 'TEXT' | 'IMAGE' | 'MULTIMODAL';

export interface VectorRecord {
  productId: string;
  embedding: number[];
  namespace: VectorNamespace;
  metadata?: Record<string, any>;
}

export interface VectorSearchResult {
  productId: string;
  score: number;
}

export interface IVectorStore {
  upsert(
    productId: string,
    embedding: number[],
    metadata?: Record<string, any>,
    namespace?: VectorNamespace
  ): Promise<void>;
  search(
    queryEmbedding: number[],
    topK?: number,
    candidateIds?: string[],
    namespace?: VectorNamespace
  ): Promise<VectorSearchResult[]>;
  delete(productId: string, namespace?: VectorNamespace): Promise<void>;
  clear(namespace?: VectorNamespace): Promise<void>;
  size(namespace?: VectorNamespace): number;
  has(productId: string, namespace?: VectorNamespace): boolean;
}

export class InMemoryVectorStore implements IVectorStore {
  private records: Map<string, VectorRecord> = new Map();

  private getCompositeKey(productId: string, namespace: VectorNamespace = 'TEXT'): string {
    return `${namespace}:${productId.toLowerCase()}`;
  }

  async upsert(
    productId: string,
    embedding: number[],
    metadata?: Record<string, any>,
    namespace: VectorNamespace = 'TEXT'
  ): Promise<void> {
    const key = this.getCompositeKey(productId, namespace);
    this.records.set(key, { productId, embedding, namespace, metadata });
  }

  has(productId: string, namespace: VectorNamespace = 'TEXT'): boolean {
    const key = this.getCompositeKey(productId, namespace);
    return this.records.has(key);
  }

  size(namespace?: VectorNamespace): number {
    if (!namespace) return this.records.size;
    let count = 0;
    for (const record of this.records.values()) {
      if (record.namespace === namespace) count++;
    }
    return count;
  }

  async delete(productId: string, namespace: VectorNamespace = 'TEXT'): Promise<void> {
    const key = this.getCompositeKey(productId, namespace);
    this.records.delete(key);
  }

  async clear(namespace?: VectorNamespace): Promise<void> {
    if (!namespace) {
      this.records.clear();
      return;
    }
    for (const [key, record] of this.records.entries()) {
      if (record.namespace === namespace) {
        this.records.delete(key);
      }
    }
  }

  async search(
    queryEmbedding: number[],
    topK = 50,
    candidateIds?: string[],
    namespace: VectorNamespace = 'TEXT'
  ): Promise<VectorSearchResult[]> {
    if (this.records.size === 0 || queryEmbedding.length === 0) {
      return [];
    }

    const candidateSet = candidateIds ? new Set(candidateIds.map(id => id.toLowerCase())) : null;
    const scoredList: VectorSearchResult[] = [];

    // Query norm
    let queryNormSq = 0;
    for (let i = 0; i < queryEmbedding.length; i++) {
      queryNormSq += queryEmbedding[i] * queryEmbedding[i];
    }
    const queryMagnitude = Math.sqrt(queryNormSq);

    for (const record of this.records.values()) {
      if (record.namespace !== namespace) {
        continue;
      }

      if (candidateSet && !candidateSet.has(record.productId.toLowerCase())) {
        continue; // Skip products eliminated by Stage 1 hard filters
      }

      const docEmbedding = record.embedding;
      const len = Math.min(queryEmbedding.length, docEmbedding.length);

      let dotProduct = 0;
      let docNormSq = 0;

      for (let i = 0; i < len; i++) {
        dotProduct += queryEmbedding[i] * docEmbedding[i];
        docNormSq += docEmbedding[i] * docEmbedding[i];
      }

      const docMagnitude = Math.sqrt(docNormSq);
      let cosineSimilarity = 0;

      if (queryMagnitude > 0 && docMagnitude > 0) {
        cosineSimilarity = dotProduct / (queryMagnitude * docMagnitude);
      }

      // Map cosine similarity [-1, 1] into [0, 1] range
      const normalizedScore = Math.max(0, Math.min(1, (cosineSimilarity + 1) / 2));

      scoredList.push({
        productId: record.productId,
        score: parseFloat(normalizedScore.toFixed(4))
      });
    }

    // Sort descending by similarity score
    scoredList.sort((a, b) => b.score - a.score);

    return scoredList.slice(0, topK);
  }
}

export const vectorStore = new InMemoryVectorStore();
