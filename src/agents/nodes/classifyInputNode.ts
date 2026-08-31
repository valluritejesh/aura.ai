import { ShoppingAgentState } from '../state/ShoppingAgentState';
import { InputDiscoveryMode } from '../../types/multimodal';

export async function classifyInputNode(state: ShoppingAgentState): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();

  let mode: InputDiscoveryMode = 'TEXT';
  const cleanQuery = (state.query || '').trim();

  if (state.imageInput && cleanQuery.length > 0) {
    mode = 'MULTIMODAL';
  } else if (state.imageInput) {
    mode = 'IMAGE';
  }

  const completedAt = Date.now();
  return {
    inputMode: mode,
    executionTrace: [
      ...state.executionTrace,
      {
        node: 'classifyInput',
        startedAt,
        completedAt,
        durationMs: completedAt - startedAt,
        details: { mode, hasImage: Boolean(state.imageInput), queryLength: cleanQuery.length }
      }
    ]
  };
}
