import React from 'react';
import { Globe } from 'lucide-react';
import { WorldCard, ThematicWorld } from './WorldCard';
import { useShop } from '../../context/ShopContext';

export const THEMATIC_WORLDS: ThematicWorld[] = [
  {
    id: 'world-monsoon',
    name: 'Monsoon StormShield Expedition',
    tagline: 'HYDROSTATIC 20,000MM PROTECTION',
    description: 'Technical waterproof shells, sealed taped seams, and packable storm apparel built for severe monsoon precipitation.',
    image: 'https://images.unsplash.com/photo-1519058082700-08a0b56da9b4?auto=format&fit=crop&w=1200&q=80',
    query: 'waterproof jacket for monsoon',
    category: 'Travel & Outdoor',
    itemCount: 275,
    badge: 'Weatherproof',
    accent: 'gold'
  },
  {
    id: 'world-wedding',
    name: 'Amalfi Coast Wedding & Linen',
    tagline: 'MEDITERRANEAN RESORT TAILORING',
    description: 'Breathable pure Normandy linen blazers, pastel silk slip dresses, and relaxed loafers tailored for humid coastal ceremonies.',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=80',
    query: 'something stylish for a beach wedding',
    category: 'Fashion',
    itemCount: 256,
    badge: 'Occasion Luxury',
    accent: 'gold'
  },
  {
    id: 'world-kashmir',
    name: 'Alpine Kashmir Sub-Zero Thermal',
    tagline: '800-FILL EXPEDITION DOWN & CASHMERE',
    description: 'Ultra-warm insulated down parkas, Mongolian cashmere roll-necks, and storm boots certified for sub-zero Himalayan snow.',
    image: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?auto=format&fit=crop&w=1200&q=80',
    query: 'winter clothes for Kashmir',
    category: 'Travel & Outdoor',
    itemCount: 299,
    badge: 'Alpine Thermal',
    accent: 'gold'
  },
  {
    id: 'world-gaming',
    name: 'Cyber Battlestation & Pro Esports',
    tagline: 'PRECISION CNC & OPTICAL SWITCHES',
    description: 'Custom mechanical keyboards, lightweight 8000Hz gaming mice, and ergonomic studio seating for competitive performance.',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
    query: 'gaming accessories',
    category: 'Gaming',
    itemCount: 384,
    badge: 'Esports Precision',
    accent: 'gold'
  },
  {
    id: 'world-watches',
    name: 'Bauhaus Horology & Titanium',
    tagline: 'DOUBLE-DOMED SAPPHIRE & CALFSKIN',
    description: 'Understated analog automatic timepieces with surgical 316L stainless steel cases and Italian calfskin leather straps.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
    query: 'minimal watch',
    category: 'Lifestyle',
    itemCount: 367,
    badge: 'Horology',
    accent: 'gold'
  },
  {
    id: 'world-office',
    name: 'Executive Ergonomic Workplace',
    tagline: '3D LUMBAR SUPPORT & AMBIENT LIGHT',
    description: 'Ergonomic breathable mesh executive chairs, anti-glare monitor light bars, and Italian leather desk pads for peak focus.',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
    query: 'home office setup',
    category: 'Home',
    itemCount: 420,
    badge: 'Productivity',
    accent: 'gold'
  },
  {
    id: 'world-running',
    name: 'Marathon Cushion & Carbon Runners',
    tagline: 'HIGH-REBOUND SUPERCRITICAL FOAM',
    description: 'Carbon-plated performance running shoes and all-day walking sneakers engineered for optimal energy return and foot comfort.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
    query: 'running shoes under ₹5000',
    category: 'Footwear',
    itemCount: 182,
    badge: 'Performance',
    accent: 'gold'
  },
  {
    id: 'world-skincare',
    name: 'Clean Botanical Skincare Barrier',
    tagline: 'MULTI-MOLECULAR HYALURONIC & PEPTIDES',
    description: 'Clinical grade hydrating serums, ceramide barrier restorative creams, and non-nano mineral sunscreens for radiant daily protection.',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80',
    query: 'skincare products',
    category: 'Beauty & Grooming',
    itemCount: 64,
    badge: 'Dermatology',
    accent: 'gold'
  }
];

interface ExploreWorldsProps {
  onEnterWorld?: (query: string) => void;
}

export const ExploreWorlds: React.FC<ExploreWorldsProps> = ({ onEnterWorld }) => {
  const { applyNaturalLanguageSearch } = useShop();

  const handleEnter = (world: ThematicWorld) => {
    if (onEnterWorld) {
      onEnterWorld(world.query);
    } else {
      applyNaturalLanguageSearch(world.query);
    }
  };

  return (
    <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 text-left">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D6B36A]/10 border border-[#D6B36A]/30 text-xs font-mono text-[#F4DFA6] font-bold uppercase tracking-wider mb-2.5">
            <Globe className="w-3.5 h-3.5 text-[#D6B36A]" />
            <span>THEMATIC DISCOVERY PORTALS</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#F7F4EE] font-display">
            Explore Curated Worlds
          </h2>
          <p className="text-xs sm:text-sm text-[#9E988C] font-mono mt-1">
            Immerse into specialized aesthetic domains and engineered product environments.
          </p>
        </div>

        <div className="text-xs font-mono text-[#9D8148]">
          8 WORLDS &bull; 1,168 CATALOG PIECES
        </div>
      </div>

      {/* Worlds Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {THEMATIC_WORLDS.map((world, idx) => (
          <WorldCard
            key={world.id}
            world={world}
            index={idx}
            onEnterWorld={handleEnter}
          />
        ))}
      </div>
    </section>
  );
};
