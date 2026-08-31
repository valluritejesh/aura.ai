import React, { useState } from 'react';
import { Sparkles, ArrowRight, Mic } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { SUGGESTED_HERO_PROMPTS } from '../../data/samplePrompts';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductImage } from '../ui/ProductImage';

export const HeroSection: React.FC = () => {
  const {
    applyNaturalLanguageSearch,
    products,
    openQuickView,
    formatPrice,
    addToast,
    isUnderstandingIntent,
    intentLoadingStep
  } = useShop();

  const [inputQuery, setInputQuery] = useState('');
  const [isListening, setIsListening] = useState(false);

  const heroCollageItems = products.slice(0, 3);

  const handlePromptClick = (promptText: string) => {
    setInputQuery(promptText);
  };

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const query =
      inputQuery.trim() ||
      'I need something waterproof and stylish for a coastal wedding under ₹8,000, preferably blue, size M.';

    await applyNaturalLanguageSearch(query);
  };

  const toggleVoiceInput = () => {
    if (!isListening) {
      setIsListening(true);
      addToast({
        type: 'ai',
        title: 'Listening for Speech...',
        message: 'Speak your natural-language fashion or outfit requirements.'
      });
      setTimeout(() => {
        setInputQuery(
          'I need something waterproof but stylish for a coastal wedding under ₹8,000, preferably blue, size M.'
        );
        setIsListening(false);
        addToast({
          type: 'success',
          title: 'Voice Transcribed',
          message: 'Voice converted to natural language query.'
        });
      }, 1500);
    } else {
      setIsListening(false);
    }
  };

  return (
    <section className="relative w-full pt-10 pb-20 overflow-hidden bg-hero-mesh">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-indigo-600/10 via-purple-600/10 to-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headline, Search & Interactive Prompts (7 cols) */}
          <div className="lg:col-span-7 text-left">
            {/* Top Minimal Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel bg-slate-900/80 border border-indigo-500/30 text-xs font-semibold text-slate-200 mb-6 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span className="text-cyan-300 font-mono">AURA</span>
              <span className="text-slate-500">&bull;</span>
              <span>Intelligent Discovery Agent</span>
              <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-[10px] font-mono text-cyan-300">
                1,168 Products
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-black text-white font-display tracking-tight leading-[1.05] mb-5"
            >
              Shopping, <br />
              <span className="ai-gradient-text">understood.</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-lg text-slate-300 font-light max-w-xl leading-relaxed mb-8"
            >
              Ask anything in natural language. From monsoon-proof rainwear to beach wedding tailoring, AURA discovers exactly what fits.
            </motion.p>

            {/* Large Conversational AI Search Component */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="relative max-w-xl mb-6"
            >
              <form onSubmit={handleSearchSubmit}>
                <div
                  className={`relative flex items-center p-2 rounded-2xl glass-panel bg-slate-900/90 border transition-all duration-300 ${
                    isUnderstandingIntent
                      ? 'border-cyan-400 shadow-glow-cyan scale-[1.02]'
                      : 'border-indigo-500/40 hover:border-indigo-500/80 focus-within:border-indigo-400 focus-within:shadow-glow-indigo'
                  }`}
                >
                  <div className="pl-3 sm:pl-4 text-indigo-400 flex items-center gap-2 pointer-events-none">
                    <Sparkles
                      className={`w-5 h-5 text-cyan-400 ${
                        isUnderstandingIntent ? 'animate-spin' : ''
                      }`}
                    />
                  </div>

                  <input
                    type="text"
                    value={inputQuery}
                    onChange={e => setInputQuery(e.target.value)}
                    disabled={isUnderstandingIntent}
                    placeholder="Tell me what you're looking for..."
                    className="w-full pl-3 pr-24 py-3.5 bg-transparent text-sm sm:text-base text-white placeholder-slate-400 focus:outline-none font-medium disabled:opacity-50"
                  />

                  <div className="flex items-center gap-1.5 pr-1">
                    {/* Microphone Voice Button */}
                    <button
                      type="button"
                      onClick={toggleVoiceInput}
                      className={`p-2.5 rounded-xl transition-all ${
                        isListening
                          ? 'bg-rose-500 text-white animate-pulse'
                          : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white'
                      }`}
                      title={isListening ? 'Listening...' : 'Voice Search'}
                    >
                      <Mic className="w-4 h-4" />
                    </button>

                    {/* Search Submit Button */}
                    <button
                      type="submit"
                      disabled={isUnderstandingIntent}
                      className="p-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-bold text-xs shadow-glow-indigo flex items-center justify-center transition-all disabled:opacity-50"
                      title="Search with AI"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </form>

              {/* Staged AI Submission Indicator Transition */}
              <AnimatePresence>
                {isUnderstandingIntent && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-3 px-4 py-2.5 rounded-xl bg-slate-900/90 border border-cyan-500/40 text-xs font-mono text-cyan-300 flex items-center gap-2.5 shadow-lg backdrop-blur-xl"
                  >
                    <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                    <span>{intentLoadingStep || 'Understanding your request...'}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Suggested Prompts (Interactive) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="space-y-2.5 max-w-xl"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                Suggested Prompts:
              </span>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_HERO_PROMPTS.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handlePromptClick(prompt)}
                    className="group text-xs px-3.5 py-1.5 rounded-full glass-panel bg-slate-900/60 hover:bg-indigo-950/80 border border-slate-800 hover:border-indigo-500/50 text-slate-300 hover:text-white transition-all text-left flex items-center gap-1.5 shadow-sm"
                  >
                    <span className="text-cyan-400 font-bold group-hover:scale-110 transition-transform">
                      ✦
                    </span>
                    <span>{prompt}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Hero Visual Product Collage with Depth & Floating Effect (5 cols) */}
          <div className="lg:col-span-5 relative flex items-center justify-center pt-8 lg:pt-0">
            <div className="relative w-full max-w-md h-[460px] flex items-center justify-center">
              {/* Back Card (Depth Layer 1) */}
              {heroCollageItems[2] && (
                <motion.div
                  initial={{ opacity: 0, x: 40, y: -20, rotate: 6 }}
                  animate={{ opacity: 0.75, x: 50, y: -30, rotate: 8 }}
                  whileHover={{ opacity: 1, scale: 1.05, zIndex: 30 }}
                  transition={{ duration: 0.8 }}
                  onClick={() => openQuickView(heroCollageItems[2])}
                  className="absolute w-56 rounded-2xl glass-panel bg-slate-900/80 border border-slate-700/80 p-3 shadow-2xl cursor-pointer"
                >
                  <ProductImage
                    src={heroCollageItems[2].thumbnail}
                    alt={heroCollageItems[2].name}
                    category={
                      typeof heroCollageItems[2].category === 'string'
                        ? heroCollageItems[2].category
                        : undefined
                    }
                    className="w-full aspect-[4/5] rounded-xl mb-2"
                  />
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="font-bold text-indigo-400 uppercase">
                      {heroCollageItems[2].brand}
                    </span>
                    <span className="font-bold text-slate-300">
                      {formatPrice(heroCollageItems[2].price)}
                    </span>
                  </div>
                </motion.div>
              )}

              {/* Side Card (Depth Layer 2) */}
              {heroCollageItems[1] && (
                <motion.div
                  initial={{ opacity: 0, x: -40, y: 30, rotate: -6 }}
                  animate={{ opacity: 0.85, x: -45, y: 35, rotate: -6 }}
                  whileHover={{ opacity: 1, scale: 1.05, zIndex: 30 }}
                  transition={{ duration: 0.8 }}
                  onClick={() => openQuickView(heroCollageItems[1])}
                  className="absolute w-60 rounded-2xl glass-panel bg-slate-900/90 border border-slate-700 p-3.5 shadow-2xl cursor-pointer z-10"
                >
                  <div className="absolute top-5 left-5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-950/90 text-cyan-300 border border-cyan-500/40 backdrop-blur-md">
                    96% AI Match
                  </div>
                  <ProductImage
                    src={heroCollageItems[1].thumbnail}
                    alt={heroCollageItems[1].name}
                    category={
                      typeof heroCollageItems[1].category === 'string'
                        ? heroCollageItems[1].category
                        : undefined
                    }
                    className="w-full aspect-[4/5] rounded-xl mb-2.5"
                  />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 block">
                    {heroCollageItems[1].brand}
                  </span>
                  <h4 className="text-xs font-bold text-white truncate font-display">
                    {heroCollageItems[1].name}
                  </h4>
                  <span className="text-xs font-extrabold text-cyan-300 font-mono">
                    {formatPrice(heroCollageItems[1].price)}
                  </span>
                </motion.div>
              )}

              {/* Front Main Featured Spotlight Card (Depth Layer 3) */}
              {heroCollageItems[0] && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.6 }}
                  onClick={() => openQuickView(heroCollageItems[0])}
                  className="relative w-64 rounded-3xl glass-panel bg-slate-950/95 border-2 border-indigo-500/40 p-4 shadow-2xl cursor-pointer z-20 hover:border-cyan-400 transition-colors"
                >
                  {/* Glowing 94% AI Match Badge */}
                  <div className="absolute top-6 left-6 px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-950/90 text-emerald-300 border border-emerald-500/40 backdrop-blur-md flex items-center gap-1.5 shadow-glow-emerald">
                    <Sparkles className="w-3 h-3 text-cyan-400" />
                    <span>94% AI Match</span>
                  </div>

                  <ProductImage
                    src={heroCollageItems[0].thumbnail}
                    alt={heroCollageItems[0].name}
                    category={
                      typeof heroCollageItems[0].category === 'string'
                        ? heroCollageItems[0].category
                        : undefined
                    }
                    className="w-full aspect-[4/5] rounded-2xl mb-3 shadow-inner"
                  />

                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
                      {heroCollageItems[0].brand}
                    </span>
                    <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      Verified Fit
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white truncate font-display mb-1.5">
                    {heroCollageItems[0].name}
                  </h3>

                  <div className="flex items-baseline justify-between">
                    <span className="text-sm font-extrabold text-white font-mono">
                      {formatPrice(heroCollageItems[0].price)}
                    </span>
                    <span className="text-[11px] text-cyan-400 font-semibold group-hover:underline flex items-center gap-1">
                      Quick View ✦
                    </span>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
