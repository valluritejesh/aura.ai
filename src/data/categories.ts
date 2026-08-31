import { Category } from '../types/product';

export interface CategoryItem extends Category {
  itemCount: number;
}

export const TRENDING_CATEGORIES: CategoryItem[] = [
  {
    "id": "cat-fashion",
    "name": "Fashion",
    "tag": "Apparel",
    "description": "Bespoke tailoring, breathable resort wear, weatherproof parkas, and designer knitwear.",
    "image": "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1000&q=80",
    "featured": true,
    "productCount": 128,
    "itemCount": 128,
    "subcategories": [
      "Men's Suits & Blazers",
      "Women's Designer Dresses",
      "Luxury Knitwear & Sweaters",
      "Casual Shirts & Polos",
      "Winter Coats & Down Parkas",
      "High-End Streetwear & Hoodies",
      "Ethnic & Festive Wear",
      "Tailored Trousers & Chinos"
    ]
  },
  {
    "id": "cat-footwear",
    "name": "Footwear",
    "tag": "Footwear",
    "description": "Carbon-plate marathon racers, Italian calfskin derbies, waterproof boots, and cushioned walking sneakers.",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80",
    "featured": true,
    "productCount": 96,
    "itemCount": 96,
    "subcategories": [
      "Running & Performance Shoes",
      "Luxury Dress Shoes & Derbies",
      "Casual & Lifestyle Sneakers",
      "Comfort Walking Shoes",
      "Loafers & Slip-ons",
      "Leather Chelsea & Ankle Boots"
    ]
  },
  {
    "id": "cat-bags-accessories",
    "name": "Bags & Accessories",
    "tag": "Accessories",
    "description": "Weatherproof tech backpacks, vegetable-tanned leather goods, polarized eyewear, and travel organizers.",
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80",
    "featured": true,
    "productCount": 128,
    "itemCount": 128,
    "subcategories": [
      "Travel & Tech Backpacks",
      "Duffle & Weekender Bags",
      "Luxury Leather Wallets & Cardholders",
      "Polarized Sunglasses & Eyewear",
      "Messenger & Crossbody Bags",
      "Silk Ties & Pocket Squares",
      "Premium Leather Belts",
      "Tech Organizers & Cable Pouches"
    ]
  },
  {
    "id": "cat-electronics",
    "name": "Electronics",
    "tag": "Electronics",
    "description": "Active noise-cancelling headphones, high-fidelity wireless audio, creator photography gear, and smart home office peripherals.",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80",
    "featured": true,
    "productCount": 128,
    "itemCount": 128,
    "subcategories": [
      "Active Noise-Cancelling Headphones",
      "Photography Accessories & Gimbal Stands",
      "True Wireless Earbuds",
      "Monitor Light Bars & Desk Lighting",
      "Audiophile In-Ear Monitors",
      "Smartwatches & Fitness Bands",
      "Portable Hi-Fi Bluetooth Speakers",
      "Desk USB-C GaN Docks & Power Stations"
    ]
  },
  {
    "id": "cat-travel-outdoor",
    "name": "Travel & Outdoor",
    "tag": "Outdoor",
    "description": "Monsoon rain shells, hardshell luggage, packable down parkas, and alpine hydration packs.",
    "image": "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=1000&q=80",
    "featured": true,
    "productCount": 128,
    "itemCount": 128,
    "subcategories": [
      "Waterproof Rain & Monsoon Jackets",
      "Hardshell Cabin Luggage",
      "Compact Travel Organizers & Adapters",
      "Weatherproof Travel Duffels",
      "Hiking Packs & Hydration",
      "Insulated Down Parkas & Thermal Layers",
      "Packable Storm Umbrellas",
      "Camping & Trekking Shelters"
    ]
  },
  {
    "id": "cat-sports-fitness",
    "name": "Sports & Fitness",
    "tag": "Fitness",
    "description": "Silver-ion activewear, compression gear, high-density yoga mats, and recovery tools.",
    "image": "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=1000&q=80",
    "featured": true,
    "productCount": 112,
    "itemCount": 112,
    "subcategories": [
      "Performance Training Tees & Tanks",
      "Gym Shorts & Compression Tights",
      "Recovery Foam Rollers & Massage Guns",
      "Yoga & Pilates Cork Mats",
      "Resistance Gear & Mobility Bands",
      "Workout Duffels & Stainless Shakers",
      "Weightlifting Belts & Wrist Wraps"
    ]
  },
  {
    "id": "cat-home",
    "name": "Home",
    "tag": "Home",
    "description": "Ergonomic mesh chairs, precision pour-over coffee gear, organic linen bedding, and minimal desk accessories.",
    "image": "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1000&q=80",
    "featured": true,
    "productCount": 128,
    "itemCount": 128,
    "subcategories": [
      "Ergonomic Mesh Office Chairs",
      "Desk Organizers & Leather Mats",
      "Precision Coffee Gear",
      "Luxury Bedding & French Linen",
      "Scented Candles & Aromatherapy",
      "Ambient Table Lamps & Architectural Lighting",
      "Minimalist Silent Wall Clocks",
      "Artisan Ceramic Drinkware"
    ]
  },
  {
    "id": "cat-beauty-grooming",
    "name": "Beauty & Grooming",
    "tag": "Grooming",
    "description": "Multi-molecular hyaluronic serums, broad-spectrum SPF 50+ shields, botanical retinol, and artisanal niche perfumes.",
    "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1000&q=80",
    "featured": true,
    "productCount": 112,
    "itemCount": 112,
    "subcategories": [
      "Hydrating & Brightening Serums",
      "SPF 50+ Sunscreens & Shields",
      "Luxury Eau de Parfum & Colognes",
      "Restorative Night Creams & Ceramides",
      "Gentle Botanical Foaming Cleansers",
      "Beard Care & Precision Shaving Kits",
      "Hair Styling Clays & Scalp Treatments"
    ]
  },
  {
    "id": "cat-gaming",
    "name": "Gaming",
    "tag": "Gaming",
    "description": "Hall effect magnetic keyboards, sub-45g wireless esports mice, spatial audio headsets, and ergonomic battle stations.",
    "image": "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80",
    "featured": true,
    "productCount": 112,
    "itemCount": 112,
    "subcategories": [
      "Ultra-Light Wireless Gaming Mice",
      "Custom Mechanical RGB Keyboards",
      "Pro Esports Headsets",
      "Ergonomic Gaming Chairs",
      "XXL Precision Desk Mats",
      "Studio Streaming Microphones & Arms",
      "Controller Docks & Stands"
    ]
  },
  {
    "id": "cat-lifestyle",
    "name": "Lifestyle",
    "tag": "Lifestyle",
    "description": "Bauhaus minimalist analog watches, vacuum insulated flasks, leather journals, and everyday carry EDC essentials.",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80",
    "featured": true,
    "productCount": 96,
    "itemCount": 96,
    "subcategories": [
      "Minimalist Analog Watches",
      "Vacuum Insulated Water Bottles",
      "Leather Bound Notebooks & Pens",
      "Everyday Carry Multi-Tools",
      "Scented Room Diffusers",
      "Sustainable Canvas Totes"
    ]
  }
];

export default TRENDING_CATEGORIES;
