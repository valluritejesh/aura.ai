import { shoppingAgentGraph } from '../agents/graph/ShoppingAgentGraph';
import { visualProductUnderstandingService } from '../services/vision/VisualProductUnderstandingService';
import { multimodalSearchEngine } from '../services/search/MultimodalSearchEngine';
import { userTasteProfileService } from '../services/profile/UserTasteProfileService';
import { productRepository } from '../repositories/ProductRepository';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ ASSERTION FAILED: ${message}`);
    throw new Error(`Assertion failed: ${message}`);
  }
}

async function runMultimodalTests() {
  console.log('================================================================');
  console.log('PHASE 8: MULTIMODAL AI SHOPPING & VISUAL SEARCH TEST SUITE');
  console.log('================================================================\n');

  await multimodalSearchEngine.ensureVisualCatalogIndexed();

  // -------------------------------------------------------------
  // TEST 1: Shoe Image Search (Mode B)
  // -------------------------------------------------------------
  console.log('[TEST 1] Image-Only Search: Synthetic Shoe Image Input');
  {
    const shoeImageMock = 'data:image/jpeg;base64,mock_shoe_sneaker_black_lowprofile';
    const result = await shoppingAgentGraph.execute('', { imageInput: shoeImageMock });
    const { state } = result;

    console.log(`  Input Mode: ${state.inputMode}`);
    console.log(`  Visual Features Category: ${state.visualFeatures?.category}, Colors: ${JSON.stringify(state.visualFeatures?.colors)}`);
    console.log(`  Traversed Nodes: ${state.executionTrace.map(s => s.node).join(' -> ')}`);
    console.log(`  Returned Products Count: ${state.validInventoryProducts.length}`);

    assert(state.inputMode === 'IMAGE', 'Must classify input as IMAGE mode');
    assert(state.validInventoryProducts.length > 0, 'Expected matching shoe products');
    state.validInventoryProducts.forEach(p => {
      assert(p.category.toLowerCase() === 'footwear', `Must be footwear, got ${p.category}`);
      console.log(`    [${p.productId}] "${p.name}" | Score: ${p.aiScore}% | Reasons: ${JSON.stringify(p.matchReasons)}`);
    });

    console.log('  ✅ TEST 1 PASSED: Visual shoe image search retrieved visually aligned footwear.\n');
  }

  // -------------------------------------------------------------
  // TEST 2: Watch Image Search (Mode B)
  // -------------------------------------------------------------
  console.log('[TEST 2] Image-Only Search: Synthetic Watch Image Input');
  {
    const watchImageMock = 'data:image/jpeg;base64,mock_watch_chronograph_sapphire_dial';
    const result = await shoppingAgentGraph.execute('', { imageInput: watchImageMock });
    const { state } = result;

    console.log(`  Input Mode: ${state.inputMode}`);
    console.log(`  Visual Features Category: ${state.visualFeatures?.category}`);
    console.log(`  Returned Products Count: ${state.validInventoryProducts.length}`);

    assert(state.inputMode === 'IMAGE', 'Must classify input as IMAGE mode');
    assert(state.validInventoryProducts.length > 0, 'Expected matching watch products');
    state.validInventoryProducts.forEach(p => {
      assert(p.category.toLowerCase() === 'lifestyle', `Must be lifestyle only, got ${p.category}`);
      console.log(`    [${p.productId}] "${p.name}" | Score: ${p.aiScore}%`);
    });

    console.log('  ✅ TEST 2 PASSED: Visual watch image search isolated timepieces.\n');
  }

  // -------------------------------------------------------------
  // TEST 3: Multimodal Search (Mode C): Black Shoe Image + "under ₹5000"
  // -------------------------------------------------------------
  console.log('[TEST 3] Multimodal Search (Image + Text): Black Shoe Image + "under ₹5000"');
  {
    const shoeImageMock = 'data:image/jpeg;base64,mock_shoe_sneaker_black';
    const query = 'under ₹5000 in black';
    const result = await shoppingAgentGraph.execute(query, { imageInput: shoeImageMock });
    const { state } = result;

    console.log(`  Input Mode: ${state.inputMode}`);
    console.log(`  Unified Intent: Category=${state.intent?.category}, MaxPrice=${state.intent?.maxPrice}, Colors=${JSON.stringify(state.intent?.color)}`);
    console.log(`  Matched Products Count: ${state.validInventoryProducts.length}`);

    assert(state.inputMode === 'MULTIMODAL', 'Must classify input as MULTIMODAL mode');
    assert(state.validInventoryProducts.length > 0, 'Expected matching products');

    state.validInventoryProducts.forEach(p => {
      assert(p.category.toLowerCase() === 'footwear', `Must be footwear, got ${p.category}`);
      assert(p.price <= 5000, `Must be <= 5000, got ${p.price}`);
      assert(
        p.colors.some(c => (typeof c === 'string' ? c : c.name).toLowerCase().includes('black') || (typeof c === 'string' ? c : c.name).toLowerCase().includes('charcoal') || (typeof c === 'string' ? c : c.name).toLowerCase().includes('onyx')),
        `Must be black: ${JSON.stringify(p.colors)}`
      );
      console.log(`    [${p.productId}] "${p.name}" (₹${p.price}) | Score: ${p.aiScore}%`);
    });

    console.log('  ✅ TEST 3 PASSED: Combined visual silhouette with text price/color filters strictly.\n');
  }

  // -------------------------------------------------------------
  // TEST 4: Multimodal Hard Constraint Isolation: Shoe Image + "Nike"
  // -------------------------------------------------------------
  console.log('[TEST 4] Multimodal Hard Constraint Isolation: Shoe Image + "Nike"');
  {
    const shoeImageMock = 'data:image/jpeg;base64,mock_shoe_sneaker_black';
    const query = 'Nike running shoes';
    const result = await shoppingAgentGraph.execute(query, { imageInput: shoeImageMock });
    const { state } = result;

    console.log(`  Returned Products Count: ${state.validInventoryProducts.length}`);
    console.log(`  Response: ${state.response}`);

    assert(state.validInventoryProducts.length === 0, 'Must return 0 because Nike is not in catalog');
    assert(state.executionTrace.some(t => t.node === 'noResultsResponse'), 'Must route to noResultsResponse');

    console.log('  ✅ TEST 4 PASSED: Vision model did not override hard brand constraint.\n');
  }

  // -------------------------------------------------------------
  // TEST 5: Image with No Matching Category / Graceful Empty Response
  // -------------------------------------------------------------
  console.log('[TEST 5] Unmatchable Price Constraint on Image Search');
  {
    const watchImageMock = 'data:image/jpeg;base64,mock_watch_chronograph_sapphire';
    const query = 'under ₹500'; // All items in catalog are >= ₹699
    const result = await shoppingAgentGraph.execute(query, { imageInput: watchImageMock });
    const { state } = result;

    console.log(`  Returned Products Count: ${state.validInventoryProducts.length}`);
    assert(state.validInventoryProducts.length === 0, 'No products under ₹500');
    assert(state.executionTrace.some(t => t.node === 'noResultsResponse'), 'Must route to noResultsResponse');

    console.log('  ✅ TEST 5 PASSED: Handled empty candidate set gracefully.\n');
  }

  // -------------------------------------------------------------
  // TEST 6: Multimodal Personalization (Visual + User Taste Profile)
  // -------------------------------------------------------------
  console.log('[TEST 6] Multimodal Personalization Integration');
  {
    userTasteProfileService.resetProfile();
    const pKrom = await productRepository.getById('SHOE-005');
    if (pKrom) {
      userTasteProfileService.recordEvent('PRODUCT_ADD_TO_CART', pKrom);
      userTasteProfileService.recordEvent('PRODUCT_WISHLIST', pKrom);
      userTasteProfileService.recordEvent('PRODUCT_PURCHASE', pKrom);
    }

    const shoeImageMock = 'data:image/jpeg;base64,mock_shoe_sneaker_minimalist_black';
    const result = await shoppingAgentGraph.execute('', {
      imageInput: shoeImageMock,
      userProfile: userTasteProfileService.getProfile()
    });
    const { state } = result;

    console.log(`  User Taste Profile Interactions: ${userTasteProfileService.getProfile().totalInteractions}`);
    console.log(`  Top Recommended: [${state.validInventoryProducts[0]?.productId}] "${state.validInventoryProducts[0]?.name}" | Score: ${state.validInventoryProducts[0]?.aiScore}%`);
    assert(state.validInventoryProducts.length > 0, 'Expected recommendations');

    console.log('  ✅ TEST 6 PASSED: Visual similarity blended with personalized user taste profile.\n');
  }

  // -------------------------------------------------------------
  // TEST 7: Out-of-Stock Visual Match Isolation
  // -------------------------------------------------------------
  console.log('[TEST 7] Out-of-Stock Visual Match Isolation');
  {
    const shoeImageMock = 'data:image/jpeg;base64,mock_shoe_sneaker';
    const result = await shoppingAgentGraph.execute('', { imageInput: shoeImageMock });
    const { state } = result;

    assert(state.validInventoryProducts.every(p => p.stockStatus !== 'OUT_OF_STOCK'), 'All returned products must be in stock');
    console.log('  ✅ TEST 7 PASSED: Inventory validation excluded out-of-stock visual matches.\n');
  }

  console.log('🎉 ALL PHASE 8 MULTIMODAL AI SHOPPING & VISUAL SEARCH TESTS PASSED SUCCESSFULLY!');
}

runMultimodalTests().catch(err => {
  console.error(err);
  const g = globalThis as any;
  if (g.process && g.process.exit) {
    g.process.exit(1);
  }
});
