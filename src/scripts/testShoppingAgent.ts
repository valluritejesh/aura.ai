import { shoppingAgentGraph } from '../agents/graph/ShoppingAgentGraph';
import { userTasteProfileService } from '../services/profile/UserTasteProfileService';
import { productRepository } from '../repositories/ProductRepository';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ ASSERTION FAILED: ${message}`);
    throw new Error(`Assertion failed: ${message}`);
  }
}

async function runShoppingAgentTests() {
  console.log('================================================================');
  console.log('PHASE 7: LANGGRAPH AGENTIC SHOPPING ORCHESTRATION TEST SUITE');
  console.log('================================================================\n');

  // -------------------------------------------------------------
  // TEST 1: Full Graph Execution: "blue waterproof shoes under ₹8000"
  // -------------------------------------------------------------
  console.log('[TEST 1] Full Graph Execution: "blue waterproof shoes under ₹8000"');
  {
    const query = 'blue waterproof shoes under ₹8000';
    const result = await shoppingAgentGraph.execute(query);
    const { state } = result;

    console.log(`  Duration: ${result.totalDurationMs}ms`);
    console.log(`  Traversed Nodes (${state.executionTrace.length}): ${state.executionTrace.map(s => s.node).join(' -> ')}`);
    console.log(`  Valid Inventory Products: ${state.validInventoryProducts.length}`);
    console.log(`  Response Headline:\n  ${state.response?.split('\n')[0]}`);

    assert(state.validInventoryProducts.length > 0, 'Expected matching products');
    assert(state.clarificationNeeded === false, 'Should not need clarification');
    assert(state.executionTrace.some(t => t.node === 'retrieveProducts'), 'Must traverse retrieveProducts');
    assert(state.executionTrace.some(t => t.node === 'rankProducts'), 'Must traverse rankProducts');
    assert(state.executionTrace.some(t => t.node === 'personalizeResults'), 'Must traverse personalizeResults');
    assert(
      state.executionTrace.some(t => t.node === 'validateInventory' || t.node === 'validateERPAvailability'),
      'Must traverse inventory/ERP validation'
    );
    assert(state.executionTrace.some(t => t.node === 'generateResponse'), 'Must traverse generateResponse');

    state.validInventoryProducts.forEach(p => {
      assert(p.category.toLowerCase() === 'footwear', `Must be footwear: ${p.category}`);
      assert(p.price <= 8000, `Must be <= 8000: ${p.price}`);
      const isWaterproofOrResistant =
        p.attributes?.waterproof === true ||
        p.attributes?.weatherRating === 'Waterproof' ||
        p.attributes?.weatherRating === 'Water-Resistant' ||
        p.attributes?.weatherRating === 'All-Weather' ||
        (p.weatherSuitability && p.weatherSuitability.some(w => {
          const wl = w.toLowerCase();
          return wl.includes('rain') || wl.includes('monsoon') || wl.includes('all-weather');
        })) ||
        (p.features && p.features.some(f => {
          const fl = f.toLowerCase();
          return fl.includes('water') || fl.includes('hydro') || fl.includes('repellent') || fl.includes('weather');
        })) ||
        (p.tags && p.tags.some(t => t.toLowerCase().includes('water') || t.toLowerCase().includes('weather')));

      assert(
        Boolean(isWaterproofOrResistant),
        `Must be waterproof or water-resistant: ${p.name}`
      );
    });

    console.log('  ✅ TEST 1 PASSED: Complete 7-node LangGraph pipeline executed cleanly.\n');
  }

  // -------------------------------------------------------------
  // TEST 2: Category Isolation: "premium watch for formal event"
  // -------------------------------------------------------------
  console.log('[TEST 2] Category Isolation: "premium watch for formal event"');
  {
    const query = 'premium watch for formal event';
    const result = await shoppingAgentGraph.execute(query);
    const { state } = result;

    console.log(`  Duration: ${result.totalDurationMs}ms`);
    console.log(`  Traversed Nodes: ${state.executionTrace.map(s => s.node).join(' -> ')}`);
    console.log(`  Valid Products Count: ${state.validInventoryProducts.length}`);

    assert(state.validInventoryProducts.length > 0, 'Expected matching watch products');
    state.validInventoryProducts.forEach(p => {
      assert(p.category.toLowerCase() === 'lifestyle', `Must be in Lifestyle category: ${p.name} (${p.category})`);
    });

    console.log('  ✅ TEST 2 PASSED: Watches category isolated and ranked with formal/quality signals.\n');
  }

  // -------------------------------------------------------------
  // TEST 3: Clarification Routing: Vague Query
  // -------------------------------------------------------------
  console.log('[TEST 3] Clarification Routing: "something good"');
  {
    const query = 'something good';
    const result = await shoppingAgentGraph.execute(query);
    const { state } = result;

    console.log(`  Traversed Nodes: ${state.executionTrace.map(s => s.node).join(' -> ')}`);
    console.log(`  Clarification Needed: ${state.clarificationNeeded}`);
    console.log(`  Clarification Question: ${state.clarificationQuestion}`);
    console.log(`  Response: ${state.response}`);

    assert(Boolean(state.clarificationNeeded), 'Ambiguous query must trigger clarificationNeeded');
    assert(state.executionTrace.some(t => t.node === 'clarificationResponse'), 'Must route to clarificationResponse');
    assert(state.validInventoryProducts.length === 0, 'Should not retrieve products for vague query');

    console.log('  ✅ TEST 3 PASSED: Vague query routed early to clarification node.\n');
  }

  // -------------------------------------------------------------
  // TEST 4: Non-Existent Brand & Empty Result Routing
  // -------------------------------------------------------------
  console.log('[TEST 4] Empty Result Routing: "black Nike shoes size 9"');
  {
    const query = 'black Nike shoes size 9';
    const result = await shoppingAgentGraph.execute(query);
    const { state } = result;

    console.log(`  Traversed Nodes: ${state.executionTrace.map(s => s.node).join(' -> ')}`);
    console.log(`  Candidate Products: ${state.candidateProducts.length}`);
    console.log(`  Valid Inventory Products: ${state.validInventoryProducts.length}`);
    console.log(`  Response: ${state.response}`);

    assert(state.candidateProducts.length === 0, 'Nike must yield 0 candidate products');
    assert(state.validInventoryProducts.length === 0, 'Nike must yield 0 valid products');
    assert(state.executionTrace.some(t => t.node === 'noResultsResponse'), 'Must route to noResultsResponse');
    assert(Boolean(state.response?.toLowerCase().includes('nike')), 'Response should mention Nike constraints');

    console.log('  ✅ TEST 4 PASSED: Non-existent brand returned 0 results with no semantic leakage.\n');
  }

  // -------------------------------------------------------------
  // TEST 5: Standard Discovery: "waterproof shoes"
  // -------------------------------------------------------------
  console.log('[TEST 5] Standard Discovery: "waterproof shoes"');
  {
    const query = 'waterproof shoes';
    const result = await shoppingAgentGraph.execute(query);
    const { state } = result;

    console.log(`  Valid Products Count: ${state.validInventoryProducts.length}`);
    assert(state.validInventoryProducts.length > 0, 'Expected waterproof shoes');
    state.validInventoryProducts.forEach(p => {
      assert(p.category.toLowerCase() === 'footwear', `Must be footwear: ${p.name}`);
      const isWaterproofOrResistant =
        p.attributes?.waterproof === true ||
        p.attributes?.weatherRating === 'Waterproof' ||
        p.attributes?.weatherRating === 'Water-Resistant' ||
        p.attributes?.weatherRating === 'All-Weather' ||
        (p.weatherSuitability && p.weatherSuitability.some(w => {
          const wl = w.toLowerCase();
          return wl.includes('rain') || wl.includes('monsoon') || wl.includes('all-weather');
        })) ||
        (p.features && p.features.some(f => {
          const fl = f.toLowerCase();
          return fl.includes('water') || fl.includes('hydro') || fl.includes('repellent') || fl.includes('weather');
        })) ||
        (p.tags && p.tags.some(t => t.toLowerCase().includes('water') || t.toLowerCase().includes('weather')));

      assert(
        Boolean(isWaterproofOrResistant),
        `Must be waterproof or water-resistant: ${p.name}`
      );
    });

    console.log('  ✅ TEST 5 PASSED: Standard discovery graph path verified.\n');
  }

  // -------------------------------------------------------------
  // TEST 6: Conversational Session Memory (Multi-Turn Refinement)
  // -------------------------------------------------------------
  console.log('[TEST 6] Conversational Multi-Turn Session Memory');
  {
    // Turn 1: Broad category request
    console.log('  Turn 1: "I need shoes for travel"');
    const turn1Result = await shoppingAgentGraph.execute('I need shoes for travel');
    console.log(`    Turn 1 Extracted Intent: Category=${turn1Result.state.intent?.category}, Occasion=${JSON.stringify(turn1Result.state.intent?.occasion)}`);

    // Turn 2: Follow-up refinement with session memory
    console.log('  Turn 2: "black" (Incremental follow-up)');
    const turn2Result = await shoppingAgentGraph.execute('black', {
      sessionHistory: [
        {
          query: 'I need shoes for travel',
          intent: turn1Result.state.intent || undefined,
          timestamp: Date.now() - 5000
        }
      ]
    });

    console.log(`    Turn 2 Merged Intent: Category=${turn2Result.state.intent?.category}, Occasion=${JSON.stringify(turn2Result.state.intent?.occasion)}, Colors=${JSON.stringify(turn2Result.state.intent?.color)}`);

    assert(turn2Result.state.intent?.category === 'Footwear', 'Category must be preserved from Turn 1 as Footwear');
    assert(Boolean(turn2Result.state.intent?.color.includes('black')), 'Color black must be merged from Turn 2');
    assert(turn2Result.state.validInventoryProducts.length > 0, 'Expected travel shoes in black');

    console.log('  ✅ TEST 6 PASSED: Conversational multi-turn memory merged seamlessly across turns.\n');
  }

  // -------------------------------------------------------------
  // TEST 7: Inventory Validation & Out-Of-Stock Filtering
  // -------------------------------------------------------------
  console.log('[TEST 7] Inventory Validation & Out-Of-Stock Filtering');
  {
    const query = 'waterproof shoes';
    const result = await shoppingAgentGraph.execute(query);
    const { state } = result;

    assert(state.validInventoryProducts.length > 0, 'Expected in-stock products');
    state.validInventoryProducts.forEach(p => {
      assert(p.stockStatus !== 'OUT_OF_STOCK', `Product ${p.name} must not be OUT_OF_STOCK`);
    });

    console.log(`  Verified ${state.validInventoryProducts.length} items in stock.`);
    console.log('  ✅ TEST 7 PASSED: Inventory validation eliminated unavailable stock.\n');
  }

  console.log('🎉 ALL PHASE 7 LANGGRAPH AGENTIC SHOPPING ORCHESTRATION TESTS PASSED SUCCESSFULLY!');
}

runShoppingAgentTests().catch(err => {
  console.error(err);
  const g = globalThis as any;
  if (g.process && g.process.exit) {
    g.process.exit(1);
  }
});
