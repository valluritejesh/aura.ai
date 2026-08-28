import { IEmbeddingProvider } from './IEmbeddingProvider';

function getEnvVar(key: string): string {
  try {
    if (typeof import.meta !== 'undefined' && (import.meta as any).env) {
      return (import.meta as any).env[key] || '';
    }
  } catch {}
  try {
    const g = globalThis as any;
    if (typeof g.process !== 'undefined' && g.process.env) {
      return g.process.env[key] || '';
    }
  } catch {}
  return '';
}

export class GeminiEmbeddingProvider implements IEmbeddingProvider {
  name = 'gemini_text_embedding_004';
  dimension = 768;

  private apiKey: string;
  private model: string;

  constructor() {
    this.apiKey = getEnvVar('VITE_GEMINI_API_KEY') || getEnvVar('GEMINI_API_KEY');
    this.model = 'text-embedding-004';
  }

  isAvailable(): boolean {
    return Boolean(this.apiKey && this.apiKey.trim().length > 5);
  }

  async embedText(text: string): Promise<number[]> {
    if (!this.isAvailable()) {
      throw new Error('Gemini API key is not available for embeddings.');
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${this.model}:embedContent?key=${this.apiKey}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: `models/${this.model}`,
        content: {
          parts: [{ text }]
        }
      })
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`Gemini Embedding API error (${response.status}): ${err}`);
    }

    const data = await response.json();
    return data.embedding?.values || [];
  }

  async embedBatch(texts: string[]): Promise<number[][]> {
    // Process sequentially or in small chunks
    const results: number[][] = [];
    for (const t of texts) {
      const emb = await this.embedText(t);
      results.push(emb);
    }
    return results;
  }
}

export const geminiEmbeddingProvider = new GeminiEmbeddingProvider();
