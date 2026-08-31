const CATEGORY_DEFS_5 = [
  // =========================================================================
  // 8. BEAUTY & GROOMING
  // =========================================================================
  {
    id: 'cat-beauty-grooming',
    name: 'Beauty & Grooming',
    tag: 'Grooming',
    description: 'Multi-molecular hyaluronic serums, broad-spectrum SPF 50+ shields, botanical retinol, and artisanal niche perfumes.',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1000&q=80',
    subcategories: [
      {
        name: 'Hydrating & Brightening Serums',
        code: 'SRM',
        priceRange: [799, 6999],
        images: [
          'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1608248597359-46797a7a505b?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Elysian Skincare', 'PureBotanics', 'Aether Labs'],
        genders: ['Unisex'],
        sizes: ['30ml Dropper', '50ml Value Pack'],
        colors: [
          { name: 'Amber Glass', hex: '#FFBF00' }
        ],
        occasions: ['daily skincare', 'morning routine', 'night recovery', 'glow', 'date night'],
        styles: ['clean beauty', 'clinical potency', 'dermatologist tested'],
        materials: ['Multi-Molecular Hyaluronic Acid (2%)', 'Pure Niacinamide (10%)', 'Stabilized Vitamin C', 'Centella Asiatica Extract'],
        useCases: ['Deep dermal hydration for dry/dehydrated skin', 'Evening out dark spots and skin texture', 'Glass skin barrier radiance'],
        seasons: ['All-Season', 'Winter', 'Summer'],
        weatherSuitability: ['All-Weather'],
        featuresList: ['Quadruple-weight hyaluronic acid matrix', 'Fragrance-free and non-comedogenic formulation', 'Cold-pressed botanical antioxidants preventing oxidation', 'Rapidly absorbs in 15 seconds with zero sticky residue'],
        baseKeywords: ['skincare products', 'serum', 'hyaluronic acid', 'face serum', 'vitamin c serum', 'glow serum', 'skin hydration', 'anti aging'],
        items: [
          { name: '{brand} Multi-Molecular Hyaluronic Barrier Plumping Serum', desc: 'Clinical 4-layer hyaluronic acid serum combined with soothing peptides to lock deep moisture into thirsty skin cells for 48 hours.', keywords: ['skincare products', 'hyaluronic acid', 'face serum', 'skincare', 'hydration serum', 'skin moisturizer'] },
          { name: '{brand} Radiant C-Glow 15% Active Vitamin C Serum', desc: 'Potent stabilized vitamin C and ferulic acid antioxidant serum that fades pigmentation and revives dull complexion for radiant glow.', keywords: ['skincare products', 'vitamin c serum', 'brightening serum', 'skincare', 'face glow'] }
        ]
      },
      {
        name: 'SPF 50+ Sunscreens & Shields',
        code: 'SPF',
        priceRange: [649, 3499],
        images: [
          'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Elysian Skincare', 'PureBotanics', 'Aura Essentials'],
        genders: ['Unisex'],
        sizes: ['50ml Pump', '80ml Tube'],
        colors: [
          { name: 'Matte White', hex: '#FFFFFF' }
        ],
        occasions: ['daily', 'beach wedding', 'outdoor', 'summer', 'running'],
        styles: ['invisible finish', 'hybrid mineral', 'water resistant'],
        materials: ['Zinc Oxide & Modern UV Filters', 'Centella & Ceramide Complex'],
        useCases: ['Broad spectrum UVA/UVB protection under strong sun', 'Invisible layer under makeup for beach weddings', 'Sweatproof outdoor sports'],
        seasons: ['Summer', 'All-Season'],
        weatherSuitability: ['Sunny', 'Humid', 'Hot', 'All-Weather'],
        featuresList: ['SPF 50+ PA++++ broad spectrum certification', 'Zero white cast on Indian and melanated skin tones', '80-minute water and sweat resistance', 'Ultralight water-gel texture with matte finish'],
        baseKeywords: ['skincare products', 'sunscreen', 'spf 50', 'sunblock', 'something stylish for a beach wedding', 'travel essentials', 'face sunscreen'],
        items: [
          { name: '{brand} Invisible Matte Shield SPF 50+ PA++++ Sunscreen', desc: 'Ultra-lightweight invisible water-gel sunscreen with zero white cast and 80-minute water resistance for outdoor sports and beach weddings.', keywords: ['skincare products', 'sunscreen', 'spf 50', 'sunblock', 'something stylish for a beach wedding', 'travel essentials'] }
        ]
      },
      {
        name: 'Luxury Eau de Parfum & Colognes',
        code: 'PRF',
        priceRange: [1999, 18999],
        images: [
          'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Aether Labs', 'Solace Maison', 'Aurum Bespoke'],
        genders: ['Unisex', 'Men', 'Women'],
        sizes: ['50ml Extrait', '100ml EDP'],
        colors: [
          { name: 'Smoky Glass', hex: '#2E2B2A' }
        ],
        occasions: ['date night', 'wedding', 'beach wedding', 'evening', 'formal', 'gift'],
        styles: ['niche perfumery', 'sensual', 'opulent woody', 'fresh marine'],
        materials: ['Organic Perfumer Alcohol', 'Natural Oud & Sandalwood Oils', 'Ambergris & Bergamot Essences'],
        useCases: ['Romantic dinner date night', 'Wedding celebration presence', 'Signature daily scent'],
        seasons: ['All-Season', 'Autumn', 'Winter', 'Summer'],
        weatherSuitability: ['All-Weather'],
        featuresList: ['25% High concentration Extrait de Parfum', '12+ Hour long-lasting sillage projection', 'Hand-blended artisanal small batches'],
        baseKeywords: ['perfume', 'cologne', 'fragrance', 'something for a date night', 'date night', 'something stylish for a beach wedding', 'luxury scent', 'gift for someone who loves photography'],
        items: [
          { name: '{brand} Santal Noir Extrait de Parfum 100ml', desc: 'Magnetic blend of smoky Mysore sandalwood, cardamom, and leather crafted for unforgettable romantic date nights and black-tie evenings.', keywords: ['something for a date night', 'perfume', 'cologne', 'date night', 'fragrance', 'luxury perfume', 'skincare products'] },
          { name: '{brand} Coastal Bergamot & Salty Driftwood Cologne', desc: 'Effervescent Italian bergamot infused with sea salt, sage, and sun-warmed cedar for sunny coastal weddings and summer days.', keywords: ['something stylish for a beach wedding', 'cologne', 'summer perfume', 'beach wedding', 'fragrance'] }
        ]
      }
    ]
  },

  // =========================================================================
  // 9. GAMING
  // =========================================================================
  {
    id: 'cat-gaming',
    name: 'Gaming',
    tag: 'Gaming',
    description: 'Hall effect magnetic keyboards, sub-45g wireless esports mice, spatial audio headsets, and ergonomic battle stations.',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80',
    subcategories: [
      {
        name: 'Ultra-Light Wireless Gaming Mice',
        code: 'MSE',
        priceRange: [1999, 14999],
        images: [
          'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['CyberForge', 'Apex Gaming', 'PulseTech'],
        genders: ['Unisex'],
        sizes: ['Symmetrical Medium', 'Ergonomic Right-Hand'],
        colors: [
          { name: 'Matte Stealth Black', hex: '#111111' },
          { name: 'Ghost White', hex: '#FFFFFF' }
        ],
        occasions: ['gaming', 'esports', 'fps gaming', 'desk setup', 'home office'],
        styles: ['esports pro', 'ultralight', 'minimalist gamer'],
        materials: ['Carbon Composite Lightweight Shell', 'Optical Switches (100M Clicks)', 'Pure PTFE Mouse Skates'],
        useCases: ['Fast-paced competitive FPS shooters', 'Precision desk productivity and gaming', 'Wireless clean desk setup'],
        seasons: ['All-Season'],
        weatherSuitability: ['Indoor'],
        featuresList: ['Featherweight 46g honeycomb-free solid shell', 'PAW3950 30,000 DPI flagship optical sensor', 'True 8000Hz polling rate with <0.125ms wireless latency', 'Pure virgin-grade 100% PTFE rounded glides'],
        baseKeywords: ['gaming accessories', 'gaming mouse', 'wireless gaming mouse', 'esports mouse', 'gaming gear', 'home office setup'],
        items: [
          { name: '{brand} Phantom 8K Ultralight 46g Wireless Gaming Mouse', desc: 'Competitive esports wireless mouse weighing just 46 grams, featuring 8000Hz polling rate and zero-delay optical switches.', keywords: ['gaming accessories', 'gaming mouse', 'wireless mouse', 'esports gaming', 'gaming gear', 'home office setup'] }
        ]
      },
      {
        name: 'Custom Mechanical RGB Keyboards',
        code: 'GKBD',
        priceRange: [3499, 24000],
        images: [
          'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['CyberForge', 'Apex Gaming', 'PulseTech'],
        genders: ['Unisex'],
        sizes: ['75% Compact', 'Tenkeyless TKL', '65% Wireless'],
        colors: [
          { name: 'Anodized Black Metal', hex: '#1C1C1C' },
          { name: 'Retro Industrial Cream', hex: '#ECE5D8' }
        ],
        occasions: ['gaming', 'coding', 'home office', 'desk setup', 'typing'],
        styles: ['gasket mount enthusiast', 'cyberpunk RGB', 'custom mechanical'],
        materials: ['CNC Machined 6063 Aluminum Case', 'Hall Effect Magnetic Switches', 'Double-Shot PBT Keycaps', 'FR4 Flex-Cut Plate'],
        useCases: ['Rapid trigger gaming movement', 'Deep acoustic mechanical typing satisfaction', 'Home office coding and writing'],
        seasons: ['All-Season'],
        weatherSuitability: ['Indoor'],
        featuresList: ['Hall Effect magnetic analog switches with 0.1mm rapid trigger', 'Gasket-mounted acoustic dampening with Poron foams', 'Per-key RGB with dynamic south-facing LEDs', 'Tri-mode connectivity: 2.4GHz wireless, Bluetooth 5.3, and USB-C'],
        baseKeywords: ['gaming accessories', 'mechanical keyboard', 'gaming keyboard', 'home office setup', 'keyboard', 'RGB keyboard', 'college outfit under 3000'],
        items: [
          { name: '{brand} Forge 75% Hall Effect Rapid Trigger Magnetic Keyboard', desc: 'CNC aluminum gasket-mount mechanical keyboard with adjustable magnetic actuation down to 0.1mm for god-tier gaming reaction speeds.', keywords: ['gaming accessories', 'mechanical keyboard', 'gaming keyboard', 'home office setup', 'RGB keyboard', 'keyboard'] }
        ]
      },
      {
        name: 'Pro Esports Headsets',
        code: 'GHDP',
        priceRange: [2999, 19999],
        images: [
          'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Apex Gaming', 'CyberForge', 'Lumina Audio'],
        genders: ['Unisex'],
        sizes: ['Over-Ear Headset'],
        colors: [
          { name: 'Stealth Black & RGB', hex: '#111111' }
        ],
        occasions: ['gaming', 'esports', 'discord calls', 'streaming', 'home office'],
        styles: ['esports headset', 'spatial audio'],
        materials: ['Reinforced Steel Headband', 'Cooling Gel Memory Foam Pads', '50mm Planar Magnetic Drivers'],
        useCases: ['Pinpoint footsteps tactical shooter gaming', 'Clear Discord and team voice communication', 'Immersive cinematic gaming'],
        seasons: ['All-Season'],
        weatherSuitability: ['Indoor'],
        featuresList: ['Planar magnetic drivers with 360-degree spatial positional audio', 'Broadcast-grade detachable boom microphone with AI noise cancellation', 'Cooling gel ear cushions for zero sweat over long sessions'],
        baseKeywords: ['gaming accessories', 'gaming headset', 'headset', 'premium headphones', 'gaming gear', 'home office setup'],
        items: [
          { name: '{brand} Apex Pro Wireless Spatial Gaming Headset', desc: 'Low-latency wireless gaming headset with 360-degree spatial audio, cooling gel memory foam cups, and broadcast-grade clear microphone.', keywords: ['gaming accessories', 'gaming headset', 'headset', 'gaming gear', 'premium headphones', 'home office setup'] }
        ]
      }
    ]
  },

  // =========================================================================
  // 10. LIFESTYLE
  // =========================================================================
  {
    id: 'cat-lifestyle',
    name: 'Lifestyle',
    tag: 'Lifestyle',
    description: 'Bauhaus minimalist analog watches, vacuum insulated flasks, leather journals, and everyday carry EDC essentials.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
    subcategories: [
      {
        name: 'Minimalist Analog Watches',
        code: 'WTC',
        priceRange: [3999, 48000],
        images: [
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Chronos & Co.', 'Solace Maison', 'Aethelstan & Co.'],
        genders: ['Unisex', 'Men', 'Women'],
        sizes: ['38mm Dress', '40mm Classic', '42mm Heritage'],
        colors: [
          { name: 'Silver / White Dial', hex: '#F5F5F5' },
          { name: 'Midnight Black / Rose Gold', hex: '#1C1C1C' },
          { name: 'Navy Blue Sunburst', hex: '#0B2545' }
        ],
        occasions: ['formal', 'date night', 'beach wedding', 'daily', 'gift', 'college'],
        styles: ['bauhaus', 'minimalist luxury', 'understated classic'],
        materials: ['316L Surgical Grade Stainless Steel', 'Double-Domed Sapphire Crystal with AR Coating', 'Italian Vegetable-Tanned Leather Strap', 'Japanese Miyota Automatic Movement'],
        useCases: ['Understated minimalist luxury accessory', 'Formal wedding and business attire pairing', 'Gift for milestone achievement', 'Date night outfit watch'],
        seasons: ['All-Season'],
        weatherSuitability: ['All-Weather', 'Water-Resistant (50M)'],
        featuresList: ['Anti-reflective sapphire crystal glass impervious to scratches', 'Ultra-slim 7.2mm case profile that slips under dress shirt cuffs', 'Exhibition caseback showcasing automatic mechanical movement', 'Quick-release Italian calfskin strap mechanism'],
        baseKeywords: ['minimal watch', 'minimalist watch', 'watch', 'analog watch', 'automatic watch', 'something stylish for a beach wedding', 'something for a date night', 'luxury watch', 'gift for someone who loves photography'],
        items: [
          { name: '{brand} Bauhaus Minimalist Sapphire Automatic Watch', desc: 'Clean, understated 38mm bauhaus dial framed by scratchproof double-domed sapphire crystal and Italian leather strap for timeless elegance.', keywords: ['minimal watch', 'minimalist watch', 'watch', 'automatic watch', 'something stylish for a beach wedding', 'something for a date night', 'analog watch'] },
          { name: '{brand} Chrono Heritage 40mm Automatic Dress Watch', desc: 'Slim 7.2mm surgical steel mechanical watch with exhibition caseback and sunburst navy dial that slides effortlessly under suit cuffs.', keywords: ['minimal watch', 'dress watch', 'watch', 'something for a date night', 'wedding watch'] }
        ]
      },
      {
        name: 'Vacuum Insulated Water Bottles',
        code: 'BTL',
        priceRange: [899, 3999],
        images: [
          'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Nordik Travel', 'TerraQuest', 'Aura Essentials'],
        genders: ['Unisex'],
        sizes: ['600ml Slim', '950ml Wide Mouth'],
        colors: [
          { name: 'Matte Obsidian Black', hex: '#111111' },
          { name: 'Glacier White', hex: '#FFFFFF' },
          { name: 'Sage Green', hex: '#8FBC8F' }
        ],
        occasions: ['travel', 'gym', 'college', 'outdoor', 'home office'],
        styles: ['minimalist drinkware', 'rugged insulated'],
        materials: ['18/8 Pro-Grade Stainless Steel', 'BPA-Free Leakproof Flex Cap', 'Powder-Coat Exterior'],
        useCases: ['Keeping ice water freezing cold for 24 hours in summer', 'Hot coffee hot for 12 hours during travel and work', 'Gym and college backpack bottle'],
        seasons: ['All-Season', 'Summer', 'Winter'],
        weatherSuitability: ['All-Weather'],
        featuresList: ['Double-wall vacuum insulation (24h cold, 12h hot)', '100% leakproof magnetic chug cap', 'Condensation-free textured powder coat grip', 'Cup-holder friendly tapered base'],
        baseKeywords: ['water bottle', 'insulated bottle', 'travel essentials', 'gym clothes', 'college outfit under 3000', 'flask'],
        items: [
          { name: '{brand} HydroTherm 24H Vacuum Insulated Flask 750ml', desc: 'Double-wall pro stainless steel thermal flask that keeps beverages icy cold for 24 hours in hot summer weather and boiling hot for 12 hours.', keywords: ['travel essentials', 'water bottle', 'insulated flask', 'gym accessories', 'college outfit'] }
        ]
      }
    ]
  }
];

module.exports = { CATEGORY_DEFS_5 };
