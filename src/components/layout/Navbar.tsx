import React, { useState, useEffect } from 'react';
import { Sparkles, ShoppingBag, Heart, Search, Menu, X, User, Camera, Activity } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { useAI } from '../../context/AIContext';
import { StyleProfileModal } from '../profile/StyleProfileModal';
import { VisualSearchPanel } from '../visual-search/VisualSearchPanel';
import { CatalogDiagnosticsModal } from '../discovery/CatalogDiagnosticsModal';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    cartCount,
    setIsCartOpen,
    wishlist,
    setIsWishlistOpen,
    applyNaturalLanguageSearch
  } = useShop();

  const { setIsAssistantOpen } = useAI();
  const [navSearchInput, setNavSearchInput] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isVisualSearchOpen, setIsVisualSearchOpen] = useState(false);
  const [isDiagnosticsOpen, setIsDiagnosticsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (navSearchInput.trim()) {
      applyNaturalLanguageSearch(navSearchInput.trim());
      setNavSearchInput('');
      setIsSearchExpanded(false);
      setIsMobileMenuOpen(false);
    }
  };

  const scrollToSection = (sectionId: string) => {
    if (activeTab !== 'home') {
      setActiveTab('home');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-500 ${
          isScrolled
            ? 'bg-[#0B0F17]/90 backdrop-blur-2xl border-b border-white/[0.08] shadow-2xl py-3'
            : 'bg-[#0B0F17]/60 backdrop-blur-md border-b border-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6">
            {/* Brand Logo: SHOPMIND */}
            <div className="flex items-center gap-8">
              <button
                onClick={() => {
                  setActiveTab('home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group flex items-center gap-2.5 text-left focus:outline-none"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-400 via-indigo-500 to-purple-500 p-0.5 shadow-glow-indigo transition-transform duration-300 group-hover:scale-105">
                  <div className="w-full h-full bg-[#0B0F17] rounded-[10px] flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-cyan-300 transition-transform duration-500 group-hover:rotate-12" />
                  </div>
                </div>
                <div>
                  <span className="text-xl sm:text-2xl font-black tracking-tight font-display text-white group-hover:text-cyan-300 transition-colors">
                    AURA
                  </span>
                  <span className="block text-[8px] uppercase tracking-[0.25em] text-slate-400 font-semibold -mt-1">
                    Discovery Agent
                  </span>
                </div>
              </button>

              {/* Primary Navigation Links */}
              <nav className="hidden md:flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <button
                  onClick={() => {
                    setActiveTab('home');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`px-3.5 py-2 rounded-xl transition-all ${
                    activeTab === 'home'
                      ? 'text-white bg-white/[0.08] shadow-sm'
                      : 'hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  Discover
                </button>
                <button
                  onClick={() => scrollToSection('categories')}
                  className="px-3.5 py-2 rounded-xl hover:text-white hover:bg-white/[0.04] transition-all"
                >
                  Categories
                </button>
                <button
                  onClick={() => scrollToSection('trending-shelf')}
                  className="px-3.5 py-2 rounded-xl hover:text-white hover:bg-white/[0.04] transition-all"
                >
                  Trending
                </button>
                <button
                  onClick={() => scrollToSection('picked-for-you')}
                  className="px-3.5 py-2 rounded-xl hover:text-white hover:bg-white/[0.04] transition-all flex items-center gap-1.5"
                >
                  <Sparkles className="w-3 h-3 text-indigo-400" />
                  <span>For You</span>
                </button>
                <button
                  onClick={() => setIsDiagnosticsOpen(true)}
                  className="px-3 py-1.5 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 text-cyan-300 border border-indigo-500/30 transition-all flex items-center gap-1.5 text-[11px] font-mono font-medium ml-2"
                  title="View 1,000+ Product Catalog Telemetry & Benchmark Query Tester"
                >
                  <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                  <span>Diagnostics</span>
                  <span className="px-1.5 py-0.2 rounded-full bg-cyan-500/20 text-[9px] font-bold text-cyan-300">1,168</span>
                </button>
              </nav>
            </div>

            {/* Right Action Icons: Search, Visual Camera, Wishlist, Cart, Profile */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Expandable Search Input */}
              <div className="relative">
                {isSearchExpanded ? (
                  <form onSubmit={handleNavSearchSubmit} className="relative flex items-center">
                    <input
                      type="text"
                      autoFocus
                      value={navSearchInput}
                      onChange={e => setNavSearchInput(e.target.value)}
                      placeholder="Describe what you need..."
                      className="w-48 sm:w-64 pl-9 pr-8 py-2 text-xs rounded-xl glass-input text-white focus:outline-none"
                    />
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" />
                    <button
                      type="button"
                      onClick={() => setIsSearchExpanded(false)}
                      className="absolute right-2.5 text-slate-400 hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </form>
                ) : (
                  <button
                    onClick={() => setIsSearchExpanded(true)}
                    className="p-2.5 rounded-xl text-slate-300 hover:text-white bg-slate-900/60 hover:bg-slate-800 border border-slate-800 transition-all flex items-center gap-2"
                    title="Search Catalog"
                  >
                    <Search className="w-4 h-4" />
                    <span className="text-xs text-slate-400 font-medium hidden xl:inline">Search with AI</span>
                  </button>
                )}
              </div>

              {/* Visual Search (Camera) Button */}
              <button
                onClick={() => setIsVisualSearchOpen(true)}
                className="p-2.5 rounded-xl text-cyan-400 hover:text-white bg-slate-900/60 hover:bg-cyan-950/50 border border-slate-800 hover:border-cyan-500/40 transition-all shadow-glow-cyan/20"
                title="Search with Image (Visual AI)"
              >
                <Camera className="w-4 h-4" />
              </button>

              {/* Wishlist Button */}
              <button
                onClick={() => setIsWishlistOpen(true)}
                className="relative p-2.5 rounded-xl text-slate-300 hover:text-white bg-slate-900/60 hover:bg-slate-800 border border-slate-800 transition-all"
                title="Saved Wishlist"
              >
                <Heart className="w-4 h-4" />
                {wishlist.length > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center shadow-lg"
                  >
                    {wishlist.length}
                  </motion.span>
                )}
              </button>

              {/* Cart Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 rounded-xl text-slate-300 hover:text-white bg-slate-900/60 hover:bg-slate-800 border border-slate-800 transition-all"
                title="Shopping Bag"
              >
                <ShoppingBag className="w-4 h-4" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-indigo-500 text-white text-[9px] font-bold flex items-center justify-center shadow-glow-indigo"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>

              {/* User Taste Profile Button */}
              <button
                onClick={() => setIsProfileOpen(true)}
                className="p-2.5 rounded-xl text-slate-300 hover:text-white bg-slate-900/60 hover:bg-slate-800 border border-slate-800 transition-all"
                title="Your Style Profile"
              >
                <User className="w-4 h-4" />
              </button>

              {/* Ask AI Assistant Floating Button */}
              <button
                onClick={() => setIsAssistantOpen(true)}
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white text-xs font-bold shadow-glow-indigo transition-all transform hover:scale-[1.02]"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Concierge</span>
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2.5 rounded-xl text-slate-300 hover:text-white bg-slate-900/60 border border-slate-800"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-slate-800/80 bg-slate-950/95 backdrop-blur-2xl px-4 pt-3 pb-6 space-y-3"
            >
              <form onSubmit={handleNavSearchSubmit} className="relative">
                <input
                  type="text"
                  value={navSearchInput}
                  onChange={e => setNavSearchInput(e.target.value)}
                  placeholder="Ask AI what you are looking for..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl glass-input text-xs text-white"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
              </form>

              <div className="flex flex-col gap-1 text-xs font-semibold text-slate-300">
                <button
                  onClick={() => {
                    setActiveTab('home');
                    setIsMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-left py-2 px-3 rounded-lg hover:bg-slate-900"
                >
                  Discover
                </button>
                <button
                  onClick={() => scrollToSection('categories')}
                  className="text-left py-2 px-3 rounded-lg hover:bg-slate-900"
                >
                  Categories
                </button>
                <button
                  onClick={() => scrollToSection('trending-shelf')}
                  className="text-left py-2 px-3 rounded-lg hover:bg-slate-900"
                >
                  Trending
                </button>
                <button
                  onClick={() => scrollToSection('picked-for-you')}
                  className="text-left py-2 px-3 rounded-lg hover:bg-slate-900 text-indigo-300 flex items-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Picked For You</span>
                </button>
                <button
                  onClick={() => {
                    setIsVisualSearchOpen(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-left py-2 px-3 rounded-lg hover:bg-slate-900 text-cyan-300 flex items-center gap-2"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Visual AI Search</span>
                </button>
                <button
                  onClick={() => {
                    setIsAssistantOpen(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-left py-2 px-3 rounded-lg bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-2 mt-2"
                >
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Launch AI Concierge</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Style Profile Modal */}
      <StyleProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />

      {/* Visual Search Modal */}
      <VisualSearchPanel isOpen={isVisualSearchOpen} onClose={() => setIsVisualSearchOpen(false)} />

      {/* Catalog Telemetry & Diagnostics Modal */}
      <CatalogDiagnosticsModal isOpen={isDiagnosticsOpen} onClose={() => setIsDiagnosticsOpen(false)} />
    </>
  );
};

