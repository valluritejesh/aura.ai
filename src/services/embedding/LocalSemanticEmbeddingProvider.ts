import { IEmbeddingProvider } from './IEmbeddingProvider';

interface ConceptCluster {
  name: string;
  keywords: string[];
  weight: number;
}

const SEMANTIC_CLUSTERS: ConceptCluster[] = [
  {
    name: 'elegance_evening',
    keywords: [
      'elegant', 'elegance', 'sophisticated', 'refined', 'evening', 'date', 'dinner', 'dinner date',
      'cocktail', 'formal', 'tailored', 'silk', 'derby', 'derbies', 'cufflinks', 'dress', 'blazer',
      'luxury', 'banarasi', 'merino', 'tuxedo', 'ceremony', 'reception', 'classic', 'suit'
    ],
    weight: 2.0
  },
  {
    name: 'comfort_walking_city',
    keywords: [
      'comfortable', 'comfort', 'walking', 'city', 'breathable', 'cushioned', 'sneakers', 'sneaker',
      'loafers', 'loafer', 'commute', 'errands', 'urban', 'lifestyle', 'step', 'foam', 'stride',
      'cushion', 'daily', 'versatile', 'explore', 'exploring', 'travel'
    ],
    weight: 1.8
  },
  {
    name: 'rugged_outdoor_adventure',
    keywords: [
      'rugged', 'outdoor', 'adventure', 'hiking', 'hike', 'trail', 'weatherproof', 'waterproof',
      'durable', 'durability', 'expedition', 'waxed canvas', 'vibram', 'trek', 'cordura', 'tough',
      'all-weather', 'boot', 'boots', 'mountain', 'backpack', 'duffel'
    ],
    weight: 2.0
  },
  {
    name: 'hot_weather_summer_resort',
    keywords: [
      'hot weather', 'hot', 'warm', 'summer', 'lightweight', 'linen', 'breathable', 'airy', 'resort',
      'beach', 'sun', 'cooling', 'sandals', 'tropical', 'coastal', 'breeze', 'island', 'vacation'
    ],
    weight: 1.9
  },
  {
    name: 'sport_running_fitness',
    keywords: [
      'running', 'runner', 'marathon', 'fitness', 'gym', 'workout', 'compression', 'speed',
      'propulsion', 'performance', 'training', 'active', 'yoga', 'athletic', 'racer', 'nitro', 'plate'
    ],
    weight: 1.8
  },
  {
    name: 'minimalist_everyday_essentials',
    keywords: [
      'minimal', 'minimalist', 'everyday', 'clean', 'essential', 'essentials', 'wallet', 'belt',
      'sunglasses', 'titanium', 'versatile', 'bifold', 'subtle', 'matte', 'simple', 'accessories'
    ],
    weight: 1.6
  },
  {
    name: 'luxury_timepieces_watches',
    keywords: [
      'watch', 'watches', 'timepiece', 'timepieces', 'automatic', 'sapphire', 'chronograph', 'gmt',
      'dive', 'diver', 'titanium', 'bezel', 'ceramic', 'jewels', 'horology', 'precision', 'dial'
    ],
    weight: 2.2
  },
  {
    name: 'weatherproof_technical',
    keywords: [
      'waterproof', 'water-resistant', 'hydroshield', 'membrane', 'rain', 'storm', 'wet', 'monsoon',
      'windproof', 'taped seams', 'dwr', 'protection', 'sealed', 'weather-resistant'
    ],
    weight: 2.0
  }
];

export class LocalSemanticEmbeddingProvider implements IEmbeddingProvider {
  name = 'local_semantic_ontology_128d';
  dimension = 128;

  isAvailable(): boolean {
    return true; // Always available offline
  }

  async embedText(text: string): Promise<number[]> {
    const norm = text.toLowerCase();
    const tokens = norm.replace(/[^\w\s]/g, ' ').split(/\s+/).filter(Boolean);
    const vector = new Array<number>(this.dimension).fill(0);

    // 1. Concept Cluster Dense Activations (First 64 dimensions: 8 clusters * 8 sub-angles)
    SEMANTIC_CLUSTERS.forEach((cluster, cIdx) => {
      let clusterMatchCount = 0;
      let clusterScore = 0;

      for (const kw of cluster.keywords) {
        if (kw.includes(' ')) {
          if (norm.includes(kw)) {
            clusterMatchCount += 2;
            clusterScore += cluster.weight * 2.5;
          }
        } else {
          for (const token of tokens) {
            if (token === kw || (kw.length > 4 && token.startsWith(kw))) {
              clusterMatchCount += 1;
              clusterScore += cluster.weight;
            }
          }
        }
      }

      const baseIdx = cIdx * 8;
      for (let sub = 0; sub < 8; sub++) {
        const angle = (sub * Math.PI) / 4;
        vector[baseIdx + sub] = clusterScore * (Math.cos(angle) + 1.2) * (clusterMatchCount > 0 ? 1 : 0);
      }
    });

    // 2. Hash-based N-Gram TF-IDF Distribution (Dimensions 64 to 127)
    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i];
      if (token.length <= 2) continue;

      // 32-bit FNV-1a hash
      let hash = 2166136261;
      for (let c = 0; c < token.length; c++) {
        hash ^= token.charCodeAt(c);
        hash = Math.imul(hash, 16777619);
      }

      const targetDim = 64 + (Math.abs(hash) % 64);
      vector[targetDim] += 1.0;

      // Bigram projection
      if (i < tokens.length - 1) {
        const bigram = `${token}_${tokens[i + 1]}`;
        let bHash = 2166136261;
        for (let c = 0; c < bigram.length; c++) {
          bHash ^= bigram.charCodeAt(c);
          bHash = Math.imul(bHash, 16777619);
        }
        const bTargetDim = 64 + (Math.abs(bHash) % 64);
        vector[bTargetDim] += 1.5;
      }
    }

    // 3. L2 Normalization (so dot product equals Cosine Similarity)
    let sumSq = 0;
    for (let i = 0; i < this.dimension; i++) {
      sumSq += vector[i] * vector[i];
    }

    const normMagnitude = Math.sqrt(sumSq);
    if (normMagnitude > 0) {
      for (let i = 0; i < this.dimension; i++) {
        vector[i] = vector[i] / normMagnitude;
      }
    }

    return vector;
  }

  async embedBatch(texts: string[]): Promise<number[][]> {
    return Promise.all(texts.map(t => this.embedText(t)));
  }
}

export const localSemanticEmbeddingProvider = new LocalSemanticEmbeddingProvider();
