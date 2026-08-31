import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  Database,
  Layers,
  Clock,
  RefreshCw,
  Server,
  Mic,
  Camera,
  ChevronLeft,
  ChevronRight,
  Radio,
  Zap,
  Cpu,
  Activity,
  Maximize2
} from 'lucide-react';
import { AuraCore } from '../aura-core/AuraCore';
import { AuraCommandBar } from '../aura-core/AuraCommandBar';
import { useShop } from '../../context/ShopContext';
import { useAI } from '../../context/AIContext';
import { ProductCardSpatial } from './ProductCardSpatial';
import { Product } from '../../types';

interface AuraCommandCenterHeroProps {
  onSearchSubmit: (query: string, options?: { imageInput?: string }) => void;
  isProcessing?: boolean;
  onOpenStudio?: (product: Product) => void;
  onAddToCartAnimation?: (e: React.MouseEvent, product: Product) => void;
}

export const AuraCommandCenterHero: React.FC<AuraCommandCenterHeroProps> = ({
  onSearchSubmit,
  isProcessing = false,
  onOpenStudio,
  onAddToCartAnimation
}) => {
  const { products, currentShoppingIntent, activeIntent, filters, applyNaturalLanguageSearch } = useShop();
  const { setIsAssistantOpen } = useAI();
  const [inputQuery, setInputQuery] = useState('');
  const [coreState, setCoreState] = useState<'idle' | 'typing' | 'searching' | 'matched'>('idle');
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  const handleQueryChange = (q: string) => {
    setInputQuery(q);
    if (q.trim().length > 0) {
      setCoreState('typing');
    } else {
      setCoreState('idle');
    }
  };

  const handleSubmit = (q: string, options?: { imageInput?: string }) => {
    setCoreState('searching');
    setInputQuery(q);
    onSearchSubmit(q, options);
  };

  const toggleVoice = () => {
    if (!isVoiceActive) {
      setIsVoiceActive(true);
      setCoreState('searching');
      setTimeout(() => {
        const sampleQuery = 'waterproof shoes under ₹8000';
        setInputQuery(sampleQuery);
        setIsVoiceActive(false);
        setCoreState('matched');
        onSearchSubmit(sampleQuery);
      }, 2000);
    } else {
      setIsVoiceActive(false);
      setCoreState('idle');
    }
  };

  // Top 5 live catalog products for the holographic showroom
  const topMatches = products.slice(0, 5);

  // Real intent analysis extraction
  const categoryLabel =
    currentShoppingIntent?.category ||
    activeIntent?.category ||
    (filters.categories && filters.categories[0]) ||
    'Winter Wear';

  const isWaterproof =
    currentShoppingIntent?.requirements?.includes('waterproof') ||
    activeIntent?.waterproof ||
    filters.waterproofOnly;

  const weatherLabel = isWaterproof ? 'Monsoon / Wet' : 'Cold / Snow';

  const maxPriceVal =
    currentShoppingIntent?.maxPrice ||
    activeIntent?.budget ||
    (filters.priceRange && filters.priceRange[1] < 100000 ? filters.priceRange[1] : null);

  const budgetLabel = maxPriceVal ? `Under ₹${maxPriceVal.toLocaleString('en-IN')}` : 'Under ₹10,000';

  const occasionLabel =
    currentShoppingIntent?.occasion?.[0] ||
    activeIntent?.occasion ||
    (filters.occasions && filters.occasions[0]) ||
    'Travel / Outdoor';

  // Real suggested discovery chips matching catalog
  const suggestedDiscoveries = [
    { label: 'Puffer Jackets', query: 'puffer jacket winter' },
    { label: 'Thermal Wear', query: 'thermal wear insulated' },
    { label: 'Wool Sweaters', query: 'wool sweater merino' },
    { label: 'Winter Boots', query: 'waterproof winter boots' },
    { label: 'Accessories', query: 'thermal gloves accessories' },
    { label: 'All Winter Deals', query: 'winter clothes under 10000' }
  ];

  return (
    <section className="relative w-full pt-3 pb-8 overflow-hidden z-10 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">

        {/* ======================================================== */}
        {/* ROW 1: THREE-PANEL AI COMMAND CENTER (LEFT, CORE, RIGHT) */}
        {/* ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">

          {/* ---------------------------------------------------- */}
          {/* LEFT PANEL: AURA INTENT - LIVE ANALYSIS              */}
          {/* ---------------------------------------------------- */}
          <div className="lg:col-span-3 flex flex-col gap-3 p-4 sm:p-5 rounded-2xl bg-[#0B0B0D]/90 border border-[#D6B36A]/20 shadow-luxury-card backdrop-blur-2xl">
            {/* Header */}
            <div className="flex items-center justify-between pb-2 border-b border-[#D6B36A]/15 font-mono">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#F7F4EE]">
                <span className="tracking-wider">AURA INTENT</span>
                <span className="text-[#9D8148]">&bull;</span>
              </div>
              <div className="flex items-center gap-1.5 text-[9px] text-emerald-400 font-bold tracking-wider">
                <span>LIVE ANALYSIS</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>
            </div>

            {/* Extracted Intent Rows */}
            <div className="space-y-2.5 font-mono text-xs">
              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-[10px] text-[#9D8148] uppercase tracking-wider font-bold">
                  <span className="w-2.5 h-2.5 rounded-sm border border-[#D6B36A]/40 flex items-center justify-center text-[7px] text-[#D6B36A]">1</span>
                  <span>CATEGORY</span>
                  <span className="text-[#D6B36A]">&rarr;</span>
                </div>
                <div className="text-[#F7F4EE] font-semibold pl-3.5 text-[11px] truncate">
                  {categoryLabel}
                </div>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-[10px] text-[#9D8148] uppercase tracking-wider font-bold">
                  <span className="w-2.5 h-2.5 rounded-sm border border-[#D6B36A]/40 flex items-center justify-center text-[7px] text-[#D6B36A]">2</span>
                  <span>WEATHER</span>
                  <span className="text-[#D6B36A]">&rarr;</span>
                </div>
                <div className="text-[#F7F4EE] font-semibold pl-3.5 text-[11px] truncate">
                  {weatherLabel}
                </div>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-[10px] text-[#9D8148] uppercase tracking-wider font-bold">
                  <span className="w-2.5 h-2.5 rounded-sm border border-[#D6B36A]/40 flex items-center justify-center text-[7px] text-[#D6B36A]">3</span>
                  <span>BUDGET</span>
                  <span className="text-[#D6B36A]">&rarr;</span>
                </div>
                <div className="text-[#F4DFA6] font-semibold pl-3.5 text-[11px] truncate">
                  {budgetLabel}
                </div>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-[10px] text-[#9D8148] uppercase tracking-wider font-bold">
                  <span className="w-2.5 h-2.5 rounded-sm border border-[#D6B36A]/40 flex items-center justify-center text-[7px] text-[#D6B36A]">4</span>
                  <span>OCCASION</span>
                  <span className="text-[#D6B36A]">&rarr;</span>
                </div>
                <div className="text-[#F7F4EE] font-semibold pl-3.5 text-[11px] truncate">
                  {occasionLabel}
                </div>
              </div>
            </div>

            {/* AURA Thinking Audio/Wave Indicator */}
            <div className="pt-2 border-t border-[#D6B36A]/15 font-mono">
              <div className="flex items-center justify-between text-[10px] mb-1.5">
                <span className="text-[#9D8148] font-bold uppercase tracking-wider">AURA THINKING</span>
                <span className="text-[#F4DFA6] font-bold">4.2s</span>
              </div>
              {/* Gold Sine Wave Visualizer */}
              <div className="h-5 w-full flex items-center justify-center relative overflow-hidden bg-[#050505] rounded-lg border border-[#D6B36A]/20 p-1">
                <div className="flex items-center justify-around w-full h-full gap-1">
                  {[40, 70, 30, 90, 60, 100, 45, 80, 55, 95, 35, 75, 50].map((h, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: isProcessing ? [`${h}%`, `${100 - h}%`, `${h}%`] : `${h * 0.4}%` }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.05 }}
                      className="w-1 bg-gradient-to-t from-[#D6B36A] to-[#F4DFA6] rounded-full"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Suggested Discoveries Pills */}
            <div className="pt-2 border-t border-[#D6B36A]/15 font-mono">
              <div className="text-[10px] text-[#9D8148] font-bold uppercase tracking-wider mb-2">
                SUGGESTED DISCOVERIES &rarr;
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                {suggestedDiscoveries.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSubmit(item.query)}
                    className="px-2 py-1 rounded-md bg-[#151518] hover:bg-[#1F1F24] border border-[#D6B36A]/20 hover:border-[#D6B36A] text-[#C8C2B5] hover:text-[#F4DFA6] text-left truncate transition-all"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ---------------------------------------------------- */}
          {/* CENTER: AURA CORE + COMMAND BAR + PROMPT CHIPS       */}
          {/* ---------------------------------------------------- */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center text-center relative px-2 sm:px-6">
            
            {/* Title above Core */}
            <div className="mb-2 font-display text-sm sm:text-base font-extrabold tracking-[0.25em] text-[#F7F4EE] uppercase">
              AURA CORE
            </div>

            {/* Central Spherical AI Energy Orb with Illuminated A Monogram */}
            <div className="relative mb-2">
              <AuraCore
                state={isProcessing ? 'searching' : coreState}
                size="md"
                onClick={() => {
                  const q = 'best winter jacket for Ladakh';
                  setInputQuery(q);
                  handleSubmit(q);
                }}
              />
            </div>

            {/* Central AI Command Bar (Capsule beneath pedestal) */}
            <div className="w-full max-w-xl mb-3">
              <AuraCommandBar
                query={inputQuery}
                onQueryChange={handleQueryChange}
                onSubmit={handleSubmit}
                onVoiceToggle={toggleVoice}
                isListening={isVoiceActive}
                isProcessing={isProcessing}
              />
            </div>

            {/* Suggested Prompt Chips below Command Bar */}
            <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[10px] sm:text-[11px]">
              <button
                onClick={() => {
                  const q = 'best winter jacket for Ladakh';
                  setInputQuery(q);
                  handleSubmit(q);
                }}
                className="px-3 py-1 rounded-full bg-[#0B0B0D]/90 hover:bg-[#151518] border border-[#D6B36A]/25 hover:border-[#D6B36A] text-[#C8C2B5] hover:text-[#F4DFA6] transition-all flex items-center gap-1.5 shadow-sm"
              >
                <span>✨</span>
                <span>Best winter jacket for Ladakh</span>
              </button>

              <button
                onClick={() => {
                  const q = 'waterproof shoes under ₹8000';
                  setInputQuery(q);
                  handleSubmit(q);
                }}
                className="px-3 py-1 rounded-full bg-[#0B0B0D]/90 hover:bg-[#151518] border border-[#D6B36A]/25 hover:border-[#D6B36A] text-[#C8C2B5] hover:text-[#F4DFA6] transition-all flex items-center gap-1.5 shadow-sm"
              >
                <span>🌧️</span>
                <span>Waterproof shoes under ₹8,000</span>
              </button>

              <button
                onClick={() => {
                  const q = 'thermal wear insulated -10C';
                  setInputQuery(q);
                  handleSubmit(q);
                }}
                className="px-3 py-1 rounded-full bg-[#0B0B0D]/90 hover:bg-[#151518] border border-[#D6B36A]/25 hover:border-[#D6B36A] text-[#C8C2B5] hover:text-[#F4DFA6] transition-all flex items-center gap-1.5 shadow-sm"
              >
                <span>❄️</span>
                <span>Thermal wear for -10°C</span>
              </button>
            </div>
          </div>

          {/* ---------------------------------------------------- */}
          {/* RIGHT PANEL: SYSTEM STATUS & INTENT GRAPH            */}
          {/* ---------------------------------------------------- */}
          <div className="lg:col-span-3 flex flex-col gap-3 p-4 sm:p-5 rounded-2xl bg-[#0B0B0D]/90 border border-[#D6B36A]/20 shadow-luxury-card backdrop-blur-2xl">
            {/* System Status Header */}
            <div className="flex items-center justify-between pb-2 border-b border-[#D6B36A]/15 font-mono">
              <span className="text-xs font-bold text-[#F7F4EE] tracking-wider">SYSTEM STATUS</span>
              <div className="flex items-center gap-1.5 text-[9px] text-emerald-400 font-bold tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>ALL SYSTEMS OPERATIONAL</span>
              </div>
            </div>

            {/* Telemetry Rows with Custom Icons */}
            <div className="space-y-2 font-mono text-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Database className="w-3.5 h-3.5 text-[#D6B36A]" />
                  <span className="text-[10px] text-[#9D8148] uppercase tracking-wider font-bold">CATALOG NODES</span>
                </div>
                <span className="text-[11px] text-[#F7F4EE] font-semibold">1,168 Products</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#D6B36A]" />
                  <span className="text-[10px] text-[#9D8148] uppercase tracking-wider font-bold">TAXONOMY GRAPH</span>
                </div>
                <span className="text-[11px] text-[#F7F4EE] font-semibold">10 Cat &bull; 73 Subcat</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-[10px] text-[#9D8148] uppercase tracking-wider font-bold">AVG RESPONSE TIME</span>
                </div>
                <span className="text-[11px] text-[#F4DFA6] font-semibold">&lt; 120ms</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-[10px] text-[#9D8148] uppercase tracking-wider font-bold">INVENTORY SYNC</span>
                </div>
                <span className="text-[11px] text-emerald-400 font-semibold">100% &bull; Real-time</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Server className="w-3.5 h-3.5 text-[#D6B36A]" />
                  <span className="text-[10px] text-[#9D8148] uppercase tracking-wider font-bold">ERP CONNECTION</span>
                </div>
                <span className="text-[11px] text-[#F7F4EE] font-semibold">Multi-Warehouse Live</span>
              </div>
            </div>

            {/* Subpanel: Intent Graph */}
            <div className="pt-2 border-t border-[#D6B36A]/15 font-mono">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-[#9D8148] font-bold uppercase tracking-wider">INTENT GRAPH</span>
                <span className="text-[9px] text-[#D6B36A] hover:underline cursor-pointer">VIEW FULL</span>
              </div>

              {/* Spatial Intent Constellation Node Map */}
              <div className="relative h-24 w-full bg-[#050505] rounded-xl border border-[#D6B36A]/20 flex items-center justify-center p-2 overflow-hidden">
                {/* SVG Neural Connecting Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                  <line x1="50%" y1="50%" x2="20%" y2="25%" stroke="#D6B36A" strokeWidth="1" strokeDasharray="2,2" opacity="0.6" />
                  <line x1="50%" y1="50%" x2="80%" y2="25%" stroke="#D6B36A" strokeWidth="1" strokeDasharray="2,2" opacity="0.6" />
                  <line x1="50%" y1="50%" x2="15%" y2="75%" stroke="#D6B36A" strokeWidth="1" strokeDasharray="2,2" opacity="0.6" />
                  <line x1="50%" y1="50%" x2="85%" y2="75%" stroke="#D6B36A" strokeWidth="1" strokeDasharray="2,2" opacity="0.6" />
                  <line x1="50%" y1="50%" x2="50%" y2="85%" stroke="#D6B36A" strokeWidth="1" strokeDasharray="2,2" opacity="0.6" />
                </svg>

                {/* Central Node */}
                <div className="relative z-10 px-2.5 py-1 rounded-full bg-[#111113] border-2 border-[#D6B36A] text-[#F7F4EE] font-bold text-[9px] uppercase tracking-wider text-center shadow-glow-gold">
                  {categoryLabel.length > 11 ? 'WINTER WEAR' : categoryLabel}
                </div>

                {/* Satellite Connected Nodes */}
                <div className="absolute top-1 left-2 px-1.5 py-0.5 rounded bg-[#18181D] border border-[#D6B36A]/40 text-[#C8C2B5] text-[7px] font-bold">
                  WARMTH
                </div>
                <div className="absolute top-1 right-2 px-1.5 py-0.5 rounded bg-[#18181D] border border-[#D6B36A]/40 text-[#C8C2B5] text-[7px] font-bold">
                  COMFORT
                </div>
                <div className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-[#18181D] border border-[#D6B36A]/40 text-[#C8C2B5] text-[7px] font-bold">
                  DURABILITY
                </div>
                <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-[#18181D] border border-[#D6B36A]/40 text-[#C8C2B5] text-[7px] font-bold">
                  WATERPROOF
                </div>
                <div className="absolute bottom-0 px-1.5 py-0.5 rounded bg-[#18181D] border border-[#D6B36A]/40 text-[#C8C2B5] text-[7px] font-bold">
                  STYLE
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* ======================================================== */}
        {/* ROW 2: TOP AI MATCHES FOR YOU (HOLOGRAPHIC SHOWROOM)     */}
        {/* ======================================================== */}
        <div className="flex flex-col gap-3 pt-2">
          
          {/* Showroom Section Header */}
          <div className="flex items-center justify-between pb-2 border-b border-[#D6B36A]/15 font-mono">
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-extrabold text-[#F7F4EE] tracking-wider uppercase">
                &mdash; TOP AI MATCHES FOR YOU &mdash;
              </span>
            </div>

            {/* Center Match Badge */}
            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#111113] border border-[#D6B36A]/40 text-[#F4DFA6] text-[10px] font-bold shadow-sm">
              <Sparkles className="w-3 h-3 text-[#D6B36A]" />
              <span>96% Intent Match</span>
            </div>

            {/* Right Navigation & Count */}
            <div className="flex items-center gap-3 text-xs">
              <span className="text-[11px] text-[#9D8148]">
                VIEW ALL ({products.length})
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setActiveCardIndex(Math.max(0, activeCardIndex - 1))}
                  className="p-1 rounded-full bg-[#0B0B0D] hover:bg-[#18181D] text-[#C8C2B5] hover:text-[#F4DFA6] border border-[#D6B36A]/25 transition-all"
                  title="Previous"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setActiveCardIndex(Math.min(topMatches.length - 1, activeCardIndex + 1))}
                  className="p-1 rounded-full bg-[#0B0B0D] hover:bg-[#18181D] text-[#C8C2B5] hover:text-[#F4DFA6] border border-[#D6B36A]/25 transition-all"
                  title="Next"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Holographic 5-Product Digital Showroom Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
            {topMatches.map((product, idx) => (
              <ProductCardSpatial
                key={product.productId || product.id || idx}
                product={product}
                index={idx}
                isActive={idx === activeCardIndex}
                matchScore={product.aiScore || (96 - idx * 2)}
                onOpenStudio={onOpenStudio}
                onAddToCartAnimation={onAddToCartAnimation}
              />
            ))}
          </div>
        </div>

        {/* ======================================================== */}
        {/* ROW 3: BOTTOM LUXURY CAPABILITY STRIP                    */}
        {/* ======================================================== */}
        <div className="mt-2 p-3 sm:p-4 rounded-2xl bg-[#0B0B0D]/90 border border-[#D6B36A]/20 backdrop-blur-2xl shadow-hud-card font-mono text-xs text-[#C8C2B5]">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 divide-y sm:divide-y-0 sm:divide-x divide-[#D6B36A]/15">
            
            {/* 1. Voice Search */}
            <div
              onClick={toggleVoice}
              className="flex items-center gap-2.5 pt-2 sm:pt-0 sm:px-3 cursor-pointer hover:text-[#F4DFA6] transition-colors group"
            >
              <Mic className="w-4 h-4 text-[#D6B36A] group-hover:scale-110 transition-transform" />
              <div className="leading-tight">
                <div className="font-bold text-[#F7F4EE] group-hover:text-[#F4DFA6] text-[11px] uppercase tracking-wider">
                  VOICE SEARCH
                </div>
                <div className="text-[9px] text-[#9D8148]">Speak naturally</div>
              </div>
            </div>

            {/* 2. Visual Search */}
            <div
              onClick={() => {
                const cameraBtn = document.querySelector('button[title="Search with Image"]') as HTMLButtonElement;
                if (cameraBtn) cameraBtn.click();
              }}
              className="flex items-center gap-2.5 pt-2 sm:pt-0 sm:px-3 cursor-pointer hover:text-[#F4DFA6] transition-colors group"
            >
              <Camera className="w-4 h-4 text-[#D6B36A] group-hover:scale-110 transition-transform" />
              <div className="leading-tight">
                <div className="font-bold text-[#F7F4EE] group-hover:text-[#F4DFA6] text-[11px] uppercase tracking-wider">
                  VISUAL SEARCH
                </div>
                <div className="text-[9px] text-[#9D8148]">Search with image</div>
              </div>
            </div>

            {/* 3. AI Stylist */}
            <div
              onClick={() => setIsAssistantOpen(true)}
              className="flex items-center gap-2.5 pt-2 sm:pt-0 sm:px-3 cursor-pointer hover:text-[#F4DFA6] transition-colors group"
            >
              <Sparkles className="w-4 h-4 text-[#D6B36A] group-hover:scale-110 transition-transform" />
              <div className="leading-tight">
                <div className="font-bold text-[#F7F4EE] group-hover:text-[#F4DFA6] text-[11px] uppercase tracking-wider">
                  AI STYLIST
                </div>
                <div className="text-[9px] text-[#9D8148]">Outfit ideas</div>
              </div>
            </div>

            {/* 4. Complete Look */}
            <div
              onClick={() => {
                if (topMatches[0] && onOpenStudio) onOpenStudio(topMatches[0]);
              }}
              className="flex items-center gap-2.5 pt-2 sm:pt-0 sm:px-3 cursor-pointer hover:text-[#F4DFA6] transition-colors group"
            >
              <Zap className="w-4 h-4 text-[#D6B36A] group-hover:scale-110 transition-transform" />
              <div className="leading-tight">
                <div className="font-bold text-[#F7F4EE] group-hover:text-[#F4DFA6] text-[11px] uppercase tracking-wider">
                  COMPLETE LOOK
                </div>
                <div className="text-[9px] text-[#9D8148]">Perfect combinations</div>
              </div>
            </div>

            {/* 5. Size Guide */}
            <div
              onClick={() => {
                const sample = topMatches[0];
                if (sample) {
                  const q = `${sample.name} size guide`;
                  handleSubmit(q);
                }
              }}
              className="flex items-center gap-2.5 pt-2 sm:pt-0 sm:px-3 cursor-pointer hover:text-[#F4DFA6] transition-colors group"
            >
              <Maximize2 className="w-4 h-4 text-[#D6B36A] group-hover:scale-110 transition-transform" />
              <div className="leading-tight">
                <div className="font-bold text-[#F7F4EE] group-hover:text-[#F4DFA6] text-[11px] uppercase tracking-wider">
                  SIZE GUIDE
                </div>
                <div className="text-[9px] text-[#9D8148]">Find your fit</div>
              </div>
            </div>

            {/* 6. Fast Delivery */}
            <div
              className="flex items-center gap-2.5 pt-2 sm:pt-0 sm:px-3 text-[#C8C2B5]"
            >
              <Server className="w-4 h-4 text-emerald-400" />
              <div className="leading-tight">
                <div className="font-bold text-[#F7F4EE] text-[11px] uppercase tracking-wider">
                  FAST DELIVERY
                </div>
                <div className="text-[9px] text-emerald-400">Express shipping</div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
