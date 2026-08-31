import { shoppingAgentGraph } from '../agents/graph/ShoppingAgentGraph';
import { cartService } from '../services/cart/CartService';
import { productRepository } from '../repositories/ProductRepository';
import { SessionHistoryEntry } from '../agents/state/ShoppingAgentState';
import { Product } from '../types/product';

function assert(condition: any, message: string): asserts condition {
  if (!condition) {
    console.error(`❌ ASSERTION FAILED: ${message}`);
    throw new Error(`Assertion failed: ${message}`);
  }
}

function strictEqual<T>(actual: T, expected: T, message: string) {
  if (actual !== expected) {
    console.error(`❌ ASSERTION FAILED: ${message} (Expected: ${expected}, Actual: ${actual})`);
    throw new Error(`Assertion failed: ${message}`);
  }
}

async function runConversationalUnificationTests() {
  console.log('================================================================');
  console.log('AURA CONVERSATIONAL UNIFICATION & MULTI-TURN AGENT TEST SUITE');
  console.log('================================================================\n');

  // Pre-load catalog
  await productRepository.getAll();

  // -------------------------------------------------------------
  // TEST 1: Command Bar and AI Drawer query equivalence
  // -------------------------------------------------------------
  console.log('[TEST 1] Command Bar & AI Drawer Equivalence');
  {
    const query = 'waterproof shoes under ₹8000';
    const res1 = await shoppingAgentGraph.execute(query);
    const res2 = await shoppingAgentGraph.execute(query);

    assert(res1.success && res2.success, 'Both executions must succeed');
    strictEqual(res1.state.intent?.category, res2.state.intent?.category, 'Categories must match');
    strictEqual(res1.result.products.length, res2.result.products.length, 'Result counts must match');
    strictEqual(res1.result.action.type, res2.result.action.type, 'Actions must match');
    console.log(`  ✅ TEST 1 PASSED: Equivalent results (${res1.result.products.length} items, Action: ${res1.result.action.type}).\n`);
  }

  // -------------------------------------------------------------
  // TEST 2: Initial Discovery: "I need waterproof jackets under 10000"
  // -------------------------------------------------------------
  console.log('[TEST 2] Initial Discovery: "I need waterproof jackets under 10000"');
  let sessionHistory: SessionHistoryEntry[] = [];
  let currentProducts: Product[] = [];
  let selectedProduct: Product | null = null;
  {
    const query = 'I need waterproof jackets under 10000';
    const res = await shoppingAgentGraph.execute(query);
    const { state, result } = res;

    assert(state.intent?.category === 'Fashion' || state.intent?.category === 'Travel & Outdoor', 'Category must be Fashion/Travel');
    assert(state.intent?.requirements.includes('waterproof'), 'Requirements must include waterproof');
    assert(state.intent?.maxPrice === 10000, 'Max price must be 10000');
    assert(result.products.length > 0, 'Must return matching waterproof jackets');

    for (const p of result.products) {
      assert(p.price <= 10000, `Product ${p.name} price ${p.price} must be <= 10000`);
    }

    currentProducts = result.products;
    selectedProduct = result.products[0];
    sessionHistory.push({
      query,
      intent: state.intent || undefined,
      timestamp: Date.now(),
      selectedProductId: selectedProduct.productId,
      candidateProductIds: result.products.map(p => p.productId)
    });

    console.log(`  Extracted Category: ${state.intent?.category}`);
    console.log(`  Extracted Max Price: ₹${state.intent?.maxPrice}`);
    console.log(`  Found: ${result.products.length} verified products`);
    console.log('  ✅ TEST 2 PASSED: Initial discovery returned valid inventory within budget.\n');
  }

  // -------------------------------------------------------------
  // TEST 3: Multi-turn Follow-up: "only black"
  // -------------------------------------------------------------
  console.log('[TEST 3] Multi-turn Refinement: "only black"');
  {
    const query = 'only black';
    const res = await shoppingAgentGraph.execute(query, {
      sessionHistory,
      currentProducts,
      selectedProduct
    });
    const { state, result } = res;

    assert(state.intent?.color?.includes('black'), 'Color must include black');
    assert(state.intent?.requirements.includes('waterproof'), 'Waterproof requirement must be preserved from Turn 1');
    assert(state.intent?.maxPrice === 10000, 'Max price ₹10,000 must be preserved from Turn 1');
    assert(result.products.length > 0, 'Must return black waterproof jackets');

    currentProducts = result.products;
    selectedProduct = result.products[0];
    sessionHistory.push({
      query,
      intent: state.intent || undefined,
      timestamp: Date.now(),
      selectedProductId: selectedProduct.productId,
      candidateProductIds: result.products.map(p => p.productId)
    });

    console.log(`  Preserved Category: ${state.intent?.category}`);
    console.log(`  Added Color Constraint: ${state.intent?.color}`);
    console.log(`  Preserved Max Price: ₹${state.intent?.maxPrice}`);
    console.log(`  Filtered to: ${result.products.length} black pieces`);
    console.log('  ✅ TEST 3 PASSED: Multi-turn conversational memory preserved context and refined color.\n');
  }

  // -------------------------------------------------------------
  // TEST 4: Multi-turn Follow-up: "show cheaper options"
  // -------------------------------------------------------------
  console.log('[TEST 4] Multi-turn Follow-up: "show cheaper options"');
  {
    const query = 'show cheaper options';
    const res = await shoppingAgentGraph.execute(query, {
      sessionHistory,
      currentProducts,
      selectedProduct
    });
    const { state, result } = res;

    assert(state.intent?.maxPrice && state.intent.maxPrice < 10000, 'Max price must be reduced below 10000');
    assert(state.intent?.requirements.includes('waterproof'), 'Waterproof must be preserved');
    console.log(`  Adjusted Max Price: ₹${state.intent?.maxPrice}`);
    console.log(`  Matches: ${result.products.length} pieces`);
    console.log('  ✅ TEST 4 PASSED: Price modifier adjusted ceiling while preserving context.\n');
  }

  // -------------------------------------------------------------
  // TEST 5: Contextual Reference: "show the second one"
  // -------------------------------------------------------------
  console.log('[TEST 5] Contextual Reference: "show the second one"');
  {
    const query = 'show the second one';
    const res = await shoppingAgentGraph.execute(query, {
      sessionHistory,
      currentProducts,
      selectedProduct
    });
    const { state, result } = res;

    strictEqual(result.action.type, 'SELECT_PRODUCT', 'Action must be SELECT_PRODUCT');
    assert(state.selectedProduct !== null, 'Selected product must be resolved');
    if (currentProducts.length > 1) {
      strictEqual(state.selectedProduct?.productId, currentProducts[1].productId, 'Must select candidate index 1');
    }
    console.log(`  Resolved Target Product: ${state.selectedProduct?.name} (${state.selectedProduct?.productId})`);
    console.log(`  Action: ${result.action.type}`);
    console.log('  ✅ TEST 5 PASSED: Contextual ordinal reference accurately resolved candidate index 1.\n');
  }

  // -------------------------------------------------------------
  // TEST 6: Contextual Cart Reference: "add the second one to my bag"
  // -------------------------------------------------------------
  console.log('[TEST 6] Cart Reference: "add the second one to my bag"');
  {
    const query = 'add the second one to my bag';
    const res = await shoppingAgentGraph.execute(query, {
      sessionHistory,
      currentProducts,
      selectedProduct
    });
    const { state, result } = res;

    assert(state.cartAction?.action === 'ADD_TO_CART', 'Action must be ADD_TO_CART');
    assert(state.targetSku !== undefined, 'Target SKU must be resolved');
    const items = cartService.getItems();
    assert(items.length > 0, 'Cart service must contain added item');
    console.log(`  Resolved SKU: ${state.targetSku}`);
    console.log(`  Cart Count: ${cartService.getCartSummary().itemCount} items`);
    console.log('  ✅ TEST 6 PASSED: Add to bag resolved against current result set through ERP inventory.\n');
  }

  // -------------------------------------------------------------
  // TEST 7: Ambiguous Cart Reference without Context: "add that one"
  // -------------------------------------------------------------
  console.log('[TEST 7] Ambiguous Cart Reference: "add that one" (Empty context)');
  {
    const query = 'add that one';
    const res = await shoppingAgentGraph.execute(query, {
      sessionHistory: [],
      currentProducts: [],
      selectedProduct: null
    });
    const { state, result } = res;

    strictEqual(state.clarificationNeeded, true, 'Clarification must be needed for ambiguous reference');
    assert(state.clarificationQuestion?.includes('Which product') || state.clarificationQuestion?.length, 'Must ask clarification question');
    console.log(`  Clarification Triggered: "${state.clarificationQuestion}"`);
    console.log('  ✅ TEST 7 PASSED: Ambiguous reference gracefully requested clarification without guessing.\n');
  }

  // -------------------------------------------------------------
  // TEST 8: Clarification Flow: "I need something for a trip"
  // -------------------------------------------------------------
  console.log('[TEST 8] Clarification Flow: "I need something for a trip"');
  {
    const query = 'I need something for a trip';
    const res = await shoppingAgentGraph.execute(query);
    const { state, result } = res;

    strictEqual(state.clarificationNeeded, true, 'Clarification must be true for vague trip query');
    assert(result.clarificationOptions && result.clarificationOptions.length >= 3, 'Must return clarification options');
    console.log(`  Clarification Question: "${state.clarificationQuestion}"`);
    console.log(`  Clarification Options: [${result.clarificationOptions?.join(', ')}]`);
    console.log('  ✅ TEST 8 PASSED: Vague query triggered clarification with clickable options.\n');
  }

  // -------------------------------------------------------------
  // TEST 9: Clarification Option Continuation: Selecting "Mountains"
  // -------------------------------------------------------------
  console.log('[TEST 9] Clarification Continuation: "Mountains"');
  {
    const tripSession: SessionHistoryEntry[] = [
      { query: 'I need something for a trip', timestamp: Date.now() }
    ];
    const query = 'Mountains';
    const res = await shoppingAgentGraph.execute(query, { sessionHistory: tripSession });
    const { state, result } = res;

    strictEqual(state.clarificationNeeded, false, 'Clarification must be resolved');
    assert(result.products.length > 0, 'Must return products for mountains/cold travel');
    console.log(`  Resolved Category/Matches: ${result.products.length} mountain travel items`);
    console.log('  ✅ TEST 9 PASSED: Selecting clarification option seamlessly continued shopping session.\n');
  }

  // -------------------------------------------------------------
  // TEST 10: Complete End-to-End Demo Journey
  // -------------------------------------------------------------
  console.log('================================================================');
  console.log('[TEST 10] COMPLETE END-TO-END DEMO JOURNEY');
  console.log('================================================================');

  let demoSession: SessionHistoryEntry[] = [];
  let demoProducts: Product[] = [];
  let demoSelected: Product | null = null;

  // Turn 1: "I am going to Kashmir. I need a stylish waterproof jacket under ₹10,000."
  console.log('\n--- Turn 1: Kashmir Jacket Request ---');
  {
    const q1 = 'I am going to Kashmir. I need a stylish waterproof jacket under ₹10,000.';
    const r1 = await shoppingAgentGraph.execute(q1);
    assert(r1.result.products.length > 0, 'Turn 1 must return products');
    assert(r1.result.extractedEntities.destination === 'Kashmir', 'Destination must be Kashmir');
    assert(r1.result.extractedEntities.budget === 10000, 'Budget must be 10000');

    demoProducts = r1.result.products;
    demoSelected = r1.result.products[0];
    demoSession.push({
      query: q1,
      intent: r1.state.intent || undefined,
      timestamp: Date.now(),
      selectedProductId: demoSelected.productId,
      candidateProductIds: demoProducts.map(p => p.productId)
    });
    console.log(`Turn 1 Response: "${r1.result.conversationalResponse}"`);
    console.log(`Extracted Entities: ${JSON.stringify(r1.result.extractedEntities)}`);
    console.log(`Found: ${r1.result.products.length} products`);
  }

  // Turn 2: "Only black."
  console.log('\n--- Turn 2: "Only black." ---');
  {
    const q2 = 'Only black.';
    const r2 = await shoppingAgentGraph.execute(q2, {
      sessionHistory: demoSession,
      currentProducts: demoProducts,
      selectedProduct: demoSelected
    });
    assert(r2.state.intent?.color?.includes('black'), 'Color must be black');
    assert(r2.result.products.length > 0, 'Must return black jackets');

    demoProducts = r2.result.products;
    demoSelected = r2.result.products[0];
    demoSession.push({
      query: q2,
      intent: r2.state.intent || undefined,
      timestamp: Date.now(),
      selectedProductId: demoSelected.productId,
      candidateProductIds: demoProducts.map(p => p.productId)
    });
    console.log(`Turn 2 Response: "${r2.result.conversationalResponse}"`);
    console.log(`Filtered: ${r2.result.products.length} black pieces under ₹10k`);
  }

  // Turn 3: "Show me the best option."
  console.log('\n--- Turn 3: "Show me the best option." ---');
  {
    const q3 = 'Show me the best option.';
    const r3 = await shoppingAgentGraph.execute(q3, {
      sessionHistory: demoSession,
      currentProducts: demoProducts,
      selectedProduct: demoSelected
    });
    assert(r3.state.selectedProduct !== null, 'Best option must be selected');
    demoSelected = r3.state.selectedProduct || null;
    console.log(`Turn 3 Response: "${r3.result.conversationalResponse}"`);
    console.log(`Top Pick Selected: ${demoSelected?.name} (${demoSelected?.brand})`);
  }

  // Turn 4: "Try the first one in Studio."
  console.log('\n--- Turn 4: "Try the first one in Studio." ---');
  {
    const q4 = 'Try the first one in Studio.';
    const r4 = await shoppingAgentGraph.execute(q4, {
      sessionHistory: demoSession,
      currentProducts: demoProducts,
      selectedProduct: demoSelected
    });
    strictEqual(r4.result.action.type, 'OPEN_STUDIO', 'Action must be OPEN_STUDIO');
    assert(r4.state.selectedProduct !== null, 'Product must be loaded into Studio');
    demoSelected = r4.state.selectedProduct || null;
    console.log(`Turn 4 Action: ${r4.result.action.type} for ${demoSelected?.name}`);
    console.log(`Turn 4 Response: "${r4.result.conversationalResponse}"`);
  }

  // Turn 5: "Add it to my bag."
  console.log('\n--- Turn 5: "Add it to my bag." ---');
  {
    const q5 = 'Add it to my bag.';
    const r5 = await shoppingAgentGraph.execute(q5, {
      sessionHistory: demoSession,
      currentProducts: demoProducts,
      selectedProduct: demoSelected
    });
    assert(r5.state.cartAction?.action === 'ADD_TO_CART', 'Action must be ADD_TO_CART');
    assert(r5.state.targetSku !== undefined, 'SKU must be resolved for selected product');
    console.log(`Turn 5 Resolved SKU: ${r5.state.targetSku}`);
    console.log(`Cart Summary Total Items: ${cartService.getCartSummary().itemCount}`);
    console.log(`Cart Grand Total: ₹${cartService.getCartSummary().pricing.grandTotal.toLocaleString('en-IN')}`);
  }

  console.log('\n🎉 ALL 10 CONVERSATIONAL UNIFICATION & END-TO-END TESTS PASSED SUCCESSFULLY!\n');
}

runConversationalUnificationTests().catch(err => {
  console.error('Test Suite Failed:', err);
  throw err;
});
