export interface SamplePrompt {
  id: string;
  label: string;
  category: string;
  prompt: string;
  badge?: string;
}

export const SUGGESTED_HERO_PROMPTS = [
  'Build me a weekend outfit',
  'Find a gift under ₹5,000',
  'Something stylish for a beach wedding',
  'Upgrade my everyday sneakers'
];

export const SAMPLE_PROMPTS: SamplePrompt[] = [
  {
    id: 'p1',
    label: 'Coastal Wedding Suit',
    category: 'Wedding',
    prompt: 'I need something waterproof but stylish for a coastal wedding under ₹8,000, preferably blue, size M.',
    badge: 'Trending Intent'
  },
  {
    id: 'p2',
    label: 'Weekend Resort Outfit',
    category: 'Weekend',
    prompt: 'Build me a weekend outfit with breathable pure linen shirts and casual loafers under ₹6,000.',
    badge: 'Curated'
  },
  {
    id: 'p3',
    label: 'Gift Under ₹5,000',
    category: 'Gifts',
    prompt: 'Find a gift under ₹5,000 with premium leather accessories or waterproof travel gear.',
    badge: 'Popular'
  },
  {
    id: 'p4',
    label: 'Beach Wedding Guest',
    category: 'Wedding',
    prompt: 'Something stylish for a beach wedding in light blue or beige that handles humid sea weather.',
    badge: 'Occasion'
  },
  {
    id: 'p5',
    label: 'Everyday Sneakers Upgrade',
    category: 'Footwear',
    prompt: 'Upgrade my everyday sneakers to high-cushion responsive running shoes size UK 9 under ₹8,000.',
    badge: 'Performance'
  }
];

export const QUICK_CATEGORY_CHIPS = [
  { label: 'Fashion', tag: 'Outerwear', query: 'waterproof stylish blazers and tailored jackets' },
  { label: 'Travel', tag: 'Accessories', query: 'weatherproof durable travel luggage and bags' },
  { label: 'Fitness', tag: 'Apparel', query: 'high performance training apparel and gym shirts' },
  { label: 'Watches', tag: 'Accessories', query: 'automatic sapphire titanium dive watches' },
  { label: 'Shoes', tag: 'Footwear', query: 'waterproof Italian derbies and carbon running sneakers' },
  { label: 'Accessories', tag: 'Accessories', query: 'heavy waxed canvas duffels and leather goods' }
];
