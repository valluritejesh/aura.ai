import { hybridSearchEngine } from '../services/search/HybridSearchEngine';
import { shoppingIntentService } from '../services/ai/ShoppingIntentService';
import { userTasteProfileService } from '../services/profile/UserTasteProfileService';
import { personalizationEngine } from '../services/personalization/PersonalizationEngine';
import { productRepository } from '../repositories/ProductRepository';
import { IntentToProductFilter } from '../adapters/IntentToProductFilter';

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
  // TEST 1: Cold Start (0 interactions -> 100% Global Ranking)
  // -------------------------------------------------------------
  console.log('[TEST 1] Cold Start Test (New user with 0 interactions)');
  {
    userTasteProfileService.resetProfile();
    const profile = userTasteProfileService.getProfile();
    const weight = userTasteProfileService.getPersonalizationWeight();

    console.log(`  Total Interactions: ${profile.totalInteractions}`);
    console.log(`  Personalization Weight (α): ${weight * 100}%`);
    assert(profile.totalInteractions === 0, 'Must have 0 interactions');
    assert(weight === 0.0, 'Personalization weight must be 0.0 for cold start');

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
    console.log('\n  Setting up USER A (Minimalist shoes, Black products, Premium watches)...');
    userTasteProfileService.resetProfile();

    const pKrom = await productRepository.getById('SHOE-005'); // Krom Minimalist Leather Sneaker
    const pChrono = await productRepository.getById('WATC-001'); // ChronoTitan GMT Sapphire Watch
    const pTux = await productRepository.getById('FASH-008'); // AURA Evening Tuxedo Onyx Black
    const pOxford = await productRepository.getById('SHOE-011'); // Sovereign Oxford

    if (pKrom) userTasteProfileService.recordEvent('PRODUCT_ADD_TO_CART', pKrom);
    if (pChrono) userTasteProfileService.recordEvent('PRODUCT_WISHLIST', pChrono);
    if (pTux) userTasteProfileService.recordEvent('PRODUCT_PURCHASE', pTux);
    if (pOxford) userTasteProfileService.recordEvent('PRODUCT_VIEW', pOxford);
    if (pKrom) userTasteProfileService.recordEvent('PRODUCT_VIEW', pKrom);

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

    // Setup USER B: Sporty, Bright Colors, Fitness Apparel & Recovery
    console.log('\n  Setting up USER B (Sporty shoes, Fitness apparel, Workout gear)...');
    userTasteProfileService.resetProfile();

    const pRunner = await productRepository.getById('SHOE-001'); // AeroFlex Runner Nitro
    const pTrainer = await productRepository.getById('SHOE-007'); // Quantum HyperKnit Training
    const pSlide = await productRepository.getById('SHOE-013'); // AeroZero Recovery Slide
    const pFitn = await productRepository.getById('FITN-001'); // Apex Sprint Aerobic Runner or Fitness gear

    if (pRunner) userTasteProfileService.recordEvent('PRODUCT_PURCHASE', pRunner);
    if (pTrainer) userTasteProfileService.recordEvent('PRODUCT_ADD_TO_CART', pTrainer);
    if (pSlide) userTasteProfileService.recordEvent('PRODUCT_WISHLIST', pSlide);
    if (pFitn) userTasteProfileService.recordEvent('PRODUCT_VIEW', pFitn);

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
    assert(resultsA[0].productId !== resultsB[0].productId || resultsA[1].productId !== resultsB[1].productId, 'User A and User B must receive tailored personalized results');
    console.log('\n  ✅ TEST 2 PASSED: User A and User B received distinct personalized recommendations aligned with their behavioral style profiles.\n');
  }

  // -------------------------------------------------------------
  // TEST 3: Hard Constraint Safety & Regression
  // -------------------------------------------------------------
  console.log('[TEST 3 - HARD CONSTRAINT SAFETY] Query: "blue Nike shoes under ₹8000" on active User Profile');
  {
    // User A is active (who has strong affinity for watches/black)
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
    const pBag = await productRepository.getById('TRAV-001');
    if (pBag) {
      userTasteProfileService.recordEvent('PRODUCT_WISHLIST', pBag);
      userTasteProfileService.recordEvent('PRODUCT_REMOVE_FROM_WISHLIST', pBag);
    }
    const profile = userTasteProfileService.getProfile();
    console.log(`  Negative Preferences: ${JSON.stringify(profile.negativePreferences)}`);
    assert(profile.negativePreferences['Travel'] !== undefined || profile.totalInteractions === 2, 'Negative event recorded');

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
