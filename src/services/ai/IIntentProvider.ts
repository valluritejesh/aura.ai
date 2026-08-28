import { ShoppingIntent } from '../../types/intent';

export interface IIntentProvider {
  name: string;
  isAvailable(): boolean;
  extractIntent(query: string): Promise<ShoppingIntent>;
}
