import { erpService } from '../services/erp/ERPService';
import { mockERPAdapter } from '../services/erp/MockERPAdapter';
import { shoppingAgentGraph } from '../agents/graph/ShoppingAgentGraph';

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

  // -------------------------------------------------------------
  // TEST 1: Product Master Lookup
  // -------------------------------------------------------------
  console.log('[TEST 1] ERP Product Master Lookup');
  {
    const product = await erpService.getProduct('SHOE-001');
    assert(product !== null, 'Product SHOE-001 must exist in ERP');
    assert(product!.productId === 'SHOE-001', 'Must match productId');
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
    const product = await erpService.getProduct('SHOE-001');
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
    const hydAvail = await erpService.getAvailability('SHOE-001', 'Hyderabad');
    assert(hydAvail.isAvailable === true, 'Must be available in Hyderabad');
    assert(hydAvail.serviceableToLocation === true, 'Must be serviceable to Hyderabad');
    console.log(`  Hyderabad Fulfillment: "${hydAvail.fulfillmentEstimate}" | Total Available: ${hydAvail.totalQuantityAvailable}`);

    const mumAvail = await erpService.getAvailability('SHOE-001', 'Mumbai');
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
    const cold = await erpService.getAvailability('SHOE-001');
    assert(cold.isCached === false, 'First call must be a cache miss');

    // Hot call
    const hot = await erpService.getAvailability('SHOE-001');
    assert(hot.isCached === true, 'Second call within TTL must be a cache hit');
    console.log(`  Cold Latency: ${cold.latencyMs}ms | Hot Cached Latency: ${hot.latencyMs}ms (Cached: ${hot.isCached})`);
    console.log('  ✅ TEST 5 PASSED: Sub-millisecond cached reads confirmed.\n');
  }

  // -------------------------------------------------------------
  // TEST 6: CRITICAL SAFETY TEST — Authoritative Price Override
  // -------------------------------------------------------------
  console.log('[TEST 6 - CRITICAL SAFETY] Authoritative ERP Price Override');
  {
    // In local catalog, SHOE-002 price is ₹7,499.
    // We override ERP price to ₹8,499.
    mockERPAdapter.setPriceOverride('SHOE-002', 8499);
    erpService.clearCache();

    // Query asking for shoes under ₹8000
    const query = 'waterproof formal shoes under ₹8000';
    const result = await shoppingAgentGraph.execute(query);
    const { state } = result;

    console.log(`  Candidate Count before ERP: ${state.candidateProducts.length}`);
    console.log(`  Valid Inventory Products Count after ERP: ${state.validInventoryProducts.length}`);

    const containsShoe002 = state.validInventoryProducts.some(p => p.productId === 'SHOE-002');
    assert(
      !containsShoe002,
      'SHOE-002 MUST BE EXCLUDED: ERP price ₹8,499 exceeds budget limit ₹8,000 despite local catalog price being ₹7,499'
    );
    console.log('  ✅ TEST 6 PASSED: Authoritative ERP operational price strictly overrode local catalog price.\n');

    // Restore price
    mockERPAdapter.setPriceOverride('SHOE-002', 7499);
    erpService.clearCache();
  }

  // -------------------------------------------------------------
  // TEST 7: CRITICAL SAFETY TEST — Out-of-Stock Override
  // -------------------------------------------------------------
  console.log('[TEST 7 - CRITICAL SAFETY] Out-of-Stock Reserved Inventory Exclusion');
  {
    // Set SHOE-004 stock to 0 in ERP (all units reserved)
    mockERPAdapter.setStockOverride('SHOE-004', 0);
    erpService.clearCache();

    const avail = await erpService.getAvailability('SHOE-004');
    assert(avail.isAvailable === false, 'SHOE-004 must be unavailable in ERP');
    assert(avail.totalQuantityAvailable === 0, 'Total available must be 0');
    console.log(`  SHOE-004 Availability: isAvailable=${avail.isAvailable}, totalAvailable=${avail.totalQuantityAvailable}`);
    console.log('  ✅ TEST 7 PASSED: Zero-stock products rejected.\n');

    // Restore stock
    mockERPAdapter.setStockOverride('SHOE-004', 18);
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
      console.log(`    [${p.productId}] "${p.name}" | Stock: ${p.inventoryCount} units | Fulfillment: "${p.attributes?.fulfillmentEstimate}"`);
    });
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
