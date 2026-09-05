import React, { useState } from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { AIProvider } from './context/AIContext';
import { AuraSidebar, AuraSidebarTab } from './components/layout/AuraSidebar';
import { AuraSearchBar } from './components/discovery/AuraSearchBar';
import { GreetingSection } from './components/discovery/GreetingSection';
import { ContinueConversations } from './components/discovery/ContinueConversations';
import { RecommendedProductsGrid } from './components/discovery/RecommendedProductsGrid';
import { ShopByCategory } from './components/discovery/ShopByCategory';
import { AuraInsightPanel } from './components/discovery/AuraInsightPanel';
import { ProductStudio } from './components/studio/ProductStudio';
import { FlyingCartAnimation, FlyingParticle } from './components/layout/FlyingCartAnimation';
import { ProductQuickView } from './components/product/ProductQuickView';
import { AIAssistantDrawer } from './components/ai/AIAssistantDrawer';
import { CartDrawer } from './components/cart/CartDrawer';
import { WishlistDrawer } from './components/wishlist/WishlistDrawer';
import { ToastContainer } from './components/ui/ToastContainer';
import { Product } from './types';
import { Sparkles, Menu, ShoppingBag, Heart, X } from 'lucide-react';

const MainContent: React.FC = () => {
  const {
    products,
    filters,
    applyNaturalLanguageSearch,
    isUnderstandingIntent,
    selectedProduct,
    setSelectedProduct,
    cartCount,
    wishlist,
    setIsCartOpen,
    setIsWishlistOpen
  } = useShop();

  const [activeTab, setActiveTab] = useState<AuraSidebarTab>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [flyingParticle, setFlyingParticle] = useState<FlyingParticle | null>(null);

  const handleAddToCartAnimation = (e: React.MouseEvent, product: Product) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setFlyingParticle({
      id: `${product.productId}-${Date.now()}`,
      startX: rect.left + rect.width / 2,
      startY: rect.top + rect.height / 2,
      image: product.thumbnail || product.images?.[0] || ''
    });
  };

  const handleOpenStudio = (product: Product) => {
    setSelectedProduct(product);
    setActiveTab('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (q: string, options?: { imageInput?: string }) => {
    setSearchQuery(q);
    applyNaturalLanguageSearch(q, options);
    if (activeTab === 'studio') {
      setActiveTab('home');
    }
  };

  const studioTargetProduct = selectedProduct || products[0] || null;

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-slate-900 flex flex-col lg:flex-row antialiased selection:bg-purple-100 selection:text-purple-900">
      
      {/* Mobile Top Header */}
      <header className="lg:hidden sticky top-0 z-40 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsMobileSidebarOpen(true)}
            className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-bold text-base text-slate-900 tracking-tight">AURA</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsWishlistOpen(true)}
            className="p-2 rounded-full text-slate-600 hover:bg-slate-100 relative"
          >
            <Heart className="w-4 h-4" />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-rose-500 text-white text-[8px] font-bold flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setIsCartOpen(true)}
            className="p-2 rounded-full text-slate-600 hover:bg-slate-100 relative"
          >
            <ShoppingBag className="w-4 h-4 text-purple-600" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-purple-600 text-white text-[8px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Left Sidebar (Desktop) */}
      <AuraSidebar
        activeTab={activeTab}
        onTabChange={tab => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className="hidden lg:flex"
      />

      {/* Mobile Drawer Sidebar */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
          <div className="relative w-72 bg-white h-full z-10 shadow-2xl flex flex-col">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <span className="font-bold text-slate-900 text-sm">Navigation</span>
              <button onClick={() => setIsMobileSidebarOpen(false)} className="p-1 rounded-lg text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <AuraSidebar
              activeTab={activeTab}
              onTabChange={tab => {
                setActiveTab(tab);
                setIsMobileSidebarOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex-1 border-none"
            />
          </div>
        </div>
      )}

      {/* Main Content Area (Center) */}
      <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-6 max-w-5xl mx-auto w-full space-y-8">
        
        {/* Top Search Bar with Mascot */}
        <AuraSearchBar
          query={searchQuery}
          onQueryChange={setSearchQuery}
          onSubmit={handleSearchSubmit}
          isProcessing={isUnderstandingIntent}
        />

        {activeTab !== 'studio' ? (
          <>
            {/* Greeting & Quick Suggestion Chips */}
            <GreetingSection
              onSelectSuggestion={handleSearchSubmit}
              userName="Tejesh"
            />

            {/* Continue Conversations */}
            <ContinueConversations
              onSelectQuery={handleSearchSubmit}
            />

            {/* Recommended Products Grid (Real Catalog Items) */}
            <RecommendedProductsGrid
              products={products}
              onOpenStudio={handleOpenStudio}
              onAddToCartAnimation={handleAddToCartAnimation}
            />

            {/* Shop by Category Tiles */}
            <ShopByCategory
              onSelectCategory={catName => handleSearchSubmit(catName)}
            />
          </>
        ) : (
          /* Product Studio View */
          studioTargetProduct && (
            <ProductStudio
              product={studioTargetProduct}
              onBack={() => setActiveTab('home')}
              onSelectProduct={handleOpenStudio}
              onAddToCartAnimation={handleAddToCartAnimation}
            />
          )
        )}

      </main>

      {/* Right AI Insight Panel (Desktop) */}
      {activeTab !== 'studio' && (
        <AuraInsightPanel
          className="hidden xl:flex"
        />
      )}

      {/* Flying Particle Animation for Add-to-Cart */}
      <FlyingCartAnimation
        particle={flyingParticle}
        onComplete={() => setFlyingParticle(null)}
      />

      {/* Modals, Quickviews & Drawers */}
      <ProductQuickView />
      <AIAssistantDrawer />
      <CartDrawer />
      <WishlistDrawer />
      <ToastContainer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ShopProvider>
      <AIProvider>
        <MainContent />
      </AIProvider>
    </ShopProvider>
  );
};

export default App;
