import React, { useState, useRef } from 'react';
import { RotateCw, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { Product } from '../../types';

interface ProductViewer360Props {
  product: Product;
  selectedColor?: string;
  selectedMaterial?: string;
  className?: string;
}

export const ProductViewer360: React.FC<ProductViewer360Props> = ({
  product,
  className = ''
}) => {
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isZoomed] = useState(false);
  const [activeLighting, setActiveLighting] = useState<'gold' | 'ambient' | 'dark'>('gold');
  const [activeAngleIndex, setActiveAngleIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef(0);
  const startAngle = useRef(0);

  const images = product.images && product.images.length > 0 ? product.images : [product.thumbnail];
  const currentImage = images[activeAngleIndex % images.length] || product.thumbnail;

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartX.current = e.clientX;
    startAngle.current = rotationAngle;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartX.current;
    const newAngle = (startAngle.current + Math.round(deltaX * 0.75)) % 360;
    const normalizedAngle = newAngle < 0 ? newAngle + 360 : newAngle;
    setRotationAngle(normalizedAngle);

    if (images.length > 1) {
      const partition = 360 / images.length;
      const index = Math.floor(normalizedAngle / partition) % images.length;
      setActiveAngleIndex(index);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const getLightingGlow = () => {
    if (activeLighting === 'gold') return 'radial-gradient(circle at center, rgba(214,179,106,0.18) 0%, transparent 65%)';
    if (activeLighting === 'ambient') return 'radial-gradient(circle at center, rgba(244,223,166,0.22) 0%, transparent 65%)';
    return 'radial-gradient(circle at center, rgba(255,255,255,0.06) 0%, transparent 65%)';
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className={`relative flex flex-col items-center justify-center p-4 sm:p-8 rounded-3xl bg-[#0B0B0D]/90 border border-[#D6B36A]/20 shadow-luxury-card overflow-hidden select-none ${className}`}
    >
      {/* Background Studio Light Rig */}
      <div
        className="absolute inset-0 transition-all duration-700 pointer-events-none"
        style={{ background: getLightingGlow() }}
      />

      {/* Top Turntable HUD Status in Luxury Glass */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#050505]/90 border border-[#D6B36A]/25 text-[10px] font-mono text-[#EFE9DD] shadow-sm">
          <RotateCw className={`w-3 h-3 text-[#D6B36A] ${isDragging ? 'animate-spin' : ''}`} />
          <span>360° PRECISION TURNTABLE</span>
          <span className="text-[#F4DFA6] font-bold">({rotationAngle}°)</span>
        </div>

        {/* Lighting Switcher */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#050505]/90 border border-[#D6B36A]/20 text-[10px] font-mono">
          <button
            onClick={() => setActiveLighting('gold')}
            className={`px-2.5 py-0.5 rounded-lg transition-all ${
              activeLighting === 'gold' ? 'bg-[#D6B36A] text-[#050505] font-extrabold shadow-glow-gold' : 'text-[#9D8148] hover:text-[#F7F4EE]'
            }`}
            title="Runway Champagne Gold"
          >
            GOLD
          </button>
          <button
            onClick={() => setActiveLighting('ambient')}
            className={`px-2.5 py-0.5 rounded-lg transition-all ${
              activeLighting === 'ambient' ? 'bg-[#D6B36A] text-[#050505] font-extrabold shadow-glow-gold' : 'text-[#9D8148] hover:text-[#F7F4EE]'
            }`}
            title="Warm Ivory Light"
          >
            AMBIENT
          </button>
          <button
            onClick={() => setActiveLighting('dark')}
            className={`px-2.5 py-0.5 rounded-lg transition-all ${
              activeLighting === 'dark' ? 'bg-[#D6B36A] text-[#050505] font-extrabold shadow-glow-gold' : 'text-[#9D8148] hover:text-[#F7F4EE]'
            }`}
            title="Obsidian Dark Studio"
          >
            DARK
          </button>
        </div>
      </div>

      {/* Main 3D Turntable Platform & Product Stage */}
      <div
        onMouseDown={handleMouseDown}
        className={`relative aspect-[4/5] sm:aspect-square w-full max-w-lg flex items-center justify-center cursor-grab ${
          isDragging ? 'cursor-grabbing scale-[1.02]' : ''
        } transition-transform duration-200`}
      >
        {/* Luxury Gold Turntable Floor Ring (3D Ellipse) */}
        <div className="absolute -bottom-6 w-3/4 h-24 rounded-[100%] border border-[#D6B36A]/35 shadow-glow-gold pointer-events-none transform rotateX(75deg)" />
        <div className="absolute -bottom-10 w-full h-32 rounded-[100%] border border-[#D6B36A]/15 pointer-events-none transform rotateX(75deg)" />

        {/* Central Product Image with smooth 3D damping */}
        <motion.div
          animate={{
            scale: isZoomed ? 1.45 : 1,
            rotateY: (rotationAngle % 20) - 10
          }}
          transition={{ type: 'spring', damping: 20, stiffness: 120 }}
          className="relative z-10 w-full h-full flex items-center justify-center p-4"
        >
          <img
            src={currentImage}
            alt={product.name}
            className="max-h-full max-w-full object-contain filter drop-shadow-[0_25px_35px_rgba(0,0,0,0.85)] pointer-events-none"
          />
        </motion.div>
      </div>

      {/* Bottom Angle Controls */}
      <div className="mt-4 flex items-center gap-2 text-xs font-mono text-[#9D8148] z-20">
        <Sparkles className="w-3.5 h-3.5 text-[#D6B36A]" />
        <span>DRAG HORIZONTALLY TO ROTATE 360°</span>
      </div>
    </div>
  );
};
