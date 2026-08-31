import React, { useState } from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { AIProvider } from './context/AIContext';
import { AuraNavbar, AuraNavMode } from './components/layout/AuraNavbar';
import { SpatialBackground } from './components/aura-core/SpatialBackground';
import { AuraCommandCenterHero } from './components/discovery/AuraCommandCenterHero';
import { DiscoveryField } from './components/discovery/DiscoveryField';
import { ExploreWorlds } from './components/explore/ExploreWorlds';
import { ProductStudio } from './components/studio/ProductStudio';
import { FlyingCartAnimation, FlyingParticle } from './components/layout/FlyingCartAnimation';
import { TrendingShelf } from './components/discovery/TrendingShelf';
import { FeaturedCollection } from './components/discovery/FeaturedCollection';
import { ProductQuickView } from './components/product/ProductQuickView';
import { AIAssistantDrawer } from './components/ai/AIAssistantDrawer';
import { CartDrawer } from './components/cart/CartDrawer';
import { WishlistDrawer } from './components/wishlist/WishlistDrawer';
import { ToastContainer } from './components/ui/ToastContainer';
import { FloatingAIAssistant } from './components/layout/FloatingAIAssistant';
import { Footer } from './components/layout/Footer';
import { Product } from './types';

const MainContent: React.FC = () => {
  const {
    products,
    filters,
    applyNaturalLanguageSearch,
    isUnderstandingIntent,
    selectedProduct,
    setSelectedProduct,
    activeTab,
    setActiveTab
  } = useShop();

  const [navMode, setNavMode] = useState<AuraNavMode>('discover');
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
    setNavMode('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (q: string, options?: { imageInput?: string }) => {
    applyNaturalLanguageSearch(q, options);
    setNavMode('discover');
  };

  // Fallback product for studio if none selected
  const studioTargetProduct = selectedProduct || products[0] || null;

  return (
    <div className="min-h-screen flex flex-col bg-[#05080E] text-slate-100 selection:bg-aura-cyan selection:text-void-950 relative overflow-x-hidden">
      {/* 3D Spatial Grid & Energy Starfield Base */}
      <SpatialBackground />

      {/* Global Futuristic Navbar */}
      <AuraNavbar
        currentMode={navMode}
        onModeChange={(mode) => {
          setNavMode(mode);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Main Viewport Content */}
      <main className="flex-1 relative z-10">
        {navMode === 'discover' && (
          <>
            <AuraCommandCenterHero
              onSearchSubmit={handleSearchSubmit}
              isProcessing={isUnderstandingIntent}
              onOpenStudio={handleOpenStudio}
              onAddToCartAnimation={handleAddToCartAnimation}
            />

            <DiscoveryField
              products={products}
              query={filters.searchQuery || ''}
              isProcessing={isUnderstandingIntent}
              onOpenStudio={handleOpenStudio}
              onAddToCartAnimation={handleAddToCartAnimation}
            />

            <ExploreWorlds onEnterWorld={handleSearchSubmit} />
          </>
        )}

        {navMode === 'explore' && (
          <div className="pt-6 space-y-12">
            <ExploreWorlds onEnterWorld={handleSearchSubmit} />

            <DiscoveryField
              products={products}
              query={filters.searchQuery || 'Curated Explore Universe'}
              isProcessing={isUnderstandingIntent}
              onOpenStudio={handleOpenStudio}
              onAddToCartAnimation={handleAddToCartAnimation}
            />
          </div>
        )}

        {navMode === 'studio' && studioTargetProduct && (
          <ProductStudio
            product={studioTargetProduct}
            onBack={() => setNavMode('discover')}
            onSelectProduct={handleOpenStudio}
            onAddToCartAnimation={handleAddToCartAnimation}
          />
        )}

        {navMode === 'collections' && (
          <div className="pt-8 space-y-12">
            <FeaturedCollection />
            <TrendingShelf />
            <DiscoveryField
              products={products}
              query="Capsule Collections"
              onOpenStudio={handleOpenStudio}
              onAddToCartAnimation={handleAddToCartAnimation}
            />
          </div>
        )}
      </main>

      {/* Flying Particle Animation for Add-to-Cart */}
      <FlyingCartAnimation
        particle={flyingParticle}
        onComplete={() => setFlyingParticle(null)}
      />

      {/* Global Overlays, Drawers & Modals */}
      <ProductQuickView />
      <AIAssistantDrawer />
      <CartDrawer />
      <WishlistDrawer />
      <ToastContainer />
      <FloatingAIAssistant />

      {/* Footer */}
      <Footer />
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

