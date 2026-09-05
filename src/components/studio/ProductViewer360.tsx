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

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className={`clean-card relative flex flex-col items-center justify-center p-6 sm:p-10 bg-white overflow-hidden select-none cursor-grab active:cursor-grabbing ${className}`}
    >
      {/* Top Turntable Status */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-xs font-semibold text-slate-700 shadow-2xs">
          <RotateCw className={`w-3.5 h-3.5 text-purple-600 ${isDragging ? 'animate-spin' : ''}`} />
          <span>360° Studio Turntable</span>
          <span className="text-purple-600 font-bold">({rotationAngle}°)</span>
        </div>

        <span className="text-[11px] font-medium text-slate-400">
          Drag horizontally to rotate
        </span>
      </div>

      {/* Main Interactive Product Image */}
      <div
        onMouseDown={handleMouseDown}
        className="relative w-full aspect-square max-h-[380px] flex items-center justify-center py-6 mt-6"
      >
        {/* Pedestal Surface */}
        <div className="absolute bottom-4 w-4/5 h-12 bg-radial from-slate-200/80 via-slate-100/40 to-transparent rounded-full blur-md pointer-events-none" />

        <motion.img
          key={currentImage}
          src={currentImage}
          alt={product.name}
          initial={{ opacity: 0.9 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.15 }}
          className="max-h-full max-w-[85%] object-contain drop-shadow-md pointer-events-none"
          style={{
            transform: `perspective(800px) rotateY(${((rotationAngle % 360) - 180) * 0.1}deg)`
          }}
        />
      </div>

      {/* Drag Instruction Cue */}
      <div className="mt-2 text-center text-xs text-slate-400 font-medium flex items-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5 text-purple-500" />
        <span>Click and drag across to inspect 360 angles</span>
      </div>
    </div>
  );
};
