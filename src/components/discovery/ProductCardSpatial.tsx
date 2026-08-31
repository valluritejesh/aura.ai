import React, { useState, useRef } from 'react';
import { Plus, CheckCircle, Droplets, Shield, Sparkles, Wind, Thermometer, Feather, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../../types';
import { useShop } from '../../context/ShopContext';

interface ProductCardSpatialProps {
  product: Product;
  matchScore?: number;
  matchReasons?: string[];
  index?: number;
  isActive?: boolean;
  onOpenStudio?: (product: Product) => void;
  onAddToCartAnimation?: (e: React.MouseEvent, product: Product) => void;
}

// 8 Lightweight floating holographic particles per card
const CARD_PARTICLES = [
  { id: 1, x: 20, y: 70, size: 2, delay: 0, duration: 2.2 },
  { id: 2, x: 45, y: 80, size: 2.5, delay: 0.3, duration: 2.6 },
  { id: 3, x: 75, y: 65, size: 1.8, delay: 0.6, duration: 2.0 },
  { id: 4, x: 30, y: 50, size: 2.2, delay: 0.9, duration: 2.8 },
  { id: 5, x: 60, y: 40, size: 2, delay: 0.4, duration: 2.4 },
  { id: 6, x: 85, y: 75, size: 1.5, delay: 0.7, duration: 2.1 },
  { id: 7, x: 15, y: 35, size: 2.3, delay: 0.2, duration: 2.5 },
  { id: 8, x: 50, y: 25, size: 1.8, delay: 0.8, duration: 2.7 }
];

export const ProductCardSpatial: React.FC<ProductCardSpatialProps> = ({
  product,
  matchScore,
  matchReasons,
  index = 0,
  isActive = false,
  onOpenStudio,
  onAddToCartAnimation
}) => {
  const { formatPrice, addToCart, openQuickView } = useShop();
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Multi-layer 3D Offsets & Glare Coordinates
  const [coords, setCoords] = useState({
    mouseX: 0,
    mouseY: 0,
    glareX: 50,
    glareY: 50
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const normalizedX = (e.clientX - rect.left) / rect.width - 0.5;
    const normalizedY = (e.clientY - rect.top) / rect.height - 0.5;

    setCoords({
      mouseX: normalizedX,
      mouseY: normalizedY,
      glareX: ((e.clientX - rect.left) / rect.width) * 100,
      glareY: ((e.clientY - rect.top) / rect.height) * 100
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCoords({ mouseX: 0, mouseY: 0, glareX: 50, glareY: 50 });
  };

  const score = matchScore || product.aiScore || (product.popularityScore ? Math.min(99, Math.round(product.popularityScore * 0.95) + 5) : 96 - (index % 5) * 2);
  const discountVal = product.discountPercentage || product.discountPercent || (product.originalPrice && product.originalPrice > product.price ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0);
  const primaryImg = product.thumbnail || product.images?.[0] || '';
  const isWaterproof = product.attributes?.waterproof || product.attributes?.weatherRating === 'Waterproof';

  // Feature tag extraction
  const getFeatureTags = () => {
    const tags: { label: string; icon: React.ReactNode }[] = [];
    if (isWaterproof) tags.push({ label: 'Waterproof', icon: <Droplets className="w-2.5 h-2.5 text-[#D6B36A]" /> });
    if (product.attributes?.insulated || product.category === 'Fashion' || product.tags?.includes('winter')) {
      tags.push({ label: 'Insulated', icon: <Shield className="w-2.5 h-2.5 text-[#E7CB8A]" /> });
    }
    if (product.attributes?.breathable || product.category === 'Sports & Fitness') {
      tags.push({ label: 'Ultra Light', icon: <Feather className="w-2.5 h-2.5 text-[#F4DFA6]" /> });
    } else if (product.tags?.includes('winter') || product.occasions?.includes('travel')) {
      tags.push({ label: '-20°C', icon: <Thermometer className="w-2.5 h-2.5 text-[#93C5FD]" /> });
    } else if (product.material) {
      tags.push({ label: product.material.split(' ')[0], icon: <Sparkles className="w-2.5 h-2.5 text-[#D6B36A]" /> });
    }
    return tags.slice(0, 3);
  };

  const featureTags = getFeatureTags();

  // Why AURA picked this reasons
  const effectiveReasons = matchReasons && matchReasons.length > 0
    ? matchReasons
    : [
        isWaterproof ? 'Waterproof certified construction' : 'Matches requested aesthetic',
        'Comfortably within allocated budget',
        'In stock for immediate express dispatch'
      ];

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    if (onAddToCartAnimation) {
      onAddToCartAnimation(e, product);
    }
  };

  const isCardActive = isActive || index === 0;

  // Exact 3D Transforms from Specification
  const cardRotateX = coords.mouseY * -8;
  const cardRotateY = coords.mouseX * 10;
  const productTranslateX = coords.mouseX * 8;
  const productTranslateY = coords.mouseY * 6;
  const hudTranslateX = coords.mouseX * -3;
  const hudTranslateY = coords.mouseY * -2;
  const bgTranslateX = coords.mouseX * -2;
  const bgTranslateY = coords.mouseY * -2;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: (index % 5) * 0.04 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${cardRotateX}deg) rotateY(${cardRotateY}deg) scale3d(${isHovered ? 1.03 : 1}, ${isHovered ? 1.03 : 1}, 1)`,
        transition: 'transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
      className={`group relative flex flex-col rounded-2xl sm:rounded-3xl bg-[#0B0B0D]/90 backdrop-blur-xl border transition-all duration-300 overflow-hidden cursor-pointer transform-gpu preserve-3d ${
        isCardActive
          ? 'border-[#D6B36A] shadow-[0_0_25px_rgba(214,179,106,0.35)]'
          : 'border-[#D6B36A]/20 hover:border-[#D6B36A]/60 shadow-luxury-card hover:shadow-luxury-hover'
      }`}
      onClick={() => {
        if (onOpenStudio) onOpenStudio(product);
        else openQuickView(product);
      }}
    >
      {/* LAYER 1: Moving Gold Edge Highlight on Hover */}
      {isHovered && (
        <div className="absolute inset-0 rounded-2xl sm:rounded-3xl border border-[#F4DFA6]/60 shadow-[inset_0_0_15px_rgba(244,223,166,0.2)] pointer-events-none z-30" />
      )}

      {/* LAYER 2: Cursor-Following Radial Holographic Light */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none z-20 opacity-35 transition-opacity duration-200"
          style={{
            background: `radial-gradient(circle at ${coords.glareX}% ${coords.glareY}%, rgba(244, 223, 166, 0.45) 0%, transparent 40%)`
          }}
        />
      )}

      {/* LAYER 3: Match Score HUD (translateZ: 30px) */}
      <div
        style={{
          transform: `translateX(${hudTranslateX}px) translateY(${hudTranslateY}px) translateZ(30px)`,
          transition: 'transform 0.15s ease-out'
        }}
        className="absolute top-3.5 left-3.5 z-30 pointer-events-none"
      >
        <div className="font-mono leading-tight">
          <div className="text-sm sm:text-base font-extrabold text-[#F4DFA6] drop-shadow-[0_0_10px_rgba(244,223,166,0.85)] group-hover:scale-105 transition-transform">
            {score}%
          </div>
          <div className="text-[8px] font-bold text-[#9D8148] tracking-widest uppercase -mt-0.5">
            MATCH
          </div>
        </div>
      </div>

      {/* LAYER 4: Studio Compass Trigger */}
      <div className="absolute top-3.5 right-3.5 z-30 pointer-events-auto opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={e => {
            e.stopPropagation();
            if (onOpenStudio) onOpenStudio(product);
            else openQuickView(product);
          }}
          className="p-1.5 rounded-full bg-[#111113]/90 border border-[#D6B36A]/40 text-[#EFE9DD] hover:text-[#F4DFA6] hover:border-[#D6B36A] transition-all"
          title="Open Studio"
        >
          <Compass className="w-3.5 h-3.5 text-[#D6B36A]" />
        </button>
      </div>

      {/* LAYER 5 & 6: Hologram Stage, Emitter Base, Grid & Scanline */}
      <div className="relative aspect-[4/4.8] w-full overflow-hidden bg-[#050505] flex items-center justify-center p-4">
        
        {/* Background Perspective Grid (translates independently -2px) */}
        <div
          style={{
            transform: `translateX(${bgTranslateX}px) translateY(${bgTranslateY}px)`,
            opacity: isHovered ? 0.9 : 0.4
          }}
          className="absolute inset-0 bg-grid-pattern bg-[length:24px_24px] pointer-events-none transition-opacity duration-300"
        />

        {/* Floating Holographic Particles on Hover */}
        {isHovered && (
          <div className="absolute inset-0 pointer-events-none z-15 overflow-hidden">
            {CARD_PARTICLES.map(p => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: `${p.y}%`, x: `${p.x}%` }}
                animate={{
                  opacity: [0, 0.85, 0],
                  y: [`${p.y}%`, `${p.y - 30}%`],
                  x: [`${p.x}%`, `${p.x + (p.id % 2 === 0 ? 5 : -5)}%`]
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: 'easeOut'
                }}
                style={{
                  width: p.size,
                  height: p.size
                }}
                className="absolute rounded-full bg-[#F4DFA6] shadow-[0_0_6px_#F4DFA6]"
              />
            ))}
          </div>
        )}

        {/* Holographic Projection Light Cone */}
        <div className="hologram-light-cone" />

        {/* Concentric Elliptical Holographic Base Emitter Platform */}
        <div className="hologram-emitter-base">
          <div className="hologram-emitter-ring-inner" />
        </div>

        {/* Subtle Horizontal Animated Scanline on Hover */}
        {isHovered && (
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: '200%' }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-[#93C5FD]/15 to-transparent pointer-events-none z-25"
          />
        )}
        <div className="hologram-scanline" />

        {/* Levitating Product Image with True 3D Floating Depth (translateZ: 20px) */}
        <motion.div
          style={{
            transform: `translateX(${productTranslateX}px) translateY(${productTranslateY}px) translateZ(20px)`,
            transition: 'transform 0.16s ease-out'
          }}
          className="relative z-20 w-full h-full flex items-center justify-center pointer-events-none"
        >
          <img
            src={primaryImg}
            alt={product.name}
            className="max-h-[82%] max-w-[88%] object-contain object-center drop-shadow-[0_18px_30px_rgba(0,0,0,0.95)] transition-transform duration-500 group-hover:scale-105"
          />
        </motion.div>
      </div>

      {/* LAYER 7 & 8: Holographic Product Information Body & Hover Details */}
      <div className="p-3.5 sm:p-4 flex flex-col justify-between flex-1 bg-gradient-to-b from-[#0B0B0D] to-[#111113] border-t border-[#D6B36A]/15 font-mono relative z-20">
        <div>
          {/* Product Title */}
          <h4 className="text-xs sm:text-sm font-bold text-[#F7F4EE] group-hover:text-[#F4DFA6] transition-colors truncate mb-2 font-display">
            {product.name}
          </h4>

          {/* Feature Tags or Hover AI Match Reasons */}
          <div className="min-h-[26px] mb-2.5">
            {isHovered ? (
              <motion.div
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[9px] text-[#F4DFA6] flex flex-col gap-0.5"
              >
                <div className="text-[8px] font-bold text-[#9D8148] uppercase tracking-wider">
                  WHY AURA PICKED THIS
                </div>
                <div className="truncate text-[#EFE9DD]">
                  ✓ {effectiveReasons[0]}
                </div>
              </motion.div>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {featureTags.map((tag, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#151518] border border-[#D6B36A]/18 text-[9px] text-[#C8C2B5]"
                  >
                    {tag.icon}
                    <span>{tag.label}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Pricing, Stock Status & Holographic Add Button */}
        <div>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-sm sm:text-base font-extrabold text-[#F7F4EE] font-mono">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-[10px] text-[#9D8148] line-through font-mono">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            {discountVal > 0 && (
              <span className="text-[9px] font-bold text-[#F4DFA6] px-1.5 py-0.2 rounded bg-[#D6B36A]/15 border border-[#D6B36A]/30">
                {discountVal}% OFF
              </span>
            )}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#D6B36A]/12 text-[10px]">
            <span className="flex items-center gap-1.5 text-emerald-400 font-mono font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>In Stock</span>
            </span>

            {/* Small Holographic Add Button */}
            <button
              onClick={handleAddClick}
              className="relative group/btn w-7 h-7 rounded-full bg-[#111113] hover:bg-[#D6B36A] border border-[#D6B36A]/50 hover:border-[#D6B36A] text-[#F4DFA6] hover:text-[#050505] flex items-center justify-center transition-all shadow-sm hover:shadow-glow-gold pointer-events-auto"
              title="Add to Bag"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
