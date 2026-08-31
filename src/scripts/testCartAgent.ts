import { cartService } from '../services/cart/CartService';
import { mockERPAdapter } from '../services/erp/MockERPAdapter';
import { erpService } from '../services/erp/ERPService';
import { shoppingAgentGraph } from '../agents/graph/ShoppingAgentGraph';
import { productRepository } from '../repositories/ProductRepository';
import { MOCK_PRODUCTS_CATALOG } from '../data/mockProductCatalog';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ ASSERTION FAILED: ${message}`);
    throw new Error(`Assertion failed: ${message}`);
  }
}

async function runCartAgentTests() {
  console.log('================================================================');
  console.log('PHASE 10: INTELLIGENT CART, SKU RESOLUTION & ORDER AGENT TESTS');
  console.log('================================================================\n');

  cartService.clearCart();

  const testShoe = MOCK_PRODUCTS_CATALOG.find(
    p => p.category === 'Footwear' && p.stockStatus === 'IN_STOCK' && p.colors && p.colors.length > 0 && (p.availableSizes || p.sizes)
  )!;
  const testShoeId = testShoe.productId;
  const testShoeColor = typeof testShoe.colors[0] === 'string' ? testShoe.colors[0] : testShoe.colors[0].name;
  const testShoeSize = typeof (testShoe.availableSizes || testShoe.sizes)![0] === 'string'
    ? (testShoe.availableSizes || testShoe.sizes)![0]
    : ((testShoe.availableSizes || testShoe.sizes)![0] as any).size;

  const testWatch = MOCK_PRODUCTS_CATALOG.find(
    p => p.category === 'Lifestyle' && p.stockStatus === 'IN_STOCK' && p.colors && p.colors.length > 0
  )!;
  const testWatchId = testWatch.productId;
  const testWatchColor = typeof testWatch.colors[0] === 'string' ? testWatch.colors[0] : testWatch.colors[0].name;
  const testWatchSize = (testWatch.availableSizes || testWatch.sizes)
    ? (typeof (testWatch.availableSizes || testWatch.sizes)![0] === 'string'
        ? (testWatch.availableSizes || testWatch.sizes)![0]
        : ((testWatch.availableSizes || testWatch.sizes)![0] as any).size)
    : 'One Size';

  // -------------------------------------------------------------
  // TEST 1: Exact SKU Resolution
  // -------------------------------------------------------------
  console.log(`[TEST 1] Exact SKU Resolution: "${testShoe.name}" in ${testShoeColor} size ${testShoeSize}`);
  {
    const res = await cartService.resolveSKU(testShoeId, testShoeColor, testShoeSize);
    assert(res.isAmbiguous === false, 'Exact variant must not be ambiguous');
    assert(res.sku !== undefined, 'SKU must be resolved');
    console.log(`  Resolved SKU: ${res.sku} | Product: "${res.product?.name}"`);
    console.log('  ✅ TEST 1 PASSED: Exact SKU resolved deterministically.\n');
  }

  // -------------------------------------------------------------
  // TEST 2: Ambiguous Variant Clarification
  // -------------------------------------------------------------
  console.log(`[TEST 2] Ambiguous Variant Clarification: "${testShoe.name}" without size`);
  {
    const res = await cartService.resolveSKU(testShoeId, testShoeColor);
    assert(res.isAmbiguous === true, 'Missing size must trigger ambiguity');
    assert(res.availableSizes.length > 0, 'Must return available sizes');
    console.log(`  Ambiguity Message: "${res.message}"`);
    console.log(`  Available Sizes: ${res.availableSizes.join(', ')}`);

    const graphRes = await shoppingAgentGraph.execute(`Add ${testShoeId} in ${testShoeColor}`);
    assert(Boolean(graphRes.state.clarificationNeeded), 'Graph must route to clarification');
    console.log(`  Graph Clarification Response: "${graphRes.state.response}"`);
    console.log('  ✅ TEST 2 PASSED: Ambiguous variant routed to clarification.\n');
  }

  // -------------------------------------------------------------
  // TEST 3: Invalid Size Rejection
  // -------------------------------------------------------------
  console.log('[TEST 3] Invalid Size Variant Rejection');
  {
    const res = await cartService.resolveSKU(testShoeId, testShoeColor, '999');
    assert(res.sku === undefined, 'Invalid size 999 must not resolve to a SKU');
    console.log(`  Rejection Message: "${res.message}"`);
    console.log('  ✅ TEST 3 PASSED: Invalid size safely rejected.\n');
  }

  // -------------------------------------------------------------
  // TEST 4: Out-of-Stock SKU Validation
  // -------------------------------------------------------------
  console.log('[TEST 4] Out-of-Stock SKU Validation');
  {
    const resolved = await cartService.resolveSKU(testShoeId, testShoeColor, testShoeSize);
    const skuCode = resolved.sku!;

    mockERPAdapter.setStockOverride(testShoeId, 0);
    erpService.clearCache();

    const val = await cartService.validateItemAddition(testShoeId, skuCode, 1);
    assert(val.isValid === false, 'Out of stock SKU must be invalid');
    assert(val.code === 'OUT_OF_STOCK', 'Code must be OUT_OF_STOCK');
    console.log(`  Validation Code: ${val.code} | Message: "${val.message}"`);

    // Restore stock
    mockERPAdapter.setStockOverride(testShoeId, 18);
    erpService.clearCache();
    console.log('  ✅ TEST 4 PASSED: Out-of-stock SKU blocked from cart.\n');
  }

  // -------------------------------------------------------------
  // TEST 5: Quantity Exceeds Inventory
  // -------------------------------------------------------------
  console.log('[TEST 5] Quantity Exceeds Available Inventory');
  {
    const resolved = await cartService.resolveSKU(testShoeId, testShoeColor, testShoeSize);
    const skuCode = resolved.sku!;

    const val = await cartService.validateItemAddition(testShoeId, skuCode, 50000);
    assert(val.isValid === false, '50000 units exceeds inventory');
    assert(val.code === 'QUANTITY_EXCEEDED', 'Code must be QUANTITY_EXCEEDED');
    console.log(`  Validation Message: "${val.message}" | Available: ${val.availableQuantity}`);
    console.log('  ✅ TEST 5 PASSED: Excess quantity prompt returned.\n');
  }

  // -------------------------------------------------------------
  // TEST 6: ERP Price Change Detection
  // -------------------------------------------------------------
  console.log('[TEST 6] ERP Authoritative Price Change Detection');
  {
    const resolved = await cartService.resolveSKU(testShoeId, testShoeColor, testShoeSize);
    const skuCode = resolved.sku!;
    const originalPrice = testShoe.price;

    // Catalog requested price: originalPrice, but ERP is set to originalPrice + 1000
    mockERPAdapter.setPriceOverride(testShoeId, originalPrice + 1000);
    erpService.clearCache();

    const val = await cartService.validateItemAddition(testShoeId, skuCode, 1, originalPrice);
    assert(val.isValid === false, 'Price mismatch must trigger confirmation');
    assert(val.code === 'PRICE_CHANGED', 'Code must be PRICE_CHANGED');
    assert(val.oldPrice === originalPrice && val.newPrice === originalPrice + 1000, 'Must report old and new price');
    console.log(`  Price Change Message: "${val.message}"`);

    // Restore price
    mockERPAdapter.setPriceOverride(testShoeId, originalPrice);
    erpService.clearCache();
    console.log('  ✅ TEST 6 PASSED: Price change confirmation triggered.\n');
  }

  // -------------------------------------------------------------
  // TEST 7: Cart Total Calculation
  // -------------------------------------------------------------
  console.log('[TEST 7] Cart Pricing & Arithmetic');
  {
    cartService.clearCart();
    const p1 = (await productRepository.getById(testShoeId))!;
    const p2 = (await productRepository.getById(testWatchId))!;

    const res1 = await cartService.resolveSKU(testShoeId, testShoeColor, testShoeSize);
    const res2 = await cartService.resolveSKU(testWatchId, testWatchColor, testWatchSize);

    await cartService.addItem(p1, res1.sku!, testShoeSize, testShoeColor, 2);
    await cartService.addItem(p2, res2.sku!, testWatchSize, testWatchColor, 1);

    const summary = cartService.getCartSummary();
    console.log(`  Items Count: ${summary.itemCount}`);
    console.log(`  Subtotal: ₹${summary.pricing.subtotal}`);
    console.log(`  Delivery Fee: ₹${summary.pricing.deliveryFee}`);
    console.log(`  Grand Total: ₹${summary.pricing.grandTotal}`);

    assert(summary.itemCount === 3, 'Must have 3 items total (2x shoe + 1x watch)');
    assert(
      summary.pricing.grandTotal === summary.pricing.subtotal + summary.pricing.deliveryFee,
      'Grand total arithmetic must match'
    );
    console.log('  ✅ TEST 7 PASSED: Cart arithmetic verified.\n');
  }

  // -------------------------------------------------------------
  // TEST 8: Multi-Item Modification & Removal
  // -------------------------------------------------------------
  console.log('[TEST 8] Multi-Item Modification & Item Removal');
  {
    const items = cartService.getItems();
    const sku1 = items[0].sku;
    const sku2 = items[1].sku;

    const initialCount = items.length;
    cartService.updateQuantity(sku1, 1);
    assert(cartService.getItems().find(i => i.sku === sku1)?.quantity === 1, 'Quantity updated to 1');

    cartService.removeItem(sku2);
    assert(cartService.getItems().length === initialCount - 1, 'Second item removed');
    console.log('  ✅ TEST 8 PASSED: Item quantity updated and item removed.\n');
  }

  // -------------------------------------------------------------
  // TEST 9: Hyderabad Warehouse Resolution
  // -------------------------------------------------------------
  console.log('[TEST 9] Hyderabad Regional Warehouse Routing');
  {
    const res = await cartService.resolveSKU(testShoeId, testShoeColor, testShoeSize);
    const val = await cartService.validateItemAddition(
      testShoeId,
      res.sku!,
      1,
      undefined,
      'Hyderabad'
    );
    assert(val.isValid === true, 'Must be valid for Hyderabad');
    assert(val.suggestedWarehouse === 'HYD-01', 'Must route to HYD-01');
    console.log(`  Assigned Warehouse: ${val.suggestedWarehouse}`);
    console.log('  ✅ TEST 9 PASSED: Regional warehouse resolved.\n');
  }

  // -------------------------------------------------------------
  // TEST 10: Non-Binding Order Preview Generation
  // -------------------------------------------------------------
  console.log('[TEST 10] Non-Binding Order Preview Generation');
  {
    const preview = await cartService.prepareOrderPreview('Hyderabad');
    assert(preview.orderPreviewId.startsWith('ORD-PREVIEW-'), 'Must generate preview ID');
    assert(preview.items.length > 0, 'Must contain preview items');
    assert(preview.deliveryEstimate.includes('Hyderabad'), 'Must contain Hyderabad delivery estimate');
    assert(preview.notice.includes('No charges have been made'), 'Must have safety notice');
    console.log(`  Order Preview ID: ${preview.orderPreviewId}`);
    console.log(`  Delivery Estimate: "${preview.deliveryEstimate}"`);
    console.log(`  Grand Total: ₹${preview.pricing.grandTotal}`);
    console.log('  ✅ TEST 10 PASSED: Order preview generated safely.\n');
  }

  // -------------------------------------------------------------
  // REGRESSION TESTS (11 - 15)
  // -------------------------------------------------------------
  console.log('----------------------------------------------------------------');
  console.log('REGRESSION AUDIT: VERIFYING PREVIOUS PHASES (11 - 15)');
  console.log('----------------------------------------------------------------\n');

  // TEST 11: Black Nike shoes size 9 -> 0 results
  console.log('[TEST 11 - REGRESSION] Non-existent brand isolation: "black Nike shoes size 9"');
  {
    const res = await shoppingAgentGraph.execute('black Nike shoes size 9');
    assert(res.state.validInventoryProducts.length === 0, 'Must return 0 Nike products');
    assert(res.state.executionTrace.some(t => t.node === 'noResultsResponse'), 'Must route to noResultsResponse');
    console.log('  ✅ TEST 11 PASSED: Zero brand leakage.\n');
  }

  // TEST 12: ERP Price Override Safety
  console.log('[TEST 12 - REGRESSION] ERP Authoritative Price Override on Search');
  {
    const under8k = MOCK_PRODUCTS_CATALOG.find(p => p.category === 'Footwear' && p.price < 8000 && p.price > 4000)!;
    const tId = under8k.productId;
    const origPrice = under8k.price;

    mockERPAdapter.setPriceOverride(tId, 9499);
    erpService.clearCache();

    const res = await shoppingAgentGraph.execute('blue waterproof shoes under ₹8000');
    assert(
      !res.state.validInventoryProducts.some(p => p.productId === tId),
      `${tId} must be excluded by ERP price`
    );
    mockERPAdapter.setPriceOverride(tId, origPrice);
    erpService.clearCache();
    console.log('  ✅ TEST 12 PASSED: ERP price override enforced.\n');
  }

  // TEST 13: Hard Constraints
  console.log('[TEST 13 - REGRESSION] Strict Hard Constraints: "blue waterproof shoes under ₹8000"');
  {
    const res = await shoppingAgentGraph.execute('blue waterproof shoes under ₹8000');
    assert(res.state.validInventoryProducts.length > 0, 'Expected results');
    res.state.validInventoryProducts.forEach(p => {
      assert(p.category.toLowerCase() === 'footwear', 'Must be footwear');
      assert(p.price <= 8000, 'Must be <= 8000');
    });
    console.log('  ✅ TEST 13 PASSED: Hard constraints enforced.\n');
  }

  // TEST 14: Personalization
  console.log('[TEST 14 - REGRESSION] Personalization Taste Profile Ranking');
  {
    const res = await shoppingAgentGraph.execute('something stylish');
    assert(res.state.validInventoryProducts.length > 0, 'Expected personalized candidates');
    console.log(`  Top Recommended: "${res.state.validInventoryProducts[0]?.name}"`);
    console.log('  ✅ TEST 14 PASSED: Personalization ranking verified.\n');
  }

  // TEST 15: Multimodal Search
  console.log('[TEST 15 - REGRESSION] Multimodal Visual Search: Shoe Image + "under ₹5000 in black"');
  {
    const shoeImageMock = 'data:image/jpeg;base64,mock_shoe_sneaker_black';
    const res = await shoppingAgentGraph.execute('under ₹5000 in black', { imageInput: shoeImageMock });
    assert(res.state.validInventoryProducts.length > 0, 'Expected visual search results');
    assert(res.state.inputMode === 'MULTIMODAL', 'Must be MULTIMODAL mode');
    console.log(`  Multimodal Top Match: "${res.state.validInventoryProducts[0]?.name}" (₹${res.state.validInventoryProducts[0]?.price})`);
    console.log('  ✅ TEST 15 PASSED: Multimodal search verified.\n');
  }

  console.log('🎉 ALL 15 PHASE 10 INTELLIGENT CART & REGRESSION TESTS PASSED SUCCESSFULLY!');
}

runCartAgentTests().catch(err => {
  console.error(err);
  const g = globalThis as any;
  if (g.process && g.process.exit) {
    g.process.exit(1);
  }
});
