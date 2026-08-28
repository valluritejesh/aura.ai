import React from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { AIProvider } from './context/AIContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/discovery/HeroSection';
import { TrendingCategories } from './components/discovery/TrendingCategories';
import { TrendingShelf } from './components/discovery/TrendingShelf';
import { FeaturedCollection } from './components/discovery/FeaturedCollection';
import { PersonalizedSection } from './components/discovery/PersonalizedSection';
import { RecentlyViewed } from './components/discovery/RecentlyViewed';
import { SearchResultsView } from './components/search/SearchResultsView';
import { ProductDetailView } from './components/product/ProductDetailView';
import { ProductQuickView } from './components/product/ProductQuickView';
import { AIAssistantDrawer } from './components/ai/AIAssistantDrawer';
import { CartDrawer } from './components/cart/CartDrawer';
import { WishlistDrawer } from './components/wishlist/WishlistDrawer';
import { ToastContainer } from './components/ui/ToastContainer';
import { FloatingAIAssistant } from './components/layout/FloatingAIAssistant';

const MainContent: React.FC = () => {
  const { activeTab } = useShop();

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0F17] text-slate-100 selection:bg-indigo-500 selection:text-white">
      {/* Global Navigation */}
      <Navbar />

      {/* Main Viewport Routing */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            <HeroSection />
            <TrendingCategories />
            <TrendingShelf />
            <FeaturedCollection />
            <PersonalizedSection />
            <RecentlyViewed />
          </>
        )}

        {activeTab === 'search' && <SearchResultsView />}

        {activeTab === 'product_detail' && <ProductDetailView />}
      </main>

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
