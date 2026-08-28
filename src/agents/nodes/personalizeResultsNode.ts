import { ShoppingAgentState } from '../state/ShoppingAgentState';
import { personalizationEngine } from '../../services/personalization/PersonalizationEngine';
import { userTasteProfileService } from '../../services/profile/UserTasteProfileService';

export async function personalizeResultsNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();

  try {
    if (state.rankedProducts.length === 0) {
      const completedAt = Date.now();
      return {
        personalizedProducts: [],
        executionTrace: [
          ...state.executionTrace,
          {
            node: 'personalizeResults',
            startedAt,
            completedAt,
            durationMs: completedAt - startedAt,
            details: { personalizedCount: 0 }
          }
        ]
      };
    }

    const profile = state.userProfile || userTasteProfileService.getProfile();
    const personalized = personalizationEngine.personalize(
      state.rankedProducts,
      profile,
      state.intent
    );

    const completedAt = Date.now();
    return {
      personalizedProducts: personalized,
      executionTrace: [
        ...state.executionTrace,
        {
          node: 'personalizeResults',
          startedAt,
          completedAt,
          durationMs: completedAt - startedAt,
          details: {
            personalizedCount: personalized.length,
            interactions: profile.totalInteractions,
            alpha: userTasteProfileService.getPersonalizationWeight()
          }
        }
      ]
    };
  } catch (err: any) {
    const completedAt = Date.now();
    return {
      errors: [...state.errors, `personalizeResults error: ${err?.message || err}`],
      executionTrace: [
        ...state.executionTrace,
        {
          node: 'personalizeResults',
          startedAt,
          completedAt,
          durationMs: completedAt - startedAt,
          details: { error: String(err) }
        }
      ]
    };
  }
}
