import { ShoppingIntent } from '../../types/intent';
import { IIntentProvider } from './IIntentProvider';
import { taxonomyNormalizer } from '../taxonomy/TaxonomyNormalizer';

const SYSTEM_PROMPT = `
You are an expert e-commerce natural language understanding engine for an intelligent shopping assistant.
Your job is to analyze the user's shopping request and extract a strictly structured JSON ShoppingIntent object.

Return ONLY a valid JSON object with the following schema:
{
  "category": string or null (MUST be one of: "Fashion", "Footwear", "Bags & Accessories", "Electronics", "Travel & Outdoor", "Sports & Fitness", "Home", "Beauty & Grooming", "Gaming", "Lifestyle"),
  "subcategory": string or null,
  "occasion": string[] (e.g. ["coastal wedding"], ["office"], ["gym"], ["beach"]),
  "style": string[] (e.g. ["stylish"], ["formal"], ["casual"], ["minimalist"], ["premium"]),
  "requirements": string[] (e.g. ["waterproof"], ["lightweight"], ["breathable"]),
  "color": string[] (e.g. ["blue"], ["black"], ["white"], ["navy"]),
  "size": string[] (e.g. ["M"], ["9"], ["L"], ["UK 8"]),
  "minPrice": number or null (e.g. "above 50k" -> 50000),
  "maxPrice": number or null (e.g. "under 8k" -> 8000, "below ₹10,000" -> 10000),
  "brand": string[] (e.g. ["Nike"], ["Aura Tailors"]),
  "material": string[] (e.g. ["linen"], ["leather"], ["merino wool"]),
  "features": string[] (e.g. ["waterproof"], ["cushioned"], ["wrinkle-resistant"]),
  "gender": "Men" | "Women" | "Unisex" | null,
  "keywords": string[] (extracted core search tokens),
  "confidence": number between 0.0 and 1.0,
  "clarificationNeeded": boolean (true if query is too vague, e.g. "find something good for my trip"),
  "clarificationQuestion": string or null (e.g. "What kind of trip or clothing are you looking for?")
}

Normalization rules:
- Normalize price phrases like "under 8k", "below 8000", "less than ₹8,000" to maxPrice: 8000.
- Normalize price phrases like "above 50k", "more than 50000", "over ₹50,000" to minPrice: 50000 (leave maxPrice: null).
- "water proof" or "rain proof" should be normalized to requirements: ["waterproof"].
- "trainers" or "sneakers" or "shoes" should be mapped to category: "Footwear".
- "watches" should be mapped to category: "Lifestyle".
- "backpacks" or "luggage" should be mapped to category: "Bags & Accessories" or "Travel & Outdoor".
- "headphones" or "smartwatches" should be mapped to category: "Electronics".
- "medium" should be normalized to size: ["M"].
- If the user query is very vague (e.g. "something good", "show me stuff"), set confidence <= 0.5, clarificationNeeded: true, and provide a helpful concise clarificationQuestion.
- DO NOT invent attributes not mentioned in the query.
- Output ONLY the JSON object. No Markdown code fences, no extra text.
`;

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

// SECURITY NOTE: VITE_GEMINI_API_KEY is for DEVELOPMENT/DEMO ONLY.
// Production deployments MUST use an authenticated backend proxy to protect API credentials.

export class GeminiIntentService implements IIntentProvider {
  name = 'gemini';

  private apiKey: string;
  private model: string;

  constructor() {
    this.apiKey = getEnvVar('VITE_GEMINI_API_KEY') || getEnvVar('GEMINI_API_KEY');
    this.model = getEnvVar('VITE_GEMINI_MODEL') || 'gemini-2.5-flash';
  }

  isAvailable(): boolean {
    return Boolean(this.apiKey && this.apiKey.trim().length > 5);
  }

  async extractIntent(query: string): Promise<ShoppingIntent> {
    if (!this.isAvailable()) {
      throw new Error('Gemini API key is not configured.');
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${this.model}:generateContent?key=${this.apiKey}`;

    const requestBody = {
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: `${SYSTEM_PROMPT}\n\nUser Request: "${query}"`
            }
          ]
        }
      ],
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.1
      }
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`Gemini API error (${response.status}): ${errText}`);
      }

      const data = await response.json();
      const candidateText =
        data.candidates?.[0]?.content?.parts?.[0]?.text || '';

      return this.parseAndValidate(candidateText, query);
    } catch (err: any) {
      clearTimeout(timeoutId);
      if (err.name === 'AbortError') {
        throw new Error('Gemini API request timed out after 5000ms.');
      }
      throw err;
    }
  }

  private parseAndValidate(rawText: string, rawQuery: string): ShoppingIntent {
    let parsed: any;
    try {
      const cleanJson = rawText
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/```$/i, '')
        .trim();
      parsed = JSON.parse(cleanJson);
    } catch (e) {
      throw new Error(`Failed to parse structured JSON from Gemini: ${rawText}`);
    }

    const rawMinPrice = typeof parsed.minPrice === 'number' && !isNaN(parsed.minPrice) && parsed.minPrice >= 0 ? parsed.minPrice : null;
    const rawMaxPrice = typeof parsed.maxPrice === 'number' && !isNaN(parsed.maxPrice) && parsed.maxPrice >= 0 ? parsed.maxPrice : null;
    const rawConfidence = typeof parsed.confidence === 'number' && !isNaN(parsed.confidence)
      ? Math.max(0, Math.min(1, parsed.confidence))
      : 0.85;

    const intent: ShoppingIntent = {
      category: typeof parsed.category === 'string' ? parsed.category : null,
      subcategory: typeof parsed.subcategory === 'string' ? parsed.subcategory : null,
      occasion: Array.isArray(parsed.occasion) ? parsed.occasion.filter((x: any) => typeof x === 'string') : [],
      style: Array.isArray(parsed.style) ? parsed.style.filter((x: any) => typeof x === 'string') : [],
      requirements: Array.isArray(parsed.requirements) ? parsed.requirements.filter((x: any) => typeof x === 'string') : [],
      color: Array.isArray(parsed.color) ? parsed.color.filter((x: any) => typeof x === 'string') : [],
      size: Array.isArray(parsed.size) ? parsed.size.filter((x: any) => typeof x === 'string') : [],
      minPrice: rawMinPrice,
      maxPrice: rawMaxPrice,
      brand: Array.isArray(parsed.brand) ? parsed.brand.filter((x: any) => typeof x === 'string') : [],
      material: Array.isArray(parsed.material) ? parsed.material.filter((x: any) => typeof x === 'string') : [],
      features: Array.isArray(parsed.features) ? parsed.features.filter((x: any) => typeof x === 'string') : [],
      gender: ['Men', 'Women', 'Unisex'].includes(parsed.gender) ? parsed.gender : null,
      keywords: Array.isArray(parsed.keywords) ? parsed.keywords.filter((x: any) => typeof x === 'string') : [],
      confidence: rawConfidence,
      clarificationNeeded: Boolean(parsed.clarificationNeeded),
      clarificationQuestion: typeof parsed.clarificationQuestion === 'string' ? parsed.clarificationQuestion : undefined,
      rawQuery
    };

    return taxonomyNormalizer.normalizeIntent(intent);
  }
}

export const geminiIntentService = new GeminiIntentService();
