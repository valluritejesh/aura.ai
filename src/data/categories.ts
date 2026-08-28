export interface CategoryItem {
  id: string;
  name: string;
  itemCount: number;
  image: string;
  description: string;
  tag: string;
}

export const TRENDING_CATEGORIES: CategoryItem[] = [
  {
    id: 'cat-fashion',
    name: 'Fashion',
    itemCount: 48,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=80',
    description: 'HydroShield blazers, Italian linen suits, and structured outerwear',
    tag: 'Outerwear'
  },
  {
    id: 'cat-travel',
    name: 'Travel',
    itemCount: 26,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
    description: 'Waxed canvas luggage, packable storm parkas, and modular bags',
    tag: 'Accessories'
  },
  {
    id: 'cat-fitness',
    name: 'Fitness',
    itemCount: 34,
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=900&q=80',
    description: 'Silver-ion activewear, thermal compression, and seamless tees',
    tag: 'Apparel'
  },
  {
    id: 'cat-watches',
    name: 'Watches',
    itemCount: 16,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
    description: 'Grade 5 titanium GMT automatics and sapphire dive timepieces',
    tag: 'Accessories'
  },
  {
    id: 'cat-shoes',
    name: 'Shoes',
    itemCount: 22,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    description: 'Carbon-plate racers and waterproof calfskin Italian derbies',
    tag: 'Footwear'
  },
  {
    id: 'cat-accessories',
    name: 'Accessories',
    itemCount: 30,
    image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=900&q=80',
    description: 'Handcrafted bridle leather goods, polarized eyewear & EDC gear',
    tag: 'Accessories'
  }
];
