import { hybridSearchEngine } from '../services/search/HybridSearchEngine';
import { shoppingIntentService } from '../services/ai/ShoppingIntentService';
import { IntentToProductFilter } from '../adapters/IntentToProductFilter';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ ASSERTION FAILED: ${message}`);
    throw new Error(`Assertion failed: ${message}`);
  }
}

async function runHardConstraintAudit() {
  console.log('================================================================');
  console.log('PHASE 4 AUDIT: STRICT HARD CONSTRAINT VALIDATION');
  console.log('================================================================\n');

  await hybridSearchEngine.ensureCatalogIndexed();

  // -------------------------------------------------------------
  // TEST 1: "black Nike shoes size 9"
  // -------------------------------------------------------------
  console.log('[TEST 1] Query: "black Nike shoes size 9"');
  {
    const query = 'black Nike shoes size 9';
    const { intent } = await shoppingIntentService.understandIntent(query);
    const hardCriteria = IntentToProductFilter.convert(intent);
    const results = await hybridSearchEngine.search(query, { intent, hardFilterCriteria: hardCriteria });

    console.log(`  Extracted Intent: category=${intent.category}, brand=${JSON.stringify(intent.brand)}, color=${JSON.stringify(intent.color)}, size=${JSON.stringify(intent.size)}`);
    console.log(`  Returned Items Count: ${results.length}`);

    // Since our catalog contains Velocity Lab, AURA Atelier, Aethelstan & Co., etc., but not Nike:
    // ALL returned products MUST have brand === 'Nike'. If 0 exist, results must be 0!
    for (const r of results) {
      const p = r.product;
      assert(p.category.toLowerCase() === 'footwear', `Product ${p.productId} must be category Footwear, was ${p.category}`);
      assert(p.brand.toLowerCase().includes('nike'), `Product ${p.productId} must be brand Nike, was ${p.brand}`);
    }

    if (results.length === 0) {
      console.log('  ✅ PASSED: 0 products returned because no catalog item satisfies brand = Nike (Hard constraint strictly enforced).');
    } else {
      console.log(`  ✅ PASSED: All ${results.length} returned items strictly satisfy brand = Nike.`);
    }
  }
  console.log('----------------------------------------------------------------\n');

  // -------------------------------------------------------------
  // TEST 2: "blue waterproof shoes under ₹8000"
  // -------------------------------------------------------------
  console.log('[TEST 2] Query: "blue waterproof shoes under ₹8000"');
  {
    const query = 'blue waterproof shoes under ₹8000';
    const { intent } = await shoppingIntentService.understandIntent(query);
    const hardCriteria = IntentToProductFilter.convert(intent);
    const results = await hybridSearchEngine.search(query, { intent, hardFilterCriteria: hardCriteria });

    console.log(`  Extracted Intent: category=${intent.category}, waterproof=${intent.requirements.includes('waterproof')}, maxPrice=${intent.maxPrice}, color=${JSON.stringify(intent.color)}`);
    console.log(`  Returned Items Count: ${results.length}`);
    assert(results.length > 0, 'Expected matching blue waterproof shoes under ₹8000 in catalog');

    for (const r of results) {
      const p = r.product;
      // 1. Category check
      assert(p.category.toLowerCase() === 'footwear', `Product ${p.productId} (${p.name}) category must be Footwear, was ${p.category}`);
      // 2. Budget check
      assert(p.price <= 8000, `Product ${p.productId} price (${p.price}) must be <= 8000`);
      // 3. Waterproof check
      const isWp =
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

      assert(Boolean(isWp), `Product ${p.productId} must be waterproof`);
      // 4. Color check
      const hasBlue = p.colors.some(c => {
        const cName = (typeof c === 'string' ? c : c.name).toLowerCase();
        return cName.includes('blue') || cName.includes('navy') || cName.includes('azure') || cName.includes('ocean');
      });
      assert(hasBlue, `Product ${p.productId} colors (${JSON.stringify(p.colors)}) must contain blue`);
      console.log(`    ✓ Validated: [${p.productId}] ${p.name} (₹${p.price}) — Footwear | Waterproof | Blue`);
    }
    console.log('  ✅ PASSED: Every single returned product satisfies all 4 hard constraints.');
  }
  console.log('----------------------------------------------------------------\n');

  // -------------------------------------------------------------
  // TEST 3: "red size M dress"
  // -------------------------------------------------------------
  console.log('[TEST 3] Query: "red size M dress"');
  {
    const query = 'red size M dress';
    const { intent } = await shoppingIntentService.understandIntent(query);
    const hardCriteria = IntentToProductFilter.convert(intent);
    const results = await hybridSearchEngine.search(query, { intent, hardFilterCriteria: hardCriteria });

    console.log(`  Extracted Intent: category=${intent.category}, subcategory=${intent.subcategory}, color=${JSON.stringify(intent.color)}, size=${JSON.stringify(intent.size)}`);
    console.log(`  Returned Items Count: ${results.length}`);
    assert(results.length > 0, 'Expected matching red size M dresses in catalog');

    for (const r of results) {
      const p = r.product;
      // 1. Category & Subcategory check
      assert(p.category.toLowerCase() === 'fashion', `Product ${p.productId} category must be Fashion, was ${p.category}`);
      assert(p.subcategory.toLowerCase().includes('dress'), `Product ${p.productId} subcategory must be Dresses, was ${p.subcategory}`);
      // 2. Color check
      const hasRed = p.colors.some(c => {
        const cName = (typeof c === 'string' ? c : c.name).toLowerCase();
        return cName.includes('red') || cName.includes('ruby') || cName.includes('burgundy') || cName.includes('crimson');
      });
      assert(hasRed, `Product ${p.productId} colors (${JSON.stringify(p.colors)}) must contain red/burgundy/ruby`);
      // 3. Size check
      const prodSizes = (p.availableSizes || p.sizes || []).map(s => (typeof s === 'string' ? s : s.size).toLowerCase());
      assert(prodSizes.includes('m'), `Product ${p.productId} sizes (${JSON.stringify(prodSizes)}) must include M`);
      console.log(`    ✓ Validated: [${p.productId}] ${p.name} — Fashion / Dresses | Red | Size M`);
    }
    console.log('  ✅ PASSED: Every returned dress strictly satisfies Category, Color Red, and Size M.');
  }
  console.log('----------------------------------------------------------------\n');

  // -------------------------------------------------------------
  // TEST 4: "premium watch under ₹50000"
  // -------------------------------------------------------------
  console.log('[TEST 4] Query: "premium watch under ₹50000"');
  {
    const query = 'premium watch under ₹50000';
    const { intent } = await shoppingIntentService.understandIntent(query);
    const hardCriteria = IntentToProductFilter.convert(intent);
    const results = await hybridSearchEngine.search(query, { intent, hardFilterCriteria: hardCriteria });

    console.log(`  Extracted Intent: category=${intent.category}, maxPrice=${intent.maxPrice}`);
    console.log(`  Returned Items Count: ${results.length}`);
    assert(results.length > 0, 'Expected matching watches under ₹50000 in catalog');

    for (const r of results) {
      const p = r.product;
      assert(p.category.toLowerCase() === 'lifestyle', `Product ${p.productId} category must be Lifestyle, was ${p.category}`);
      assert(p.price <= 50000, `Product ${p.productId} price (${p.price}) must be <= 50000`);
      console.log(`    ✓ Validated: [${p.productId}] ${p.name} (₹${p.price}) — Lifestyle | Price <= 50000`);
    }
    console.log('  ✅ PASSED: Every returned timepiece strictly satisfies Category Lifestyle and Budget Limit.');
  }
  console.log('----------------------------------------------------------------\n');

  // -------------------------------------------------------------
  // TEST 5: Candidate Isolation (Semantic search cannot introduce out-of-candidate items)
  // -------------------------------------------------------------
  console.log('[TEST 5] Candidate Isolation Test: Semantic query "waterproof outdoor hiking" with Hard Filter { category: "Lifestyle" }');
  {
    const query = 'waterproof outdoor hiking';
    const hardCriteria = { category: ['Lifestyle'] };
    const results = await hybridSearchEngine.search(query, { hardFilterCriteria: hardCriteria });

    console.log(`  Hard Filter: category = Lifestyle`);
    console.log(`  Returned Items Count: ${results.length}`);

    // Despite query being "waterproof outdoor hiking" (which strongly matches Boots and Backpacks),
    // Stage 1 hard filter eliminates all non-Lifestyle. ZERO shoes or backpacks may leak into results!
    for (const r of results) {
      const p = r.product;
      assert(p.category.toLowerCase() === 'lifestyle', `Product ${p.productId} leaked out of candidate set! Category was ${p.category}`);
    }
    console.log('  ✅ PASSED: Zero non-lifestyle items leaked into results. Candidate isolation 100% verified.');
  }
  console.log('----------------------------------------------------------------\n');

  console.log('🎉 ALL HARD CONSTRAINT AUDIT ASSERTIONS PASSED WITH ZERO VIOLATIONS!');
}

runHardConstraintAudit().catch(err => {
  console.error(err);
  const g = globalThis as any;
  if (g.process && g.process.exit) {
    g.process.exit(1);
  }
});
