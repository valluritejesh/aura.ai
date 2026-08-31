import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface FlyingParticle {
  id: string;
  startX: number;
  startY: number;
  image: string;
}

interface FlyingCartAnimationProps {
  particle: FlyingParticle | null;
  onComplete: () => void;
}

export const FlyingCartAnimation: React.FC<FlyingCartAnimationProps> = ({
  particle,
  onComplete
}) => {
  useEffect(() => {
    if (particle) {
      const timer = setTimeout(() => {
        onComplete();
      }, 750);
      return () => clearTimeout(timer);
    }
  }, [particle, onComplete]);

  if (!particle) return null;

  const targetX = typeof window !== 'undefined' ? window.innerWidth - 70 : 1200;
  const targetY = 32;

  return (
    <AnimatePresence>
      <motion.div
        key={particle.id}
        initial={{
          position: 'fixed',
          left: particle.startX - 24,
          top: particle.startY - 24,
          width: 48,
          height: 48,
          opacity: 1,
          scale: 1,
          zIndex: 9999,
          pointerEvents: 'none'
        }}
        animate={{
          left: targetX,
          top: targetY,
          width: 20,
          height: 20,
          opacity: [1, 0.9, 0],
          scale: [1, 1.2, 0.3],
          rotate: [0, 180, 360]
        }}
        transition={{
          duration: 0.75,
          ease: [0.2, 0.8, 0.2, 1]
        }}
        className="rounded-xl overflow-hidden border-2 border-[#D6B36A] shadow-glow-gold bg-[#050505]"
      >
        <img
          src={particle.image}
          alt="Adding item"
          className="w-full h-full object-cover"
        />
      </motion.div>
    </AnimatePresence>
  );
};
