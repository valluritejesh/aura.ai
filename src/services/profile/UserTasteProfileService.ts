import {
  UserBehaviorEvent,
  UserBehaviorEventType,
  UserTasteProfile,
  PersonalizationConfig,
  DEFAULT_PERSONALIZATION_CONFIG
} from '../../types/userProfile';
import { Product } from '../../types/product';

const STORAGE_KEY = 'isa_user_behavior_events_v1';

export class UserTasteProfileService {
  private events: UserBehaviorEvent[] = [];
  private config: PersonalizationConfig = { ...DEFAULT_PERSONALIZATION_CONFIG };
  private cachedProfile: UserTasteProfile | null = null;

  constructor(customConfig?: Partial<PersonalizationConfig>) {
    if (customConfig) {
      this.config = { ...this.config, ...customConfig };
    }
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            this.events = parsed;
          }
        }
      }
    } catch {
      // Storage unavailable or blocked
    }
  }

  private saveToStorage(): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        // Keep max 100 most recent events to protect performance
        const trimmed = this.events.slice(-100);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
      }
    } catch {
      // Ignore storage errors
    }
  }

  /**
   * Records a user shopping action (e.g. view, wishlist, cart, search).
   * Safe & privacy-first: Only stores product attributes and timestamps.
   */
  recordEvent(type: UserBehaviorEventType, product?: Product, extra?: { searchQuery?: string; category?: string }): void {
    const event: UserBehaviorEvent = {
      id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type,
      timestamp: Date.now()
    };

    if (product) {
      event.productId = product.productId || product.id!;
      event.category = product.category;
      event.subcategory = product.subcategory;
      event.brand = product.brand;
      event.price = product.price;
      event.styles = product.style ? [...product.style] : [];
      event.occasions = product.occasion ? [...product.occasion] : [];
      event.colors = (product.colors || []).map(c => (typeof c === 'string' ? c : c.name));
      event.materials = product.material ? [product.material] : [];
      event.features = product.features ? [...product.features] : [];
    }

    if (extra?.searchQuery) event.searchQuery = extra.searchQuery;
    if (extra?.category) event.category = extra.category;

    this.events.push(event);
    if (this.events.length > 100) {
      this.events = this.events.slice(-100);
    }
    this.cachedProfile = null; // Invalidate profile cache
    this.saveToStorage();
  }

  /**
   * Directly sets events (useful for simulations / testing).
   */
  setEvents(events: UserBehaviorEvent[]): void {
    this.events = events.slice(-100);
    this.cachedProfile = null;
    this.saveToStorage();
  }

  getEvents(): UserBehaviorEvent[] {
    return [...this.events];
  }

  /**
   * Resets all user interaction history and preferences.
   */
  resetProfile(): void {
    this.events = [];
    this.cachedProfile = null;
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {}
  }

  /**
   * Computes the dynamic personalization weight based on cold-start interaction volume.
   */
  getPersonalizationWeight(): number {
    const count = this.events.length;
    const { noHistory, fewInteractions, moderateHistory, strongHistory } = this.config.coldStartThresholds;

    if (count === 0) return noHistory;
    if (count <= 3) return fewInteractions;
    if (count <= 10) return moderateHistory;
    return strongHistory;
  }

  /**
   * Compiles the full UserTasteProfile by aggregating weighted time-decayed events.
   */
  getProfile(): UserTasteProfile {
    if (this.cachedProfile) {
      return this.cachedProfile;
    }

    const now = Date.now();
    const halfLifeMs = this.config.timeDecayHalfLifeDays * 24 * 60 * 60 * 1000;

    const catScores: Record<string, number> = {};
    const subcatScores: Record<string, number> = {};
    const brandScores: Record<string, number> = {};
    const colorScores: Record<string, number> = {};
    const styleScores: Record<string, number> = {};
    const occasionScores: Record<string, number> = {};
    const materialScores: Record<string, number> = {};
    const featureScores: Record<string, number> = {};
    const negativeScores: Record<string, number> = {};

    const observedPrices: number[] = [];
    let weightedPriceSum = 0;
    let totalWeight = 0;

    for (const evt of this.events) {
      // 1. Time Decay Factor: 0.5 ^ (age / halfLife)
      const ageMs = Math.max(0, now - evt.timestamp);
      const decay = Math.pow(0.5, ageMs / halfLifeMs);

      const baseWeight = this.config.eventWeights[evt.type] || 1.0;
      const weight = baseWeight * decay;

      if (weight < 0) {
        // Negative Preference (e.g. removed from wishlist/cart)
        if (evt.category) negativeScores[evt.category] = (negativeScores[evt.category] || 0) + Math.abs(weight);
        if (evt.styles) evt.styles.forEach(s => (negativeScores[s] = (negativeScores[s] || 0) + Math.abs(weight)));
        continue;
      }

      // Track positive preferences
      if (evt.category) catScores[evt.category] = (catScores[evt.category] || 0) + weight;
      if (evt.subcategory) subcatScores[evt.subcategory] = (subcatScores[evt.subcategory] || 0) + weight;
      if (evt.brand) brandScores[evt.brand] = (brandScores[evt.brand] || 0) + weight;

      if (evt.colors) {
        evt.colors.forEach(c => {
          const cLow = c.toLowerCase();
          colorScores[cLow] = (colorScores[cLow] || 0) + weight;
        });
      }

      if (evt.styles) {
        evt.styles.forEach(s => {
          const sLow = s.toLowerCase();
          styleScores[sLow] = (styleScores[sLow] || 0) + weight;
        });
      }

      if (evt.occasions) {
        evt.occasions.forEach(o => {
          const oLow = o.toLowerCase();
          occasionScores[oLow] = (occasionScores[oLow] || 0) + weight;
        });
      }

      if (evt.materials) {
        evt.materials.forEach(m => {
          const mLow = m.toLowerCase();
          materialScores[mLow] = (materialScores[mLow] || 0) + weight;
        });
      }

      if (evt.features) {
        evt.features.forEach(f => {
          const fLow = f.toLowerCase();
          featureScores[fLow] = (featureScores[fLow] || 0) + weight;
        });
      }

      if (evt.price && evt.price > 0) {
        observedPrices.push(evt.price);
        weightedPriceSum += evt.price * weight;
        totalWeight += weight;
      }
    }

    // Normalize map values to [0, 1] relative to their maximum
    const normalizeMap = (map: Record<string, number>): Record<string, number> => {
      const max = Math.max(...Object.values(map), 0);
      if (max <= 0) return {};
      const res: Record<string, number> = {};
      for (const [k, v] of Object.entries(map)) {
        res[k] = parseFloat((v / max).toFixed(3));
      }
      return res;
    };

    const minObservedPrice = observedPrices.length > 0 ? Math.min(...observedPrices) : 0;
    const maxObservedPrice = observedPrices.length > 0 ? Math.max(...observedPrices) : 25000;
    const typicalPrice = totalWeight > 0 ? Math.round(weightedPriceSum / totalWeight) : 6500;

    this.cachedProfile = {
      preferredCategories: normalizeMap(catScores),
      preferredSubcategories: normalizeMap(subcatScores),
      preferredBrands: normalizeMap(brandScores),
      preferredColors: normalizeMap(colorScores),
      preferredStyles: normalizeMap(styleScores),
      preferredOccasions: normalizeMap(occasionScores),
      preferredMaterials: normalizeMap(materialScores),
      preferredFeatures: normalizeMap(featureScores),
      negativePreferences: normalizeMap(negativeScores),
      minObservedPrice,
      maxObservedPrice,
      typicalPrice,
      totalInteractions: this.events.length,
      lastActiveTimestamp: this.events.length > 0 ? this.events[this.events.length - 1].timestamp : now
    };

    return this.cachedProfile;
  }
}

export const userTasteProfileService = new UserTasteProfileService();
