export interface SamplePrompt {
  id: string;
  label: string;
  category: string;
  prompt: string;
  badge?: string;
}

export const SUGGESTED_HERO_PROMPTS = [
  'Waterproof jacket for monsoon',
  'Running shoes under ₹5000',
  'Something stylish for a beach wedding',
  'Gift for someone who loves photography',
  'Winter clothes for Kashmir',
  'Travel backpack for laptop',
  'Minimal watch'
];

export const SAMPLE_PROMPTS: SamplePrompt[] = [
  {
    id: 'p1',
    label: 'Monsoon Rainwear',
    category: 'Monsoon',
    prompt: 'Waterproof jacket for monsoon with breathable storm hood and packable travel shell under ₹10,000.',
    badge: 'Trending Intent'
  },
  {
    id: 'p2',
    label: 'Beach Wedding Guest',
    category: 'Wedding',
    prompt: 'Something stylish for a beach wedding in light breathable linen or pastel tones, suitable for humid sea weather.',
    badge: 'Occasion'
  },
  {
    id: 'p3',
    label: 'Marathon & Running Shoes',
    category: 'Footwear',
    prompt: 'Running shoes under ₹5000 with high cushion response and durable traction for long walking.',
    badge: 'Best Value'
  },
  {
    id: 'p4',
    label: 'Travel Tech Pack',
    category: 'Travel',
    prompt: 'Travel backpack for laptop with 16-inch compartment, waterproof fabric, and cabin luggage pass-through.',
    badge: 'Travel'
  },
  {
    id: 'p5',
    label: 'Photography Gift',
    category: 'Gifts',
    prompt: 'Gift for someone who loves photography with carbon tripod, stabilizer gimbal, or quick-release camera strap.',
    badge: 'Curated Gift'
  },
  {
    id: 'p6',
    label: 'Kashmir Winter Trip',
    category: 'Winter',
    prompt: 'Winter clothes for Kashmir rated for sub-zero snow with heavy down parka and merino wool thermals.',
    badge: 'Alpine Cold'
  },
  {
    id: 'p7',
    label: 'Romantic Date Night',
    category: 'Evening',
    prompt: 'Something for a date night with elegant silk dress or velvet blazer and luxury sandalwood cologne.',
    badge: 'Night Out'
  },
  {
    id: 'p8',
    label: 'College Streetwear',
    category: 'Streetwear',
    prompt: 'College outfit under ₹3000 with heavyweight oversized hoodie, cargo joggers, and clean black sneakers.',
    badge: 'Budget Pick'
  },
  {
    id: 'p9',
    label: 'Home Office Ergonomics',
    category: 'Workplace',
    prompt: 'Home office setup with ergonomic 3D lumbar mesh chair, anti-glare monitor light bar, and leather desk pad.',
    badge: 'Productivity'
  },
  {
    id: 'p10',
    label: 'Minimalist Watch',
    category: 'Lifestyle',
    prompt: 'Minimal watch with clean bauhaus sapphire dial and Italian calfskin leather strap.',
    badge: 'Timeless'
  }
];

export const QUICK_CATEGORY_CHIPS = [
  { label: 'Monsoon Shells', tag: 'Outdoor', query: 'waterproof jacket for monsoon' },
  { label: 'Beach Wedding', tag: 'Fashion', query: 'something stylish for a beach wedding' },
  { label: 'Running Shoes', tag: 'Footwear', query: 'running shoes under ₹5000' },
  { label: 'Travel Packs', tag: 'Bags', query: 'travel backpack for laptop' },
  { label: 'Photography Gifts', tag: 'Electronics', query: 'gift for someone who loves photography' },
  { label: 'Winter Gear', tag: 'Outdoor', query: 'winter clothes for Kashmir' },
  { label: 'Date Night', tag: 'Fashion', query: 'something for a date night' },
  { label: 'College Streetwear', tag: 'Fashion', query: 'college outfit under ₹3000' },
  { label: 'Home Office', tag: 'Home', query: 'home office setup' },
  { label: 'Minimal Watches', tag: 'Lifestyle', query: 'minimal watch' },
  { label: 'Gaming Battlestation', tag: 'Gaming', query: 'gaming accessories' },
  { label: 'Skincare Barrier', tag: 'Beauty', query: 'skincare products' }
];

