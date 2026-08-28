import React, { useRef, useState, useEffect } from 'react';
import { CategoryItem } from '../../data/categories';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface CategoryCard3DProps {
  category: CategoryItem;
  index: number;
  onSelect: (tag: string, name: string) => void;
}

export const CategoryCard3D: React.FC<CategoryCard3DProps> = ({
  category,
  index,
  onSelect
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  // Mouse tilt angles and normalized coordinates (-1 to 1)
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glareX, setGlareX] = useState(50);
  const [glareY, setGlareY] = useState(50);
  const [isHovered, setIsHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const isShoes = category.name.toLowerCase() === 'shoes';

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate mouse position relative to card center (-1 to 1)
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;

    // Maximum tilt angles in degrees (subtle, luxury feel)
    const maxRotateX = isShoes ? 14 : 10;
    const maxRotateY = isShoes ? 16 : 12;

    // Invert mouseY for natural tactile tilt
    const newRotateX = -mouseY * maxRotateX * 2;
    const newRotateY = mouseX * maxRotateY * 2;

    setRotateX(newRotateX);
    setRotateY(newRotateY);

    // Glare coordinates (0% to 100%)
    setGlareX(((e.clientX - rect.left) / width) * 100);
    setGlareY(((e.clientY - rect.top) / height) * 100);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Smoothly return to neutral
    setRotateX(0);
    setRotateY(0);
    setGlareX(50);
    setGlareY(50);
  };

  // 3D transform strings
  const cardTransform = isHovered && !prefersReducedMotion
    ? `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(${isShoes ? '24px' : '16px'}) scale3d(${isShoes ? '1.04' : '1.025'}, ${isShoes ? '1.04' : '1.025'}, ${isShoes ? '1.04' : '1.025'})`
    : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale3d(1, 1, 1)';

  // Product foreground translation offset (independent 3D parallax)
  const productTranslateX = isHovered && !prefersReducedMotion ? (rotateY * (isShoes ? 1.8 : 1.2)).toFixed(2) : '0';
  const productTranslateY = isHovered && !prefersReducedMotion ? (-rotateX * (isShoes ? 1.8 : 1.2)).toFixed(2) : '0';
  const productTranslateZ = isShoes ? '75px' : '50px';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="w-full h-80 sm:h-96"
      style={{ perspective: '1000px' }}
    >
      <div
        ref={cardRef}
        onClick={() => onSelect(category.tag, category.name)}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: cardTransform,
          transformStyle: 'preserve-3d',
          transition: isHovered
            ? 'transform 0.12s ease-out, border-color 0.3s ease, box-shadow 0.3s ease'
            : 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease, box-shadow 0.4s ease',
        }}
        className={`group relative w-full h-full rounded-3xl overflow-hidden cursor-pointer select-none bg-slate-950 border transition-all duration-300 ${
          isShoes
            ? isHovered
              ? 'border-indigo-400/80 shadow-2xl shadow-indigo-500/25 ring-1 ring-cyan-400/50'
              : 'border-slate-800/90 shadow-xl'
            : isHovered
            ? 'border-indigo-500/60 shadow-2xl shadow-indigo-500/20'
            : 'border-slate-800/80 shadow-lg'
        }`}
      >
        {/* Layer 0: Background Ambient Gradient & Subtle Parallax */}
        <div
          className="absolute inset-0 bg-slate-950 transition-transform duration-500"
          style={{
            transform: 'translateZ(0px)',
          }}
        />

        {/* Layer 1: Background Image with Depth Scaling */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            transform: `translateZ(${isShoes ? '15px' : '10px'}) scale(${isHovered ? '1.08' : '1'})`,
            transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover object-center filter brightness-[0.92] contrast-[1.04]"
            loading="lazy"
          />

          {/* Deep Cinematic Vignette & Gradient Overlay */}
          <div
            className={`absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent transition-opacity duration-300 ${
              isHovered ? 'opacity-85' : 'opacity-90'
            }`}
          />
        </div>

        {/* Layer 2: Showcase Foreground Product Floating Element (Responsive 3D Parallax) */}
        <div
          className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden"
          style={{
            transform: `translate3d(${productTranslateX}px, ${productTranslateY}px, ${productTranslateZ}) scale(${isHovered ? (isShoes ? '1.12' : '1.06') : '1'})`,
            transformStyle: 'preserve-3d',
            transition: isHovered
              ? 'transform 0.12s ease-out'
              : 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Subtle ambient drop shadow beneath the floating product focal point */}
          <div
            className={`absolute w-3/4 h-3/4 rounded-full bg-gradient-radial from-indigo-500/20 via-cyan-500/10 to-transparent blur-2xl transition-opacity duration-500 ${
              isHovered ? (isShoes ? 'opacity-100 scale-125' : 'opacity-70') : 'opacity-0'
            }`}
          />
        </div>

        {/* Layer 3: Dynamic Specular Glare Reflection Layer */}
        {!prefersReducedMotion && (
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300 rounded-3xl"
            style={{
              opacity: isHovered ? (isShoes ? 0.35 : 0.25) : 0,
              background: `radial-gradient(circle 320px at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.4) 0%, rgba(99, 102, 241, 0.15) 45%, transparent 70%)`,
              mixBlendMode: 'overlay',
              transform: 'translateZ(30px)',
            }}
          />
        )}

        {/* Layer 4: Content Layer in 3D Space (Badges, Titles, Arrow) */}
        <div
          className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-between pointer-events-none"
          style={{
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Top Row: Category Piece Counter Badge & Showcase Flag */}
          <div
            className="flex items-center justify-between"
            style={{
              transform: 'translateZ(35px)',
              transition: 'transform 0.4s ease',
            }}
          >
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold backdrop-blur-md transition-all ${
                isShoes
                  ? 'bg-cyan-950/90 text-cyan-300 border border-cyan-500/40 shadow-glow-cyan'
                  : 'bg-slate-950/80 text-slate-300 border border-white/10'
              }`}
            >
              {isShoes && <Sparkles className="w-3 h-3 text-cyan-400 animate-pulse" />}
              <span>{category.itemCount}+ Pieces</span>
            </span>

            {isShoes && (
              <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-gradient-to-r from-indigo-500/30 to-purple-500/30 text-indigo-200 border border-indigo-500/40 backdrop-blur-md">
                3D Showcase
              </span>
            )}
          </div>

          {/* Bottom Row: Category Name, Description & Circular Arrow Button */}
          <div
            className="space-y-3"
            style={{
              transform: `translateZ(${isShoes ? '55px' : '45px'}) translateY(${isHovered ? '-4px' : '0px'})`,
              transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <div>
              <h3
                className={`text-xl sm:text-2xl font-black font-display tracking-tight transition-colors duration-300 ${
                  isHovered ? 'text-white' : 'text-slate-100'
                } ${isShoes && isHovered ? 'ai-gradient-text' : ''}`}
              >
                {category.name}
              </h3>
              <p className="text-xs text-slate-300/90 font-light line-clamp-2 mt-1 leading-relaxed">
                {category.description}
              </p>
            </div>

            {/* Circular Arrow Button */}
            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] font-semibold text-indigo-300 group-hover:text-cyan-300 transition-colors flex items-center gap-1">
                <span>Explore Catalog</span>
              </span>

              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isHovered
                    ? 'bg-white text-black scale-110 shadow-lg shadow-white/20'
                    : 'bg-white/10 text-white border border-white/20'
                }`}
                style={{
                  transform: `translateZ(20px) rotate(${isHovered ? '45deg' : '0deg'})`,
                  transition: 'transform 0.35s ease, background-color 0.3s ease, color 0.3s ease',
                }}
              >
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
