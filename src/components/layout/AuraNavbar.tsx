import React, { useState, useEffect } from 'react';
import {
  Compass,
  ShoppingBag,
  Heart,
  Search,
  Activity,
  Sparkles,
  Layers,
  Globe,
  Radio
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../../context/ShopContext';
import { useAI } from '../../context/AIContext';

export type AuraNavMode = 'discover' | 'explore' | 'studio' | 'collections';

interface AuraNavbarProps {
  currentMode: AuraNavMode;
  onModeChange: (mode: AuraNavMode) => void;
  onOpenSearch?: () => void;
}

// 14 3D spherical orbital particle definitions with varied radius, speed, depth, and inclination
const LOGO_PARTICLES = [
  { id: 1, baseRadius: 22, speed: 6, inclination: 25, startAngle: 0, size: 2.5, color: '#F4DFA6' },
  { id: 2, baseRadius: 26, speed: 8.5, inclination: -40, startAngle: 45, size: 2, color: '#FFFFFF' },
  { id: 3, baseRadius: 20, speed: 5.5, inclination: 60, startAngle: 90, size: 2, color: '#D6B36A' },
  { id: 4, baseRadius: 28, speed: 10, inclination: -15, startAngle: 135, size: 3, color: '#FFFDF7' },
  { id: 5, baseRadius: 24, speed: 7, inclination: 75, startAngle: 180, size: 2, color: '#E7CB8A' },
  { id: 6, baseRadius: 30, speed: 12, inclination: -55, startAngle: 225, size: 2.5, color: '#F4DFA6' },
  { id: 7, baseRadius: 22, speed: 6.5, inclination: 35, startAngle: 270, size: 2, color: '#D6B36A' },
  { id: 8, baseRadius: 27, speed: 9, inclination: -70, startAngle: 315, size: 2, color: '#FFFFFF' },
  { id: 9, baseRadius: 25, speed: 7.5, inclination: 45, startAngle: 60, size: 1.8, color: '#EFE9DD' },
  { id: 10, baseRadius: 29, speed: 11, inclination: -30, startAngle: 150, size: 2.2, color: '#F4DFA6' },
  { id: 11, baseRadius: 21, speed: 5.8, inclination: 80, startAngle: 240, size: 2, color: '#D6B36A' },
  { id: 12, baseRadius: 31, speed: 13, inclination: -20, startAngle: 330, size: 2.5, color: '#FFFDF7' }
];

export const AuraNavbar: React.FC<AuraNavbarProps> = ({
  currentMode,
  onModeChange,
  onOpenSearch
}) => {
  const {
    cartCount,
    setIsCartOpen,
    wishlist,
    setIsWishlistOpen
  } = useShop();

  const { setIsAssistantOpen } = useAI();
  const [isLogoHovered, setIsLogoHovered] = useState(false);

  const navModes: { id: AuraNavMode; label: string; icon: React.ReactNode }[] = [
    { id: 'discover', label: 'DISCOVER', icon: <Search className="w-3.5 h-3.5" /> },
    { id: 'explore', label: 'EXPLORE', icon: <Globe className="w-3.5 h-3.5" /> },
    { id: 'studio', label: 'AI STUDIO', icon: <Compass className="w-3.5 h-3.5" /> },
    { id: 'collections', label: 'COLLECTIONS', icon: <Layers className="w-3.5 h-3.5" /> }
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#050505]/92 backdrop-blur-2xl border-b border-[#D6B36A]/15 py-2.5 sm:py-3 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 sm:gap-6">
          
          {/* ======================================================== */}
          {/* LEFT: LIVING AURA LOGO & 3D SPHERICAL ORBITAL SYSTEM    */}
          {/* ======================================================== */}
          <div
            onMouseEnter={() => setIsLogoHovered(true)}
            onMouseLeave={() => setIsLogoHovered(false)}
            onClick={() => onModeChange('discover')}
            className="flex items-center gap-3.5 cursor-pointer group focus:outline-none"
          >
            {/* Miniature 3D Spherical Particle Core Emitter */}
            <div className="relative w-10 h-10 flex items-center justify-center">
              
              {/* Outer Volumetric Glow */}
              <motion.div
                animate={{
                  scale: isLogoHovered ? 1.35 : 1,
                  opacity: isLogoHovered ? 0.85 : 0.4
                }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#D6B36A]/50 via-[#F4DFA6]/40 to-transparent blur-md pointer-events-none"
              />

              {/* Expanding Orbital Shell on Hover (Giggle) */}
              <motion.div
                animate={{
                  scale: isLogoHovered ? [1, 1.25, 1.15] : 1,
                  rotate: 360,
                  opacity: isLogoHovered ? 0.6 : 0.25
                }}
                transition={{
                  scale: { duration: 0.6, ease: 'easeOut' },
                  rotate: { duration: isLogoHovered ? 6 : 20, repeat: Infinity, ease: 'linear' }
                }}
                className="absolute -inset-1.5 rounded-full border border-dashed border-[#D6B36A]/40 pointer-events-none"
              />

              {/* 3D Spherical Orbiting Particles */}
              {LOGO_PARTICLES.map(p => {
                const radius = isLogoHovered ? p.baseRadius * 1.22 : p.baseRadius;
                const duration = isLogoHovered ? p.speed * 0.45 : p.speed;

                return (
                  <motion.div
                    key={p.id}
                    animate={{
                      rotateZ: 360
                    }}
                    transition={{
                      duration: duration,
                      repeat: Infinity,
                      ease: 'linear'
                    }}
                    style={{
                      position: 'absolute',
                      width: radius * 2,
                      height: radius * 1.3,
                      transform: `rotateX(${p.inclination}deg) rotateY(${p.startAngle}deg)`
                    }}
                    className="pointer-events-none flex items-center justify-start rounded-full"
                  >
                    <motion.div
                      animate={{
                        scale: isLogoHovered ? [1, 1.4, 1] : 1,
                        opacity: isLogoHovered ? [0.8, 1, 0.8] : [0.4, 0.85, 0.4]
                      }}
                      transition={{ duration: 1.2, repeat: Infinity }}
                      style={{
                        width: p.size,
                        height: p.size,
                        backgroundColor: p.color,
                        boxShadow: `0 0 6px ${p.color}`
                      }}
                      className="rounded-full"
                    />
                  </motion.div>
                );
              })}

              {/* Central Diamond Hologram Glyph with A Monogram */}
              <motion.div
                animate={
                  isLogoHovered
                    ? {
                        scale: 1.06,
                        rotate: [-2, 2, -1, 1, 0],
                        boxShadow: '0 0 20px rgba(244, 223, 166, 0.9)'
                      }
                    : { scale: 1, rotate: 0, boxShadow: '0 0 10px rgba(214, 179, 106, 0.4)' }
                }
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="relative z-10 w-8 h-8 rounded-lg bg-[#0B0B0D] border border-[#D6B36A]/70 flex items-center justify-center backdrop-blur-md"
              >
                {/* Glowing Geometric A Monogram inside Glyph */}
                <svg viewBox="0 0 24 24" className="w-4 h-4 drop-shadow-[0_0_6px_#F4DFA6]" fill="none">
                  <path d="M12 3L4 20H20L12 3Z" stroke="url(#logo_gold_grad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M8 14H16" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
                  <circle cx="12" cy="10" r="1.5" fill="#FFFFFF" className="animate-pulse" />
                  <defs>
                    <linearGradient id="logo_gold_grad" x1="4" y1="3" x2="20" y2="20" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#FFFFFF" />
                      <stop offset="0.5" stopColor="#F4DFA6" />
                      <stop offset="1" stopColor="#D6B36A" />
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>
            </div>

            {/* AURA Wordmark & Subtitle with Light Sweep */}
            <motion.div
              animate={
                isLogoHovered
                  ? {
                      scale: 1.02,
                      rotate: 0.8,
                      transition: { duration: 0.3 }
                    }
                  : { scale: 1, rotate: 0, transition: { duration: 0.3 } }
              }
              className="relative overflow-hidden"
            >
              <div className="flex items-center gap-1.5 leading-none">
                <span className="text-xl sm:text-2xl font-black font-display tracking-[0.2em] text-[#F7F4EE] group-hover:text-[#F4DFA6] transition-colors drop-shadow-[0_0_12px_rgba(244,223,166,0.3)]">
                  AURA
                </span>
                <span className="text-[9px] font-mono font-bold text-[#D6B36A] px-1.5 py-0.2 rounded bg-[#D6B36A]/15 border border-[#D6B36A]/30">
                  2.0
                </span>
              </div>
              <span className="block text-[8px] uppercase tracking-[0.3em] text-[#9D8148] font-mono mt-0.5">
                AI-POWERED SHOPPING
              </span>

              {/* Light Sweep Across Letters on Hover */}
              {isLogoHovered && (
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '200%' }}
                  transition={{ duration: 0.75, ease: 'easeInOut' }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F4DFA6]/40 to-transparent pointer-events-none transform -skew-x-12"
                />
              )}
            </motion.div>
          </div>

          {/* ======================================================== */}
          {/* CENTER: ENCLOSED CAPSULE NAVIGATION BAR                  */}
          {/* ======================================================== */}
          <nav className="hidden md:flex items-center p-1 rounded-full bg-[#0B0B0D]/95 border border-[#D6B36A]/25 text-xs font-mono backdrop-blur-xl shadow-hud-card">
            {navModes.map(mode => {
              const isActive = currentMode === mode.id;
              return (
                <button
                  key={mode.id}
                  onClick={() => onModeChange(mode.id)}
                  className={`relative flex items-center gap-1.5 px-4 py-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'bg-[#18181D] text-[#F4DFA6] font-bold border border-[#D6B36A]/40 shadow-glow-gold'
                      : 'text-[#C8C2B5] hover:text-[#F7F4EE] hover:bg-white/[0.04]'
                  }`}
                >
                  {mode.icon}
                  <span className="tracking-wider">{mode.label}</span>
                </button>
              );
            })}
          </nav>

          {/* ======================================================== */}
          {/* RIGHT: TELEMETRY + AI CONCIERGE + WISHLIST + CART        */}
          {/* ======================================================== */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 font-mono">
            {/* Catalog Node Count Live Badge */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0B0B0D] border border-[#D6B36A]/20 text-[11px] text-[#C8C2B5]">
              <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <div>
                <span className="font-bold text-[#F7F4EE]">1,168 NODES</span>
                <span className="text-[9px] text-emerald-400 block -mt-0.5 font-semibold">LIVE</span>
              </div>
            </div>

            {/* AI Concierge Trigger */}
            <button
              onClick={() => setIsAssistantOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0B0B0D] hover:bg-[#151518] border border-[#D6B36A]/35 hover:border-[#D6B36A] text-[#F4DFA6] text-xs transition-all shadow-glow-gold"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D6B36A]" />
              <div className="text-left leading-tight">
                <span className="font-bold block tracking-wider">AI CONCIERGE</span>
                <span className="text-[8px] text-emerald-400 font-medium -mt-0.5 block">ONLINE</span>
              </div>
            </button>

            {/* Wishlist Button */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2 rounded-full bg-[#0B0B0D] hover:bg-[#151518] border border-[#D6B36A]/20 hover:border-[#D6B36A] text-[#EFE9DD] hover:text-[#F4DFA6] transition-all"
              title="Saved Items"
            >
              <Heart className="w-4 h-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center shadow-glow-rose">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-full bg-[#0B0B0D] hover:bg-[#151518] border border-[#D6B36A]/20 hover:border-[#D6B36A] text-[#EFE9DD] hover:text-[#F4DFA6] transition-all"
              title="Discovery Bag"
            >
              <ShoppingBag className="w-4 h-4 text-[#D6B36A]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#D6B36A] text-[#050505] text-[9px] font-black flex items-center justify-center shadow-glow-gold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
