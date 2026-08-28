import { VisualProductFeatures, ImageSearchInput } from '../../types/multimodal';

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

export class VisualProductUnderstandingService {
  private cache = new Map<string, VisualProductFeatures>();
  private apiKey: string;
  private model: string;

  constructor() {
    this.apiKey = getEnvVar('VITE_GEMINI_API_KEY') || getEnvVar('GEMINI_API_KEY');
    this.model = getEnvVar('VITE_GEMINI_MODEL') || 'gemini-2.5-flash';
  }

  isAvailable(): boolean {
    return Boolean(this.apiKey && this.apiKey.trim().length > 5);
  }

  /**
   * Analyzes an input image and extracts structured visual attributes.
   */
  async understandImage(input: ImageSearchInput | string): Promise<VisualProductFeatures> {
    const dataUrl = typeof input === 'string' ? input : (input.dataUrl || input.imageUrl || input.base64 || '');
    const cacheKey = dataUrl.slice(0, 100) + '_' + dataUrl.length;

    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey)!;
    }

    let features: VisualProductFeatures;

    if (this.isAvailable() && dataUrl.startsWith('data:image/')) {
      try {
        features = await this.analyzeWithGeminiVision(dataUrl);
      } catch (err) {
        console.warn('[VisualProductUnderstandingService] Gemini vision fallback triggered:', err);
        features = this.analyzeWithLocalFallback(dataUrl, typeof input === 'object' ? input.fileName : undefined);
      }
    } else {
      features = this.analyzeWithLocalFallback(dataUrl, typeof input === 'object' ? input.fileName : undefined);
    }

    this.cache.set(cacheKey, features);
    return features;
  }

  /**
   * Calls Gemini 2.5 Flash REST endpoint with multimodal image data.
   */
  private async analyzeWithGeminiVision(dataUrl: string): Promise<VisualProductFeatures> {
    const parts = dataUrl.split(',');
    const mimeMatch = dataUrl.match(/data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64/);
    const mimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg';
    const base64Data = parts[1] || parts[0];

    const prompt = `Analyze this product image for a luxury e-commerce catalog. Extract visual attributes in structured JSON.
Return ONLY valid JSON with this schema:
{
  "category": string (e.g. "Shoes", "Watches", "Fashion", "Travel", "Fitness", "Accessories"),
  "subcategory": string,
  "colors": string[],
  "style": string[],
  "materialAppearance": string[],
  "silhouette": string[],
  "patterns": string[],
  "visualFeatures": string[],
  "confidence": number between 0.0 and 1.0,
  "summaryDescription": string
}`;

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${this.model}:generateContent?key=${this.apiKey}`;

    const requestBody = {
      contents: [
        {
          role: 'user',
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType,
                data: base64Data
              }
            }
          ]
        }
      ],
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.1
      }
    };

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      throw new Error(`Gemini Vision API returned HTTP ${response.status}`);
    }

    const data = await response.json();
    const candidateText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!candidateText) {
      throw new Error('Gemini Vision returned empty candidates.');
    }

    const parsed = JSON.parse(candidateText);
    return {
      category: parsed.category || 'Fashion',
      subcategory: parsed.subcategory,
      colors: parsed.colors || ['black'],
      style: parsed.style || ['modern'],
      materialAppearance: parsed.materialAppearance || [],
      silhouette: parsed.silhouette || [],
      patterns: parsed.patterns || ['solid'],
      visualFeatures: parsed.visualFeatures || [],
      confidence: parsed.confidence || 0.92,
      summaryDescription: parsed.summaryDescription || 'Analyzed product image.'
    };
  }

  /**
   * Deterministic local visual features extractor for offline/fallback execution.
   */
  private analyzeWithLocalFallback(dataUrlOrName: string, fileName?: string): VisualProductFeatures {
    const text = (dataUrlOrName + ' ' + (fileName || '')).toLowerCase();

    // 1. Detect Category
    let category = 'Shoes';
    if (text.includes('watch') || text.includes('chrono') || text.includes('dial') || text.includes('bezel')) {
      category = 'Watches';
    } else if (text.includes('shoe') || text.includes('sneaker') || text.includes('boot') || text.includes('loafer') || text.includes('derby') || text.includes('runner')) {
      category = 'Shoes';
    } else if (text.includes('bag') || text.includes('backpack') || text.includes('luggage') || text.includes('travel')) {
      category = 'Travel';
    } else if (text.includes('blazer') || text.includes('jacket') || text.includes('suit') || text.includes('dress') || text.includes('kurta')) {
      category = 'Fashion';
    } else if (text.includes('fitness') || text.includes('dumbbell') || text.includes('mat') || text.includes('gym')) {
      category = 'Fitness';
    }

    // 2. Detect Subcategory
    let subcategory: string | undefined;
    if (category === 'Shoes') {
      if (text.includes('boot') || text.includes('chelsea')) subcategory = 'Boots';
      else if (text.includes('derby') || text.includes('oxford') || text.includes('formal')) subcategory = 'Formal';
      else if (text.includes('slide') || text.includes('sandal')) subcategory = 'Slides';
      else subcategory = 'Sneakers';
    } else if (category === 'Watches') {
      if (text.includes('diver')) subcategory = 'Diver';
      else if (text.includes('smart') || text.includes('digital')) subcategory = 'Smartwatch';
      else subcategory = 'Luxury Chronograph';
    }

    // 3. Detect Colors
    const colors: string[] = [];
    if (text.includes('black') || text.includes('dark') || text.includes('onyx')) colors.push('black');
    if (text.includes('blue') || text.includes('navy') || text.includes('azure')) colors.push('blue');
    if (text.includes('white') || text.includes('light') || text.includes('ivory')) colors.push('white');
    if (text.includes('brown') || text.includes('tan') || text.includes('cognac')) colors.push('brown');
    if (text.includes('gold') || text.includes('brass')) colors.push('gold');
    if (text.includes('green') || text.includes('olive')) colors.push('olive');
    if (text.includes('red') || text.includes('ruby')) colors.push('red');
    if (colors.length === 0) colors.push('black');

    // 4. Detect Style & Silhouette
    const style: string[] = [];
    if (text.includes('minimal') || text.includes('clean')) style.push('minimalist');
    if (text.includes('sport') || text.includes('athletic')) style.push('sporty');
    if (text.includes('formal') || text.includes('tux') || text.includes('luxury')) style.push('formal', 'luxury');
    if (style.length === 0) style.push('contemporary');

    const silhouette = category === 'Shoes' ? ['low-profile', 'sleek'] : ['tailored'];
    const materialAppearance = category === 'Watches' ? ['stainless steel', 'sapphire crystal'] : ['leather', 'nano-mesh'];

    return {
      category,
      subcategory,
      colors,
      style,
      materialAppearance,
      silhouette,
      patterns: ['solid'],
      visualFeatures: ['textured finish', 'precision stitching'],
      confidence: 0.90,
      summaryDescription: `Visual features: ${colors.join('/')} ${category} with ${style.join('/')} aesthetic.`
    };
  }
}

export const visualProductUnderstandingService = new VisualProductUnderstandingService();
