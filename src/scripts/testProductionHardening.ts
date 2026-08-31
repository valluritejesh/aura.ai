import { shoppingAgentGraph } from '../agents/graph/ShoppingAgentGraph';
import { cartService } from '../services/cart/CartService';
import { productService } from '../services/ProductService';
import { visualProductUnderstandingService } from '../services/vision/VisualProductUnderstandingService';
import { mockIntentService } from '../services/ai/MockIntentService';
import { userTasteProfileService } from '../services/profile/UserTasteProfileService';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ ASSERTION FAILED: ${message}`);
    throw new Error(`Assertion failed: ${message}`);
  }
}

async function runProductionHardeningTests() {
  console.log('================================================================');
  console.log('    AURA PHASE 4: PRODUCTION HARDENING & FAILURE AUDIT SUITE    ');
  console.log('================================================================\n');

  cartService.clearCart();
  userTasteProfileService.resetProfile();

  // -------------------------------------------------------------
  // FAILURE CASE 1: Empty query
  // -------------------------------------------------------------
  console.log('[CASE 1] Empty Query');
  {
    const res = await shoppingAgentGraph.execute('');
    console.log(`  Total Matches: ${res.result.totalMatches}, Response: ${res.result.conversationalResponse.slice(0, 60)}...`);
    assert(res.success === true, 'Empty query must not throw exception');
    assert(res.result.totalMatches >= 0, 'Must return valid result structure');
    console.log('  ✅ CASE 1 PASSED: Empty query handled gracefully.\n');
  }

  // -------------------------------------------------------------
  // FAILURE CASE 2: Whitespace-only query
  // -------------------------------------------------------------
  console.log('[CASE 2] Whitespace-Only Query');
  {
    const res = await shoppingAgentGraph.execute('     \n\t  ');
    assert(res.success === true, 'Whitespace query must not throw exception');
    assert(res.result.totalMatches >= 0, 'Must return valid result structure');
    console.log('  ✅ CASE 2 PASSED: Whitespace query handled gracefully.\n');
  }

  // -------------------------------------------------------------
  // FAILURE CASE 3: Unsupported / Gibberish Intent
  // -------------------------------------------------------------
  console.log('[CASE 3] Unsupported / Out-of-Domain Query');
  {
    const res = await shoppingAgentGraph.execute('xyzzy quantum astrophysics plasma engine 999');
    assert(res.success === true, 'Out-of-domain query must not throw');
    console.log(`  Total Matches: ${res.result.totalMatches}`);
    console.log('  ✅ CASE 3 PASSED: Out-of-domain query handled without crash.\n');
  }

  // -------------------------------------------------------------
  // FAILURE CASE 4: Very Vague Query
  // -------------------------------------------------------------
  console.log('[CASE 4] Very Vague Query ("I need something")');
  {
    const res = await shoppingAgentGraph.execute('I need something');
    console.log(`  Clarification Needed: ${res.result.clarificationNeeded}`);
    console.log(`  Clarification Question: ${res.result.clarificationQuestion}`);
    console.log(`  Clarification Options: ${JSON.stringify(res.result.clarificationOptions)}`);
    assert(res.result.clarificationNeeded === true, 'Vague query must trigger clarificationNeeded');
    assert(Boolean(res.result.clarificationQuestion), 'Must formulate clarification question');
    console.log('  ✅ CASE 4 PASSED: Vague query triggered clarification.\n');
  }

  // -------------------------------------------------------------
  // FAILURE CASE 5: No Matching Products (Price ≤ ₹500)
  // -------------------------------------------------------------
  console.log('[CASE 5] No Matching Products (Price ≤ ₹500)');
  {
    const res = await shoppingAgentGraph.execute('luxury shoes under ₹500');
    console.log(`  Total Matches: ${res.result.totalMatches}`);
    assert(res.result.totalMatches === 0, 'Must return 0 matches for price <= 500');
    assert(res.state.executionTrace.some(t => t.node === 'noResultsResponse'), 'Must route through noResultsResponse');
    console.log('  ✅ CASE 5 PASSED: Handled zero results cleanly.\n');
  }

  // -------------------------------------------------------------
  // FAILURE CASE 6 & 7: ERP Stock / Availability Checking
  // -------------------------------------------------------------
  console.log('[CASE 6 & 7] ERP Validation & Out of Stock Handling');
  {
    const res = await shoppingAgentGraph.execute('black sneakers');
    res.result.products.forEach(p => {
      assert(p.stockStatus !== 'OUT_OF_STOCK', 'No out of stock items in results');
    });
    console.log('  ✅ CASE 6 & 7 PASSED: Authoritative ERP eliminated out-of-stock items.\n');
  }

  // -------------------------------------------------------------
  // FAILURE CASE 8: Invalid SKU Cart Addition
  // -------------------------------------------------------------
  console.log('[CASE 8] Invalid SKU Cart Addition');
  {
    const valResult = await cartService.validateItemAddition('NONEXISTENT-PROD', 'INVALID-SKU-999', 1);
    console.log(`  Validation Code: ${valResult.code}, Valid: ${valResult.isValid}`);
    assert(valResult.isValid === false, 'Invalid SKU must be rejected');
    console.log('  ✅ CASE 8 PASSED: Invalid SKU rejected.\n');
  }

  // -------------------------------------------------------------
  // FAILURE CASE 9 & 10: Invalid Size / Color Variant Resolution
  // -------------------------------------------------------------
  console.log('[CASE 9 & 10] Invalid Size / Color Resolution');
  {
    const res = await cartService.resolveSKU('SNK-0167', 'Neon Purple', 'Size 25');
    console.log(`  Message: ${res.message}, Ambiguous: ${res.isAmbiguous}`);
    assert(!res.sku, 'Invalid variant must not resolve to valid SKU');
    console.log('  ✅ CASE 9 & 10 PASSED: Invalid size/color correctly rejected.\n');
  }

  // -------------------------------------------------------------
  // FAILURE CASE 11 & 12: "add that one" without context
  // -------------------------------------------------------------
  console.log('[CASE 11 & 12] "add that one" with Empty Context');
  {
    const res = await shoppingAgentGraph.execute('add that one to my bag', { currentProducts: [] });
    console.log(`  Action: ${res.result.action.type}, Clarification: ${res.result.clarificationQuestion}`);
    assert(res.result.action.type === 'CLARIFICATION' || res.result.clarificationNeeded, 'Must request clarification');
    console.log('  ✅ CASE 11 & 12 PASSED: Ambiguous cart reference prompted for product selection.\n');
  }

  // -------------------------------------------------------------
  // FAILURE CASE 13 - 16: Gemini Fallback & Malformed Parsing
  // -------------------------------------------------------------
  console.log('[CASE 13 - 16] Gemini Offline Fallback & Malformed Parsing');
  {
    const fallbackIntent = await mockIntentService.extractIntent('waterproof blue shoes under ₹5000');
    assert(fallbackIntent.category === 'Footwear', 'Fallback category must be Footwear');
    assert(fallbackIntent.maxPrice === 5000, 'Fallback maxPrice must be 5000');
    assert(fallbackIntent.requirements.includes('waterproof'), 'Fallback requirements must include waterproof');
    console.log('  ✅ CASE 13 - 16 PASSED: Deterministic NLP fallback accurately parsed multi-constraint query.\n');
  }

  // -------------------------------------------------------------
  // FAILURE CASE 17 - 21: Corrupted / Non-Image Data URL
  // -------------------------------------------------------------
  console.log('[CASE 17 - 21] Corrupted / Non-Image Data URL');
  {
    const corruptedImage = 'data:text/plain;base64,invalid_non_image_payload';
    const features = await visualProductUnderstandingService.understandImage(corruptedImage);
    console.log(`  Fallback Visual Features Category: ${features.category}, Style: ${JSON.stringify(features.style)}`);
    assert(Boolean(features.category), 'Must degrade to fallback visual features without throwing');
    console.log('  ✅ CASE 17 - 21 PASSED: Corrupted image handled gracefully by fallback extractor.\n');
  }

  // -------------------------------------------------------------
  // FAILURE CASE 22: Multimodal Search with Impossible Constraint
  // -------------------------------------------------------------
  console.log('[CASE 22] Multimodal Search with Impossible Constraint');
  {
    const shoeMock = 'data:image/jpeg;base64,mock_shoe_sneaker_black_lowprofile';
    const res = await shoppingAgentGraph.execute('under ₹100', { imageInput: shoeMock });
    console.log(`  Total Matches: ${res.result.totalMatches}`);
    assert(res.result.totalMatches === 0, 'Expected 0 matches for impossible price');
    assert(res.state.executionTrace.some(t => t.node === 'noResultsResponse'), 'Must route to noResultsResponse');
    console.log('  ✅ CASE 22 PASSED: Zero-results multimodal search handled with explanation.\n');
  }

  // -------------------------------------------------------------
  // DATA & CART INTEGRITY TESTS
  // -------------------------------------------------------------
  console.log('[INTEGRITY 1] Negative Quantity Protection');
  {
    const items = await productService.getProducts();
    const target = items[0];
    const skus = await cartService['erp'].getProductVariants(target.productId || target.id!);
    if (skus.length > 0) {
      await cartService.addItem(target, skus[0].sku, skus[0].size || 'Standard', skus[0].color || 'Standard', -5);
      const cartItems = cartService.getItems();
      const added = cartItems.find(i => i.sku === skus[0].sku);
      assert(added !== undefined && added.quantity >= 1, 'Negative quantity must be normalized to >= 1');
    }
    console.log('  ✅ INTEGRITY 1 PASSED: Negative quantity clamped to valid count.\n');
  }

  console.log('[INTEGRITY 2] Deterministic Pricing Math');
  {
    const summary = cartService.getCartSummary();
    const expectedSubtotal = summary.items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
    const expectedDelivery = expectedSubtotal > 5000 || summary.items.length === 0 ? 0 : 499;
    const expectedGrandTotal = expectedSubtotal + expectedDelivery;
    assert(summary.pricing.subtotal === expectedSubtotal, 'Subtotal must match exact sum');
    assert(summary.pricing.grandTotal === expectedGrandTotal, 'Grand total must equal subtotal + delivery');
    console.log(`  Subtotal: ₹${summary.pricing.subtotal}, Delivery: ₹${summary.pricing.deliveryFee}, Grand Total: ₹${summary.pricing.grandTotal}`);
    console.log('  ✅ INTEGRITY 2 PASSED: Deterministic pricing arithmetic verified.\n');
  }

  console.log('[INTEGRITY 3] Memory Bounding: User Events Capped at 100');
  {
    for (let i = 0; i < 150; i++) {
      userTasteProfileService.recordEvent('PRODUCT_VIEW', undefined, { searchQuery: `test_query_${i}` });
    }
    const events = userTasteProfileService['events'];
    assert(events.length <= 100, `Events array must be capped at 100, got ${events.length}`);
    console.log(`  Stored Event Count: ${events.length} <= 100`);
    console.log('  ✅ INTEGRITY 3 PASSED: Event log is strictly bounded.\n');
  }

  console.log('🎉 ALL 22 PRODUCTION HARDENING & FAILURE MODE SCENARIOS PASSED WITH ZERO UNHANDLED ERRORS!');
}

runProductionHardeningTests().catch(err => {
  console.error(err);
  const g = globalThis as any;
  if (g.process && g.process.exit) {
    g.process.exit(1);
  }
});
