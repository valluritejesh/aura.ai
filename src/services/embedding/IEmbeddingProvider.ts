export interface IEmbeddingProvider {
  name: string;
  dimension: number;
  isAvailable(): boolean;
  embedText(text: string): Promise<number[]>;
  embedBatch(texts: string[]): Promise<number[][]>;
}
