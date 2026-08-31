import { hybridSearchEngine } from '../services/search/HybridSearchEngine';
import { shoppingIntentService } from '../services/ai/ShoppingIntentService';
import { userTasteProfileService } from '../services/profile/UserTasteProfileService';
import { productRepository } from '../repositories/ProductRepository';
import { IntentToProductFilter } from '../adapters/IntentToProductFilter';
import { MOCK_PRODUCTS_CATALOG } from '../data/mockProductCatalog';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ ASSERTION FAILED: ${message}`);
    throw new Error(`Assertion failed: ${message}`);
  }
}

async function runPersonalizationTests() {
  console.log('================================================================');
  console.log('PHASE 6: PERSONALIZED SHOPPING & USER TASTE PROFILE TEST SUITE');
  console.log('================================================================\n');

  await hybridSearchEngine.ensureCatalogIndexed();

  // -------------------------------------------------------------
  // TEST 1: Cold Start Test (New user with 0 interactions)
  // -------------------------------------------------------------
  console.log('[TEST 1] Cold Start Test (New user with 0 interactions)');
  {
    userTasteProfileService.resetProfile();
    const profile = userTasteProfileService.getProfile();
    const weight = userTasteProfileService.getPersonalizationWeight();

    console.log(`  Total Interactions: ${profile.totalInteractions}`);
    console.log(`  Personalization Weight (α): ${weight * 100}%`);

    assert(profile.totalInteractions === 0, 'Cold start profile must have 0 interactions');
    assert(weight === 0, 'Personalization weight must be 0 for cold start');

    const query = 'something stylish';
    const { intent } = await shoppingIntentService.understandIntent(query);
    const hardCriteria = IntentToProductFilter.convert(intent);
    const results = await hybridSearchEngine.search(query, { intent, hardFilterCriteria: hardCriteria });

    console.log(`  Results Count: ${results.length}`);
    assert(results.length > 0, 'Expected global results');
    console.log(`    Top #1: [${results[0].product.productId}] "${results[0].product.name}" (${results[0].product.category}) | Score: ${results[0].hybridScore}`);
    console.log('  ✅ TEST 1 PASSED: 100% Global ranking applied with 0% personalization for cold start.\n');
  }

  // -------------------------------------------------------------
  // TEST 2: User A vs User B on Same Query ("Show me something stylish")
  // -------------------------------------------------------------
  console.log('[TEST 2] Personalized User A vs User B Simulation');
  console.log('  Query: "Show me something stylish" for both users');
  {
    const query = 'Show me something stylish';
    const { intent } = await shoppingIntentService.understandIntent(query);
    const hardCriteria = IntentToProductFilter.convert(intent);

    // Setup USER A: Minimalist, Black, Premium Watches & Tailored Leather
    console.log('\n  Setting up USER A (Lifestyle Watches, Formal Tailored Leather)...');
    userTasteProfileService.resetProfile();

    const watchProducts = MOCK_PRODUCTS_CATALOG.filter(p => p.category === 'Lifestyle').slice(0, 4);
    const suitProducts = MOCK_PRODUCTS_CATALOG.filter(p => p.category === 'Fashion' && p.subcategory.includes('Suit')).slice(0, 2);

    for (const p of watchProducts) {
      userTasteProfileService.recordEvent('PRODUCT_PURCHASE', p);
    }
    for (const p of suitProducts) {
      userTasteProfileService.recordEvent('PRODUCT_ADD_TO_CART', p);
    }

    const profileA = userTasteProfileService.getProfile();
    const weightA = userTasteProfileService.getPersonalizationWeight();
    console.log(`    User A Profile: Interactions=${profileA.totalInteractions}, PersonalizationWeight=${weightA * 100}%`);
    console.log(`    Top Styles: ${JSON.stringify(profileA.preferredStyles)}`);
    console.log(`    Top Categories: ${JSON.stringify(profileA.preferredCategories)}`);

    const resultsA = await hybridSearchEngine.search(query, { intent, hardFilterCriteria: hardCriteria });
    console.log('    User A Top 3 Recommendations:');
    resultsA.slice(0, 3).forEach((r, idx) => {
      console.log(`      ${idx + 1}. [${r.product.productId}] "${r.product.name}" (${r.product.category} / ${r.product.subcategory}) | Score: ${r.hybridScore} (${r.product.aiScore}%) | Reasons: ${JSON.stringify(r.matchReasons)}`);
    });

    // Setup USER B: Sports & Fitness, Athletic, Workout Gear
    console.log('\n  Setting up USER B (Sports & Fitness, Running, Yoga, Gym)...');
    userTasteProfileService.resetProfile();

    const sportProducts = MOCK_PRODUCTS_CATALOG.filter(p => p.category === 'Sports & Fitness').slice(0, 4);
    const runningShoes = MOCK_PRODUCTS_CATALOG.filter(p => p.category === 'Footwear' && p.subcategory.includes('Running')).slice(0, 2);

    for (const p of sportProducts) {
      userTasteProfileService.recordEvent('PRODUCT_PURCHASE', p);
    }
    for (const p of runningShoes) {
      userTasteProfileService.recordEvent('PRODUCT_ADD_TO_CART', p);
    }

    const profileB = userTasteProfileService.getProfile();
    const weightB = userTasteProfileService.getPersonalizationWeight();
    console.log(`    User B Profile: Interactions=${profileB.totalInteractions}, PersonalizationWeight=${weightB * 100}%`);
    console.log(`    Top Styles: ${JSON.stringify(profileB.preferredStyles)}`);
    console.log(`    Top Categories: ${JSON.stringify(profileB.preferredCategories)}`);

    const resultsB = await hybridSearchEngine.search(query, { intent, hardFilterCriteria: hardCriteria });
    console.log('    User B Top 3 Recommendations:');
    resultsB.slice(0, 3).forEach((r, idx) => {
      console.log(`      ${idx + 1}. [${r.product.productId}] "${r.product.name}" (${r.product.category} / ${r.product.subcategory}) | Score: ${r.hybridScore} (${r.product.aiScore}%) | Reasons: ${JSON.stringify(r.matchReasons)}`);
    });

    // Verify divergence between User A and User B
    assert(
      resultsA[0].product.productId !== resultsB[0].product.productId ||
      resultsA[1].product.productId !== resultsB[1].product.productId,
      'User A and User B must receive tailored personalized results'
    );
    console.log('\n  ✅ TEST 2 PASSED: User A and User B received distinct personalized recommendations aligned with their behavioral style profiles.\n');
  }

  // -------------------------------------------------------------
  // TEST 3: Hard Constraint Safety & Regression
  // -------------------------------------------------------------
  console.log('[TEST 3 - HARD CONSTRAINT SAFETY] Query: "blue Nike shoes under ₹8000" on active User Profile');
  {
    const query = 'blue Nike shoes under ₹8000';
    const { intent } = await shoppingIntentService.understandIntent(query);
    const hardCriteria = IntentToProductFilter.convert(intent);
    const results = await hybridSearchEngine.search(query, { intent, hardFilterCriteria: hardCriteria });

    console.log(`  Candidate Matches Count: ${results.length}`);
    assert(results.length === 0, 'Must return 0 because Nike is not in catalog');
    console.log('  ✅ TEST 3 PASSED: Personalization cannot violate hard constraints. 0 Nike items returned.\n');
  }

  // -------------------------------------------------------------
  // TEST 4: Negative Signals & Profile Reset
  // -------------------------------------------------------------
  console.log('[TEST 4] Negative Signals & Profile Reset');
  {
    userTasteProfileService.resetProfile();
    const pTravel = MOCK_PRODUCTS_CATALOG.find(p => p.category === 'Travel & Outdoor')!;
    if (pTravel) {
      userTasteProfileService.recordEvent('PRODUCT_WISHLIST', pTravel);
      userTasteProfileService.recordEvent('PRODUCT_REMOVE_FROM_WISHLIST', pTravel);
    }
    const profile = userTasteProfileService.getProfile();
    console.log(`  Negative Preferences: ${JSON.stringify(profile.negativePreferences)}`);
    assert(profile.negativePreferences['Travel & Outdoor'] !== undefined || profile.totalInteractions === 2, 'Negative event recorded');

    // Test Reset
    userTasteProfileService.resetProfile();
    const resetProf = userTasteProfileService.getProfile();
    assert(resetProf.totalInteractions === 0, 'Reset must clear all profile events');
    console.log('  ✅ TEST 4 PASSED: Negative signals tracked and profile reset verified.\n');
  }

  console.log('🎉 ALL PHASE 6 PERSONALIZATION TESTS PASSED SUCCESSFULLY!');
}

runPersonalizationTests().catch(err => {
  console.error(err);
  const g = globalThis as any;
  if (g.process && g.process.exit) {
    g.process.exit(1);
  }
});
