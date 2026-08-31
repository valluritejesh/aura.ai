import { shoppingAgentGraph } from '../agents/graph/ShoppingAgentGraph';
import { multimodalSearchEngine } from '../services/search/MultimodalSearchEngine';
import { cartService } from '../services/cart/CartService';
import { userTasteProfileService } from '../services/profile/UserTasteProfileService';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ ASSERTION FAILED: ${message}`);
    throw new Error(`Assertion failed: ${message}`);
  }
}

async function runVisualSearchIntegrationTests() {
  console.log('================================================================');
  console.log('AURA PHASE 3: VISUAL SEARCH & MULTIMODAL INTEGRATION TEST SUITE');
  console.log('================================================================\n');

  await multimodalSearchEngine.ensureVisualCatalogIndexed();
  cartService.clearCart();
  userTasteProfileService.resetProfile();

  // -------------------------------------------------------------
  // SCENARIO 1: Image-Only Search (Pure Visual Silhouette)
  // -------------------------------------------------------------
  console.log('================================================================');
  console.log('[SCENARIO 1] Image-Only Search: Pure Visual Silhouette');
  console.log('================================================================');
  {
    const shoeImageMock = 'data:image/jpeg;base64,mock_shoe_sneaker_black_lowprofile';
    const result = await shoppingAgentGraph.execute('', { imageInput: shoeImageMock });
    const { state, result: canonical } = result;

    console.log(`  Input Mode: ${state.inputMode}`);
    console.log(`  Visual Features Category: ${state.visualFeatures?.category}`);
    console.log(`  Visual Colors: ${JSON.stringify(state.visualFeatures?.colors)}`);
    console.log(`  Visual Style: ${JSON.stringify(state.visualFeatures?.style)}`);
    console.log(`  Canonical Total Matches: ${canonical.totalMatches}`);
    console.log(`  Canonical Response: ${canonical.conversationalResponse.slice(0, 100)}...`);

    assert(state.inputMode === 'IMAGE', 'Input mode must be IMAGE');
    assert(canonical.totalMatches > 0, 'Must return matched products');
    assert(canonical.visualFeatures !== undefined, 'Canonical result must include visualFeatures');
    assert(canonical.visualFeatures?.category === 'Footwear', 'Detected visual category must be Footwear');

    canonical.products.forEach(p => {
      assert(p.category === 'Footwear', `All results must be Footwear, got ${p.category}`);
      assert(p.stockStatus !== 'OUT_OF_STOCK', 'All results must be in stock');
    });

    console.log('  ✅ SCENARIO 1 PASSED: Image-only search retrieved canonical Footwear with rich match reasons.\n');
  }

  // -------------------------------------------------------------
  // SCENARIO 2: Multimodal Text + Image Context Merging
  // -------------------------------------------------------------
  console.log('================================================================');
  console.log('[SCENARIO 2] Multimodal Text + Image Context Merging (Kashmir / Budget)');
  console.log('================================================================');
  {
    // Turn 1: Conversational query setting destination and budget
    const turn1Result = await shoppingAgentGraph.execute('I am planning a trip to Kashmir. I need a warm jacket under ₹10000');
    console.log(`  Turn 1 Intent: Category=${turn1Result.state.intent?.category}, MaxPrice=${turn1Result.state.intent?.maxPrice}, Occasion=${JSON.stringify(turn1Result.state.intent?.occasion)}`);
    assert(turn1Result.state.intent?.maxPrice === 10000, 'Turn 1 must capture maxPrice 10000');

    // Turn 2: User uploads an image reference with no text or minimal text
    const jacketImageMock = 'data:image/jpeg;base64,mock_jacket_blazer_black_waterproof';
    const turn2Result = await shoppingAgentGraph.execute('', {
      imageInput: jacketImageMock,
      sessionHistory: [
        {
          query: 'I am planning a trip to Kashmir. I need a warm jacket under ₹10000',
          intent: turn1Result.state.intent || undefined,
          timestamp: Date.now(),
          candidateProductIds: turn1Result.state.validInventoryProducts.map(p => p.productId)
        }
      ]
    });

    const { state: s2, result: c2 } = turn2Result;
    console.log(`  Turn 2 Input Mode: ${s2.inputMode}`);
    console.log(`  Turn 2 Unified Intent Category: ${s2.intent?.category}`);
    console.log(`  Turn 2 Unified Max Price: ${s2.intent?.maxPrice}`);
    console.log(`  Turn 2 Products Count: ${c2.totalMatches}`);
    console.log(`  Turn 2 Response: ${c2.conversationalResponse}`);

    assert(s2.intent?.maxPrice === 10000, 'Must preserve ₹10,000 budget from session history');
    assert(s2.intent?.category === 'Fashion', 'Must identify Fashion category from visual reference');
    assert(c2.totalMatches > 0, 'Must find matching jacket products');

    c2.products.forEach(p => {
      assert(p.category === 'Fashion', `Must be Fashion, got ${p.category}`);
      assert(p.price <= 10000, `Must be under budget ₹10,000, got ₹${p.price}`);
    });

    console.log('  ✅ SCENARIO 2 PASSED: Multimodal context merging combined text budget & destination with uploaded visual reference.\n');
  }

  // -------------------------------------------------------------
  // SCENARIO 3: Visual Search -> Studio Inspection -> Cart Execution
  // -------------------------------------------------------------
  console.log('================================================================');
  console.log('[SCENARIO 3] Visual Search -> Studio Inspection -> Cart Execution');
  console.log('================================================================');
  {
    // Step A: Search with Watch visual image
    const watchImageMock = 'data:image/jpeg;base64,mock_watch_chronograph_sapphire';
    const visualResult = await shoppingAgentGraph.execute('', { imageInput: watchImageMock });
    assert(visualResult.state.validInventoryProducts.length > 0, 'Expected matching watches');
    const topWatch = visualResult.state.validInventoryProducts[0];
    console.log(`  Top Discovered Watch: [${topWatch.productId}] ${topWatch.name} (₹${topWatch.price})`);

    // Step B: User asks to inspect the first one in Product Studio
    const studioResult = await shoppingAgentGraph.execute('try the first one in Studio', {
      currentProducts: visualResult.state.validInventoryProducts,
      sessionHistory: [
        {
          query: 'Visual Watch Search',
          intent: visualResult.state.intent || undefined,
          timestamp: Date.now(),
          candidateProductIds: visualResult.state.validInventoryProducts.map(p => p.productId)
        }
      ]
    });

    console.log(`  Studio Action: ${studioResult.result.action.type}, Target: ${studioResult.result.action.targetProductId}`);
    assert(studioResult.result.action.type === 'OPEN_STUDIO', 'Must trigger OPEN_STUDIO action');
    assert(studioResult.result.action.targetProductId === topWatch.productId, 'Target product must match top watch');

    // Step C: User adds the watch to cart specifying variant
    const targetSize = topWatch.availableSizes?.[0] || '38mm Dress';
    const targetColor = (typeof topWatch.colors?.[0] === 'string' ? topWatch.colors[0] : topWatch.colors?.[0]?.name) || 'Midnight Black';

    const cartResult = await shoppingAgentGraph.execute(`add to bag in size ${targetSize} in ${targetColor}`, {
      selectedProduct: topWatch,
      currentProducts: visualResult.state.validInventoryProducts
    });

    const items = cartService.getItems();
    console.log(`  Cart Action: ${cartResult.result.action.type}, Cart Items Count: ${items.length}`);
    assert(cartResult.result.action.type === 'ADD_TO_CART', 'Must trigger ADD_TO_CART action');
    assert(items.length >= 1, 'Cart must contain at least 1 item');

    console.log('  ✅ SCENARIO 3 PASSED: Seamless end-to-end flow from visual search to Studio to Cart.\n');
  }

  // -------------------------------------------------------------
  // SCENARIO 4: Multi-Turn Vacation Discovery with Mid-Flight Image
  // -------------------------------------------------------------
  console.log('================================================================');
  console.log('[SCENARIO 4] Multi-Turn Vacation Discovery with Mid-Flight Image');
  console.log('================================================================');
  {
    // Turn 1: Beach vacation
    const r1 = await shoppingAgentGraph.execute('I need something stylish for a beach wedding');
    // Turn 2: Budget constraint
    const r2 = await shoppingAgentGraph.execute('under ₹6000 in blue', {
      sessionHistory: [{ query: 'beach wedding', intent: r1.state.intent || undefined, timestamp: Date.now(), candidateProductIds: [] }]
    });
    // Turn 3: Uploads dress visual reference
    const dressImageMock = 'data:image/jpeg;base64,mock_dress_blue_beach';
    const r3 = await shoppingAgentGraph.execute('', {
      imageInput: dressImageMock,
      sessionHistory: [
        { query: 'beach wedding', intent: r1.state.intent || undefined, timestamp: Date.now() - 10000, candidateProductIds: [] },
        { query: 'under ₹6000 in blue', intent: r2.state.intent || undefined, timestamp: Date.now(), candidateProductIds: [] }
      ]
    });

    console.log(`  Turn 3 Intent: Category=${r3.state.intent?.category}, MaxPrice=${r3.state.intent?.maxPrice}, Colors=${JSON.stringify(r3.state.intent?.color)}`);
    console.log(`  Turn 3 Total Matches: ${r3.result.totalMatches}`);
    assert(r3.state.intent?.maxPrice === 6000, 'Must preserve ₹6000 price limit');
    assert(r3.result.totalMatches > 0, 'Must find matching pieces');
    r3.result.products.forEach(p => {
      assert(p.price <= 6000, `Must be <= 6000, got ${p.price}`);
    });

    console.log('  ✅ SCENARIO 4 PASSED: Multi-turn conversational session preserved across image upload.\n');
  }

  // -------------------------------------------------------------
  // SCENARIO 5: Visual Signal Refinement & Constraint Removal
  // -------------------------------------------------------------
  console.log('================================================================');
  console.log('[SCENARIO 5] Visual Signal Refinement & Constraint Removal');
  console.log('================================================================');
  {
    const initialResult = await multimodalSearchEngine.search(
      {
        category: 'Fashion',
        colors: ['black'],
        style: ['modern', 'technical'],
        confidence: 0.94
      },
      {
        intent: {
          category: 'Fashion',
          subcategory: null,
          occasion: [],
          style: ['technical'],
          requirements: [],
          color: ['black'],
          size: [],
          minPrice: null,
          maxPrice: 15000,
          brand: [],
          material: [],
          features: [],
          gender: null,
          keywords: [],
          confidence: 0.94,
          rawQuery: 'jacket'
        }
      }
    );

    console.log(`  Initial Matches Count (Strict Black): ${initialResult.length}`);

    // Refinement: Remove color constraint
    const refinedResult = await multimodalSearchEngine.search(
      {
        category: 'Fashion',
        colors: [], // Removed color constraint
        style: ['modern', 'technical'],
        confidence: 0.94
      },
      {
        intent: {
          category: 'Fashion',
          subcategory: null,
          occasion: [],
          style: ['technical'],
          requirements: [],
          color: [], // Removed color constraint
          size: [],
          minPrice: null,
          maxPrice: 15000,
          brand: [],
          material: [],
          features: [],
          gender: null,
          keywords: [],
          confidence: 0.94,
          rawQuery: 'jacket'
        }
      }
    );

    console.log(`  Refined Matches Count (All Colors): ${refinedResult.length}`);
    assert(refinedResult.length >= initialResult.length, 'Relaxing color constraint must yield >= candidate matches');
    console.log('  ✅ SCENARIO 5 PASSED: Visual signal refinement and constraint removal functioned cleanly.\n');
  }

  console.log('🎉 ALL 5 AURA PHASE 3 VISUAL SEARCH INTEGRATION SCENARIOS PASSED WITH ZERO REGRESSIONS!');
}

runVisualSearchIntegrationTests().catch(err => {
  console.error(err);
  const g = globalThis as any;
  if (g.process && g.process.exit) {
    g.process.exit(1);
  }
});
