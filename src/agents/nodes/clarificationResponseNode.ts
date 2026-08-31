import { ShoppingAgentState } from '../state/ShoppingAgentState';
import { AgentUIAction } from '../../types/agent';

export async function clarificationResponseNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();
  const q = state.query.toLowerCase();

  const question =
    state.clarificationQuestion ||
    'Could you tell me a little more about what you are looking for? (e.g. destination, category, preferred style, or budget)';

  const response = `I'd love to help you find the perfect match. ${question}`;

  let clarificationOptions: string[] = [];
  if (question.toLowerCase().includes('travel') || q.includes('trip') || q.includes('vacation')) {
    clarificationOptions = ['Mountains', 'Beach', 'City', 'Not sure'];
  } else if (question.toLowerCase().includes('occasion') || q.includes('event')) {
    clarificationOptions = ['Wedding / Festive', 'Office / Formal', 'Casual Weekend', 'Gym / Active'];
  } else {
    clarificationOptions = ['Waterproof Outerwear', 'Travel Packs', 'Footwear', 'Watches'];
  }

  const suggestedFollowUps = [
    'Waterproof jackets under ₹10,000',
    'Lightweight travel backpacks',
    'Running shoes under ₹5,000',
    'Minimalist timepieces'
  ];

  const uiAction: AgentUIAction = {
    type: 'CLARIFICATION',
    label: 'Clarification Required'
  };

  const completedAt = Date.now();
  return {
    response,
    clarificationOptions,
    suggestedFollowUps,
    uiAction,
    candidateProducts: [],
    rankedProducts: [],
    validInventoryProducts: [],
    executionTrace: [
      ...state.executionTrace,
      {
        node: 'clarificationResponse',
        startedAt,
        completedAt,
        durationMs: completedAt - startedAt,
        details: { question, optionsCount: clarificationOptions.length }
      }
    ]
  };
}
