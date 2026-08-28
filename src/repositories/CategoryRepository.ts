import { Category } from '../types/product';
import { MOCK_PRODUCTS_CATALOG } from '../data/mockProductCatalog';

export interface ICategoryRepository {
  getAll(): Promise<Category[]>;
  getById(id: string): Promise<Category | null>;
  getProductCountByCategory(category: string): Promise<number>;
}

export class MockCategoryRepository implements ICategoryRepository {
  private baseCategories: Omit<Category, 'productCount'>[] = [
    {
      id: 'fashion',
      name: 'Fashion',
      tag: 'Fashion',
      description: 'Luxe waterproof blazers, Italian linens, and tailored suits.',
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=80',
      featured: true,
      subcategories: ['Jackets', 'Shirts', 'Dresses', 'T-Shirts', 'Formal Wear']
    },
    {
      id: 'travel',
      name: 'Travel',
      tag: 'Travel',
      description: 'Waterproof waxed duffels, polycarbonate luggage & packs.',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
      featured: true,
      subcategories: ['Backpacks', 'Suitcases', 'Travel Organizers']
    },
    {
      id: 'fitness',
      name: 'Fitness',
      tag: 'Fitness',
      description: 'Pro seamless compression, yoga gear & recovery equipment.',
      image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=900&q=80',
      featured: true,
      subcategories: ['Gym Wear', 'Sports Equipment', 'Fitness Accessories']
    },
    {
      id: 'watches',
      name: 'Watches',
      tag: 'Watches',
      description: 'Automatic titanium GMTs, sapphire chronographs & smart tech.',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
      featured: true,
      subcategories: ['Smart Watches', 'Analog Watches', 'Sports Watches']
    },
    {
      id: 'shoes',
      name: 'Shoes',
      tag: 'Shoes',
      description: 'Handcrafted waterproof derbies, carbon racers & court sneakers.',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
      featured: true,
      subcategories: ['Running', 'Sneakers', 'Formal', 'Casual', 'Outdoor']
    },
    {
      id: 'accessories',
      name: 'Accessories',
      tag: 'Accessories',
      description: 'Bridle leather wallets, titanium polarized shades & cufflinks.',
      image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=900&q=80',
      featured: true,
      subcategories: ['Bags', 'Wallets', 'Sunglasses', 'Belts', 'Jewelry']
    }
  ];

  async getProductCountByCategory(category: string): Promise<number> {
    const norm = category.toLowerCase().trim();
    return MOCK_PRODUCTS_CATALOG.filter(
      p => p.category.toLowerCase() === norm || (p.tags && p.tags.some(t => t.toLowerCase() === norm))
    ).length;
  }

  async getAll(): Promise<Category[]> {
    return Promise.all(
      this.baseCategories.map(async cat => {
        const count = await this.getProductCountByCategory(cat.tag);
        return {
          ...cat,
          productCount: count
        };
      })
    );
  }

  async getById(id: string): Promise<Category | null> {
    const all = await this.getAll();
    const found = all.find(c => c.id.toLowerCase() === id.toLowerCase() || c.name.toLowerCase() === id.toLowerCase());
    return found ? { ...found } : null;
  }
}

export const categoryRepository = new MockCategoryRepository();
