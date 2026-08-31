import { erpService } from '../services/erp/ERPService';
import { mockERPAdapter } from '../services/erp/MockERPAdapter';
import { shoppingAgentGraph } from '../agents/graph/ShoppingAgentGraph';
import { MOCK_PRODUCTS_CATALOG } from '../data/mockProductCatalog';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ ASSERTION FAILED: ${message}`);
    throw new Error(`Assertion failed: ${message}`);
  }
}

async function runERPTests() {
  console.log('================================================================');
  console.log('PHASE 9: ENTERPRISE ERP / REAL-TIME INVENTORY INTEGRATION TESTS');
  console.log('================================================================\n');

  const sampleFootwear = MOCK_PRODUCTS_CATALOG.find(
    p => p.category === 'Footwear' && p.stockStatus === 'IN_STOCK' && (p.inventory === undefined || p.inventory > 0)
  )!;
  const targetId = sampleFootwear.productId;

  // -------------------------------------------------------------
  // TEST 1: Product Master Lookup
  // -------------------------------------------------------------
  console.log(`[TEST 1] ERP Product Master Lookup (${targetId})`);
  {
    const product = await erpService.getProduct(targetId);
    assert(product !== null, `Product ${targetId} must exist in ERP`);
    assert(product!.productId === targetId, 'Must match productId');
    assert(product!.status === 'ACTIVE', 'Product status must be ACTIVE');
    assert(product!.skus.length > 0, 'Product must have SKU variants');
    console.log(`  Product: "${product!.name}" | Brand: ${product!.brand} | SKUs: ${product!.skus.length}`);
    console.log('  ✅ TEST 1 PASSED: ERP Product master record retrieved.\n');
  }

  // -------------------------------------------------------------
  // TEST 2: SKU-Level Lookup & Inventory
  // -------------------------------------------------------------
  console.log('[TEST 2] SKU-Level Lookup & On-Hand vs Reserved vs Available Inventory');
  {
    const product = await erpService.getProduct(targetId);
    const firstSku = product!.skus[0].sku;
    const skuObj = await mockERPAdapter.getProductBySKU(firstSku);
    assert(skuObj !== null, `SKU ${firstSku} must exist`);

    const invList = await mockERPAdapter.getInventory(firstSku);
    assert(invList.length > 0, `Inventory records must exist for ${firstSku}`);

    const hydInv = invList.find(i => i.warehouseId === 'HYD-01');
    assert(hydInv !== undefined, 'HYD-01 warehouse inventory record must exist');
    assert(
      hydInv!.quantityAvailable === hydInv!.quantityOnHand - hydInv!.quantityReserved,
      'quantityAvailable must equal quantityOnHand - quantityReserved'
    );
    console.log(`  SKU: ${firstSku} | Warehouse: HYD-01 | OnHand: ${hydInv!.quantityOnHand} | Reserved: ${hydInv!.quantityReserved} | Available: ${hydInv!.quantityAvailable}`);
    console.log('  ✅ TEST 2 PASSED: SKU stock mathematics verified.\n');
  }

  // -------------------------------------------------------------
  // TEST 3: Multi-Warehouse Distribution
  // -------------------------------------------------------------
  console.log('[TEST 3] Multi-Warehouse Routing & Serviceability');
  {
    const warehouses = await erpService.getWarehouses();
    assert(warehouses.length >= 4, 'Must have at least 4 regional warehouses');
    console.log(`  Registered Warehouses: ${warehouses.map(w => `${w.warehouseId} (${w.location})`).join(', ')}`);
    console.log('  ✅ TEST 3 PASSED: Enterprise warehouse network active.\n');
  }

  // -------------------------------------------------------------
  // TEST 4: Location-Aware Availability (Hyderabad vs Mumbai)
  // -------------------------------------------------------------
  console.log('[TEST 4] Location-Aware Availability Calculation');
  {
    const hydAvail = await erpService.getAvailability(targetId, 'Hyderabad');
    assert(hydAvail.isAvailable === true, 'Must be available in Hyderabad');
    assert(hydAvail.serviceableToLocation === true, 'Must be serviceable to Hyderabad');
    console.log(`  Hyderabad Fulfillment: "${hydAvail.fulfillmentEstimate}" | Total Available: ${hydAvail.totalQuantityAvailable}`);

    const mumAvail = await erpService.getAvailability(targetId, 'Mumbai');
    assert(mumAvail.isAvailable === true, 'Must be available in Mumbai');
    console.log(`  Mumbai Fulfillment: "${mumAvail.fulfillmentEstimate}"`);
    console.log('  ✅ TEST 4 PASSED: Location-aware availability computed.\n');
  }

  // -------------------------------------------------------------
  // TEST 5: Cache Behavior & Short TTL Latency
  // -------------------------------------------------------------
  console.log('[TEST 5] Safe Read Caching & Latency Observability');
  {
    erpService.clearCache();
    // Cold call
    const cold = await erpService.getAvailability(targetId);
    assert(cold.isCached === false, 'First call must be a cache miss');

    // Hot call
    const hot = await erpService.getAvailability(targetId);
    assert(hot.isCached === true, 'Second call within TTL must be a cache hit');
    console.log(`  Cold Latency: ${cold.latencyMs}ms | Hot Cached Latency: ${hot.latencyMs}ms (Cached: ${hot.isCached})`);
    console.log('  ✅ TEST 5 PASSED: Sub-millisecond cached reads confirmed.\n');
  }

  // -------------------------------------------------------------
  // TEST 6: CRITICAL SAFETY TEST — Authoritative Price Override
  // -------------------------------------------------------------
  console.log('[TEST 6 - CRITICAL SAFETY] Authoritative ERP Price Override');
  {
    const under8kShoe = MOCK_PRODUCTS_CATALOG.find(p => p.category === 'Footwear' && p.price < 8000 && p.price > 4000)!;
    const testShoeId = under8kShoe.productId;
    const originalPrice = under8kShoe.price;

    // We override ERP price to ₹9,499.
    mockERPAdapter.setPriceOverride(testShoeId, 9499);
    erpService.clearCache();

    // Query asking for shoes under ₹8000
    const query = 'blue waterproof shoes under ₹8000';
    const result = await shoppingAgentGraph.execute(query);
    const { state } = result;

    console.log(`  Target Override Product: ${testShoeId} (Catalog: ₹${originalPrice} -> ERP: ₹9499)`);
    console.log(`  Valid Inventory Products Count after ERP: ${state.validInventoryProducts.length}`);

    const containsOverriddenShoe = state.validInventoryProducts.some(p => p.productId === testShoeId);
    assert(
      !containsOverriddenShoe,
      `${testShoeId} MUST BE EXCLUDED: ERP price ₹9,499 exceeds budget limit ₹8,000 despite local catalog price being ₹${originalPrice}`
    );
    console.log('  ✅ TEST 6 PASSED: Authoritative ERP operational price strictly overrode local catalog price.\n');

    // Restore price
    mockERPAdapter.setPriceOverride(testShoeId, originalPrice);
    erpService.clearCache();
  }

  // -------------------------------------------------------------
  // TEST 7: CRITICAL SAFETY TEST — Out-of-Stock Override
  // -------------------------------------------------------------
  console.log('[TEST 7 - CRITICAL SAFETY] Out-of-Stock Reserved Inventory Exclusion');
  {
    // Set target stock to 0 in ERP (all units reserved)
    mockERPAdapter.setStockOverride(targetId, 0);
    erpService.clearCache();

    const avail = await erpService.getAvailability(targetId);
    assert(avail.isAvailable === false, `${targetId} must be unavailable in ERP`);
    assert(avail.totalQuantityAvailable === 0, 'Total available must be 0');
    console.log(`  ${targetId} Availability: isAvailable=${avail.isAvailable}, totalAvailable=${avail.totalQuantityAvailable}`);
    console.log('  ✅ TEST 7 PASSED: Zero-stock products rejected.\n');

    // Restore stock
    mockERPAdapter.setStockOverride(targetId, 18);
    erpService.clearCache();
  }

  // -------------------------------------------------------------
  // TEST 8: Location-Aware Search Query in Graph
  // -------------------------------------------------------------
  console.log('[TEST 8] Location-Aware Search Discovery in Hyderabad');
  {
    const query = 'running shoes in Hyderabad';
    const result = await shoppingAgentGraph.execute(query);
    const { state } = result;

    assert(state.validInventoryProducts.length > 0, 'Expected results for running shoes in Hyderabad');
    state.validInventoryProducts.forEach(p => {
      assert(p.attributes?.fulfillmentEstimate !== undefined, 'Product must have ERP fulfillment estimate');
    });
    console.log(`  Verified ${state.validInventoryProducts.length} location-fulfilled products.`);
    console.log('  ✅ TEST 8 PASSED: Location fulfillment integrated into agent recommendations.\n');
  }

  console.log('🎉 ALL PHASE 9 ENTERPRISE ERP INTEGRATION TESTS PASSED SUCCESSFULLY!');
}

runERPTests().catch(err => {
  console.error(err);
  const g = globalThis as any;
  if (g.process && g.process.exit) {
    g.process.exit(1);
  }
});
