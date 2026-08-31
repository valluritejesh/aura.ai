const CATEGORY_DEFS_3 = [
  // =========================================================================
  // 3. BAGS & ACCESSORIES (8 Subcategories)
  // =========================================================================
  {
    id: 'cat-bags-accessories',
    name: 'Bags & Accessories',
    tag: 'Accessories',
    description: 'Weatherproof tech backpacks, vegetable-tanned leather goods, polarized eyewear, and travel organizers.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80',
    subcategories: [
      {
        name: 'Travel & Tech Backpacks',
        code: 'BPK',
        priceRange: [2499, 24000],
        images: [
          'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Nordik Travel', 'Obsidian Gear', 'TerraQuest', 'Aura Essentials'],
        genders: ['Unisex'],
        sizes: ['20L Daily', '28L Cabin', '35L Weekender', '45L Modular'],
        colors: [
          { name: 'Stealth Matte Black', hex: '#111111' },
          { name: 'Slate Grey', hex: '#708090' },
          { name: 'Coyote Tan', hex: '#81613C' }
        ],
        occasions: ['travel', 'work', 'college', 'commute', 'monsoon', 'flight travel'],
        styles: ['technical', 'minimalist', 'urban tactical', 'cabin executive'],
        materials: ['Cordura 500D Ballistic Nylon', 'X-Pac VX21 Waterproof Fabric', 'YKK AquaGuard Zippers'],
        useCases: ['16-inch laptop business travel', 'Cabin overhead carry-on', 'Monsoon rain bike commute'],
        seasons: ['All-Season', 'Monsoon', 'Summer', 'Winter'],
        weatherSuitability: ['Waterproof', 'Water-Resistant', 'Rainy', 'All-Weather'],
        featuresList: ['Suspended 16-inch fleece laptop sleeve', '180-degree clamshell luggage opening', 'Luggage pass-through trolley sleeve', 'Hidden passport RFID security pocket'],
        baseKeywords: ['travel backpack for laptop', 'travel backpack', 'laptop backpack', 'waterproof backpack', 'cabin backpack', 'travel essentials', 'college outfit under 3000'],
        items: [
          { name: '{brand} Apex 30L Clamshell Travel Laptop Pack', desc: 'Cabin-friendly 30L travel pack with suspended 16-inch padded laptop compartment, waterproof X-Pac shell, and YKK AquaGuard storm zippers.', keywords: ['travel backpack for laptop', 'travel backpack', 'laptop backpack', 'waterproof backpack', 'cabin backpack', 'travel essentials'] },
          { name: '{brand} Nomad 24L Minimalist Everyday Tech Pack', desc: 'Sleek weather-resistant commute backpack featuring magnetic Fidlock buckles, dedicated tablet sleeve, and hidden passport security pocket.', keywords: ['travel backpack for laptop', 'laptop backpack', 'college outfit under 3000', 'minimalist backpack', 'work backpack'] }
        ]
      },
      {
        name: 'Duffle & Weekender Bags',
        code: 'DUF',
        priceRange: [3499, 32000],
        images: [
          'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Aethelstan & Co.', 'Nordik Travel', 'TerraQuest', 'Solace Maison'],
        genders: ['Unisex'],
        sizes: ['40L Carry-On', '55L Travel'],
        colors: [
          { name: 'Waxed Havana Tan', hex: '#8B5A2B' },
          { name: 'Obsidian Black', hex: '#000000' }
        ],
        occasions: ['travel', 'weekend getaway', 'gym', 'beach wedding', 'flight'],
        styles: ['heritage', 'luxury leather', 'rugged outdoor'],
        materials: ['18oz Waxed Cotton Canvas', 'Full-Grain English Bridle Leather'],
        useCases: ['Weekend resort trips', 'Destination wedding travel', 'Gym and executive carry'],
        seasons: ['All-Season'],
        weatherSuitability: ['Water-Resistant', 'All-Weather'],
        featuresList: ['Separate shoe compartment with odor vents', 'Reinforced leather grab handles', 'Padded removable shoulder strap'],
        baseKeywords: ['duffle bag', 'weekender bag', 'travel essentials', 'leather duffel', 'travel backpack'],
        items: [
          { name: '{brand} Heritage 45L Waxed Canvas Weekender Duffle', desc: 'Handmade heavy waxed canvas duffle with full-grain bridle leather trims, dedicated vented shoe compartment, and cabin-approved size.', keywords: ['travel essentials', 'duffle bag', 'weekender bag', 'something stylish for a beach wedding', 'travel luggage'] }
        ]
      },
      {
        name: 'Luxury Leather Wallets & Cardholders',
        code: 'WLT',
        priceRange: [1299, 9999],
        images: [
          'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Aethelstan & Co.', 'Aurum Bespoke', 'Solace Maison', 'Aura Essentials'],
        genders: ['Unisex', 'Men'],
        sizes: ['Slim Cardholder', 'Bi-Fold'],
        colors: [
          { name: 'Espresso Calfskin', hex: '#3D2B1F' },
          { name: 'Onyx Black', hex: '#111111' }
        ],
        occasions: ['daily', 'formal', 'date night', 'gift'],
        styles: ['minimalist', 'classic', 'luxury leather'],
        materials: ['Italian Pueblo Leather', 'RFID Blocking Aluminum'],
        useCases: ['Slim front pocket carry', 'Gift for anniversary/birthday'],
        seasons: ['All-Season'],
        weatherSuitability: ['All-Weather'],
        featuresList: ['RFID shielding layer', 'Quick-draw thumb slider', 'Full vegetable tanning'],
        baseKeywords: ['wallet', 'cardholder', 'leather wallet', 'minimalist wallet', 'gift for someone who loves photography'],
        items: [
          { name: '{brand} Minimalist Slim RFID Pueblo Leather Cardholder', desc: 'Ultra-thin Italian vegetable-tanned Pueblo leather cardholder with RFID protection and quick-access thumb slot.', keywords: ['minimalist wallet', 'cardholder', 'gift', 'leather wallet', 'college outfit under 3000'] }
        ]
      },
      {
        name: 'Polarized Sunglasses & Eyewear',
        code: 'SUN',
        priceRange: [2499, 18999],
        images: [
          'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Chronos & Co.', 'Solace Maison', 'Obsidian Gear'],
        genders: ['Unisex'],
        sizes: ['Standard Medium'],
        colors: [
          { name: 'Tortoise Shell', hex: '#59260B' },
          { name: 'Matte Black', hex: '#1C1C1C' }
        ],
        occasions: ['beach wedding', 'travel', 'summer', 'driving'],
        styles: ['aviator', 'wayfarer', 'minimalist titanium'],
        materials: ['Japanese Mazzucchelli Acetate', 'Ultra-Light Grade 5 Titanium'],
        useCases: ['Beach wedding and coastal sunlight', 'Driving with glare reduction'],
        seasons: ['Summer', 'All-Season'],
        weatherSuitability: ['Sunny', 'Bright'],
        featuresList: ['100% UV400 & Polarized anti-glare filters', 'Hydrophobic lens coating', '7-barrel German engineered hinges'],
        baseKeywords: ['sunglasses', 'polarized sunglasses', 'beach wedding', 'something stylish for a beach wedding', 'travel essentials'],
        items: [
          { name: '{brand} Amalfi Polarized Mineral Glass Aviator', desc: 'Ultralight titanium aviators fitted with anti-reflective polarized mineral glass lenses for coastal glare and beach weddings.', keywords: ['something stylish for a beach wedding', 'sunglasses', 'polarized sunglasses', 'travel essentials'] }
        ]
      },
      {
        name: 'Messenger & Crossbody Bags',
        code: 'MSG',
        priceRange: [1899, 14999],
        images: [
          'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Obsidian Gear', 'Nordik Travel', 'CyberForge'],
        genders: ['Unisex'],
        sizes: ['Compact Sling 5L', 'Messenger 14L'],
        colors: [
          { name: 'Matte Black', hex: '#111111' },
          { name: 'Deep Olive', hex: '#556B2F' }
        ],
        occasions: ['commute', 'travel', 'college', 'streetwear', 'photography'],
        styles: ['urban sling', 'tactical messenger', 'minimalist'],
        materials: ['Waterproof X-Pac Fabric', 'Magnetic Fidlock V-Buckle'],
        useCases: ['Camera and lens quick carry', 'Everyday EDC sling bag', 'College tablet carry'],
        seasons: ['All-Season', 'Monsoon'],
        weatherSuitability: ['Waterproof', 'All-Weather'],
        featuresList: ['Quick-release stabilizer strap', 'Padded tablet/camera dividers', 'Waterproof taped zippers'],
        baseKeywords: ['crossbody bag', 'sling bag', 'messenger bag', 'gift for someone who loves photography', 'travel essentials', 'college outfit under 3000'],
        items: [
          { name: '{brand} Stealth X-Pac Tech Sling Crossbody', desc: 'Waterproof urban sling bag with magnetic Fidlock buckle and padded modular dividers for camera and everyday carry.', keywords: ['gift for someone who loves photography', 'crossbody bag', 'sling bag', 'travel essentials', 'camera bag'] }
        ]
      },
      {
        name: 'Silk Ties & Pocket Squares',
        code: 'TIE',
        priceRange: [1199, 5999],
        images: [
          'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Aethelstan & Co.', 'Aurum Bespoke', 'Artisanal Loom'],
        genders: ['Men'],
        sizes: ['8cm Classic Width', '7cm Modern Slim'],
        colors: [
          { name: 'Navy Paisley', hex: '#000080' },
          { name: 'Champagne Silk', hex: '#F7E7CE' },
          { name: 'Burgundy Grenadine', hex: '#800020' }
        ],
        occasions: ['wedding', 'formal', 'beach wedding', 'date night'],
        styles: ['sartorial', 'classic luxury', 'hand-rolled'],
        materials: ['100% Como Silk Jacquard', 'Italian Silk Grenadine'],
        useCases: ['Wedding neckwear', 'Black tie gala pairing', 'Boardroom suits'],
        seasons: ['All-Season'],
        weatherSuitability: ['All-Weather'],
        featuresList: ['Hand-rolled edges', 'Self-tipped construction', 'Pure wool interlining for wrinkle recovery'],
        baseKeywords: ['silk tie', 'pocket square', 'wedding accessories', 'something stylish for a beach wedding', 'formal tie'],
        items: [
          { name: '{brand} Handcrafted Como Silk Grenadine Tie', desc: 'Artisanal Italian grenadine silk tie with pure wool interlining for sharp dimples and elegant wedding attire.', keywords: ['silk tie', 'wedding accessories', 'something stylish for a beach wedding', 'formal tie'] }
        ]
      },
      {
        name: 'Premium Leather Belts',
        code: 'BLT',
        priceRange: [1499, 7999],
        images: [
          'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Aethelstan & Co.', 'Solace Maison', 'Aura Essentials'],
        genders: ['Men', 'Unisex'],
        sizes: ['32', '34', '36', '38', '40'],
        colors: [
          { name: 'Classic Black', hex: '#0D0D0D' },
          { name: 'Cognac Brown', hex: '#9E4714' }
        ],
        occasions: ['formal', 'wedding', 'work', 'casual', 'college'],
        styles: ['classic dress belt', 'vegetable tanned', 'minimalist brass'],
        materials: ['Full-Grain Bridle Leather', 'Solid Cast Brass Buckle'],
        useCases: ['Suit trouser belt', 'Casual denim pairing'],
        seasons: ['All-Season'],
        weatherSuitability: ['All-Weather'],
        featuresList: ['Beveled and hand-burnished edges', 'Solid brass buckle with nickel-free plating', 'Full-grain 3.5mm thick leather'],
        baseKeywords: ['leather belt', 'formal belt', 'mens belt', 'wedding accessories', 'college outfit under 3000'],
        items: [
          { name: '{brand} Full-Grain English Bridle Leather Dress Belt', desc: 'Sturdy vegetable-tanned bridle leather belt finished with solid brushed brass buckle for formal trousers and jeans.', keywords: ['leather belt', 'formal belt', 'wedding accessories', 'college outfit under 3000'] }
        ]
      },
      {
        name: 'Tech Organizers & Cable Pouches',
        code: 'ORG',
        priceRange: [999, 4999],
        images: [
          'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Nordik Travel', 'Obsidian Gear', 'CyberForge'],
        genders: ['Unisex'],
        sizes: ['Standard Pouch', 'Desk Tech Folio'],
        colors: [
          { name: 'Stealth Black', hex: '#111111' },
          { name: 'Charcoal Grey', hex: '#404040' }
        ],
        occasions: ['travel', 'work', 'home office', 'commute'],
        styles: ['origami organization', 'weatherproof tech'],
        materials: ['Water-Resistant Recycled Poly', 'Elastic Cable Loops'],
        useCases: ['Charging cables and dongles organizer', 'Charger, power bank, and mouse storage'],
        seasons: ['All-Season'],
        weatherSuitability: ['Water-Resistant', 'All-Weather'],
        featuresList: ['Origami-style accordion opening for full visibility', 'Weatherproof coated fabric with YKK zips', 'Dedicated Apple Pencil / stylus holder'],
        baseKeywords: ['tech organizer', 'cable pouch', 'travel essentials', 'travel backpack for laptop', 'home office setup'],
        items: [
          { name: '{brand} Origami Accordion Tech Organizer Folio', desc: 'Expandable weatherproof tech organizer with elastic loops and zipper compartments for cables, chargers, and SSD drives.', keywords: ['tech organizer', 'cable pouch', 'travel essentials', 'travel backpack for laptop', 'home office setup'] }
        ]
      }
    ]
  },

  // =========================================================================
  // 4. ELECTRONICS (8 Subcategories)
  // =========================================================================
  {
    id: 'cat-electronics',
    name: 'Electronics',
    tag: 'Electronics',
    description: 'Active noise-cancelling headphones, high-fidelity wireless audio, creator photography gear, and smart home office peripherals.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
    subcategories: [
      {
        name: 'Active Noise-Cancelling Headphones',
        code: 'HDP',
        priceRange: [4999, 42000],
        images: [
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Lumina Audio', 'SoundCraft', 'PulseTech', 'CyberForge'],
        genders: ['Unisex'],
        sizes: ['Over-Ear Studio'],
        colors: [
          { name: 'Matte Obsidian Black', hex: '#111111' },
          { name: 'Silver Lunar', hex: '#C0C0C0' }
        ],
        occasions: ['travel', 'flight', 'home office', 'work', 'focus'],
        styles: ['futuristic', 'minimalist luxury', 'audiophile'],
        materials: ['Machined Anodized Aluminum', 'Memory Foam Protein Leather', '45mm Beryllium Drivers'],
        useCases: ['Long-haul flights', 'Deep focus home office work'],
        seasons: ['All-Season'],
        weatherSuitability: ['Indoor', 'All-Weather'],
        featuresList: ['Hybrid Active Noise Cancellation (-45dB)', 'Spatial Audio with head tracking', '60-Hour battery life'],
        baseKeywords: ['premium headphones', 'headphones', 'noise cancelling headphones', 'bluetooth headphones', 'home office setup'],
        items: [
          { name: '{brand} Aurora Pro Flagship ANC Spatial Headphones', desc: 'Industry-leading -45dB active noise cancellation with custom 45mm beryllium drivers, spatial audio, and 60-hour marathon battery.', keywords: ['premium headphones', 'noise cancelling headphones', 'headphones', 'wireless headphones', 'home office setup', 'travel essentials'] }
        ]
      },
      {
        name: 'Photography Accessories & Gimbal Stands',
        code: 'PHO',
        priceRange: [1499, 28000],
        images: [
          'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Obsidian Gear', 'Lumina Audio', 'TerraQuest', 'NovaTech'],
        genders: ['Unisex'],
        sizes: ['Standard Kit'],
        colors: [
          { name: 'Anodized Black', hex: '#1C1C1C' }
        ],
        occasions: ['travel', 'photography', 'content creation', 'gift'],
        styles: ['creator technical', 'minimalist camera gear'],
        materials: ['Carbon Fiber 8-Layer Weave', 'Aerospace CNC Aluminum'],
        useCases: ['Travel photography and vlogging', 'Landscape long exposures'],
        seasons: ['All-Season'],
        weatherSuitability: ['All-Weather', 'Water-Resistant'],
        featuresList: ['3-Axis motor stabilization with AI tracking', 'Arca-Swiss quick release plate', 'Featherweight 1.1kg carbon legs'],
        baseKeywords: ['gift for someone who loves photography', 'photography accessories', 'camera accessories', 'tripod', 'gimbal', 'camera strap'],
        items: [
          { name: '{brand} Apex Carbon Fiber Ultra-Compact Travel Tripod', desc: 'Carbon fiber travel tripod with 360-degree fluid ball head that collapses to 35cm, perfect gift for landscape and travel photographers.', keywords: ['gift for someone who loves photography', 'photography accessories', 'travel tripod', 'camera tripod', 'creator gear'] }
        ]
      },
      {
        name: 'True Wireless Earbuds',
        code: 'TWS',
        priceRange: [1999, 18999],
        images: [
          'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Lumina Audio', 'SoundCraft', 'PulseTech'],
        genders: ['Unisex'],
        sizes: ['Compact Case'],
        colors: [
          { name: 'Onyx Black', hex: '#111111' },
          { name: 'Arctic White', hex: '#FFFFFF' }
        ],
        occasions: ['gym', 'running', 'commute', 'calls'],
        styles: ['sleek', 'ergonomic fit', 'waterproof sport'],
        materials: ['IPX7 Waterproof Shell', 'Liquid Silicone Tips'],
        useCases: ['Gym workouts', 'Rainy outdoor running', 'Office calls'],
        seasons: ['All-Season', 'Monsoon'],
        weatherSuitability: ['Waterproof', 'All-Weather'],
        featuresList: ['IPX7 waterproof certification', 'Active Noise Cancellation with Transparency', '36-hour total playback'],
        baseKeywords: ['wireless earbuds', 'earbuds', 'gym clothes', 'waterproof earbuds', 'premium headphones'],
        items: [
          { name: '{brand} AeroPods Pro IPX7 Waterproof Sport Earbuds', desc: 'Sweatproof and stormproof true wireless earbuds with secure ear-fins, punchy bass, and active noise cancelling for intense workouts.', keywords: ['wireless earbuds', 'waterproof earbuds', 'gym accessories', 'sport earbuds', 'premium headphones'] }
        ]
      },
      {
        name: 'Monitor Light Bars & Desk Lighting',
        code: 'LGT',
        priceRange: [1999, 8999],
        images: [
          'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['ZenSpace Living', 'CyberForge', 'PulseTech'],
        genders: ['Unisex'],
        sizes: ['Standard Monitor'],
        colors: [
          { name: 'Matte Black Aluminum', hex: '#1C1C1C' }
        ],
        occasions: ['home office', 'desk work', 'coding', 'gaming'],
        styles: ['minimalist desk', 'ergonomic workspace'],
        materials: ['CNC Machined Aluminum Alloy', 'Ra95 High CRI LED Array'],
        useCases: ['Home office desk setup', 'Late-night coding without glare'],
        seasons: ['All-Season'],
        weatherSuitability: ['Indoor'],
        featuresList: ['Asymmetric optical design with zero glare', 'Ra95 natural CRI rating', 'Wireless 2.4G control dial'],
        baseKeywords: ['home office setup', 'monitor light bar', 'desk lamp', 'desk accessories', 'home office'],
        items: [
          { name: '{brand} ScreenBeam Pro Wireless Dial Monitor Light Bar', desc: 'Asymmetric anti-glare monitor light bar with Ra95 color accuracy and wireless desktop rotary dial for productive home office setups.', keywords: ['home office setup', 'monitor light bar', 'desk lamp', 'home office', 'gaming accessories'] }
        ]
      },
      {
        name: 'Audiophile In-Ear Monitors',
        code: 'IEM',
        priceRange: [2999, 29000],
        images: [
          'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Lumina Audio', 'SoundCraft'],
        genders: ['Unisex'],
        sizes: ['Universal Ergonomic Shell'],
        colors: [
          { name: 'Clear Resin & Silver', hex: '#E0E0E0' }
        ],
        occasions: ['critical listening', 'studio', 'travel', 'home office'],
        styles: ['audiophile precision', 'custom resin shell'],
        materials: ['Medical Resin 3D Printed Shell', 'Silver-Plated Monocrystalline Copper Cable', 'Electrostatic & Dynamic Hybrid Drivers'],
        useCases: ['Lossless studio audio mastering', 'High-fidelity acoustic isolation during travel'],
        seasons: ['All-Season'],
        weatherSuitability: ['Indoor', 'All-Weather'],
        featuresList: ['Hybrid 4-Balanced Armature + 1 Dynamic Driver configuration', '0.78mm 2-pin detachable audiophile cable', 'Passive 28dB acoustic sound isolation'],
        baseKeywords: ['audiophile earphones', 'IEM', 'in ear monitors', 'premium headphones', 'lossless audio', 'music gear'],
        items: [
          { name: '{brand} Celestial Hybrid 5-Driver Audiophile In-Ear Monitors', desc: 'Studio reference in-ear monitors with 5 hybrid balanced armature drivers and silver-plated braided cable for crystal acoustics.', keywords: ['audiophile earphones', 'premium headphones', 'in ear monitors', 'lossless audio'] }
        ]
      },
      {
        name: 'Smartwatches & Fitness Bands',
        code: 'SMW',
        priceRange: [3999, 36000],
        images: [
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['PulseTech', 'Velocity Lab', 'CyberForge'],
        genders: ['Unisex'],
        sizes: ['42mm AMOLED', '46mm Titanium GPS'],
        colors: [
          { name: 'Matte Titanium', hex: '#5A5A5A' },
          { name: 'Midnight Black', hex: '#111111' }
        ],
        occasions: ['running', 'gym', 'outdoor', 'daily', 'sleep tracking'],
        styles: ['sports technical', 'titanium smartwatch'],
        materials: ['Grade 5 Titanium Bezel', 'Sapphire Glass Touchscreen', 'Fluoroelastomer Sport Strap'],
        useCases: ['Dual-frequency GPS marathon route tracking', '24/7 Heart rate, HRV and VO2 max metrics', 'Sub-zero mountain expeditions'],
        seasons: ['All-Season'],
        weatherSuitability: ['Waterproof (50M)', 'All-Weather'],
        featuresList: ['Dual-frequency GNSS navigation', 'Always-on 2000-nit ultra bright AMOLED display', '14-Day battery life on single charge'],
        baseKeywords: ['smartwatch', 'fitness watch', 'running watch', 'running shoes under 5000', 'minimal watch', 'gym clothes'],
        items: [
          { name: '{brand} TitanGPS Dual-Band Endurance Smartwatch', desc: 'Rugged titanium endurance smartwatch with multi-band GPS, offline topo maps, and 14-day battery for runners and athletes.', keywords: ['smartwatch', 'fitness watch', 'running watch', 'running shoes under 5000', 'minimal watch'] }
        ]
      },
      {
        name: 'Portable Hi-Fi Bluetooth Speakers',
        code: 'SPK',
        priceRange: [2499, 21999],
        images: [
          'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['SoundCraft', 'Lumina Audio', 'Nordik Travel'],
        genders: ['Unisex'],
        sizes: ['Compact Outdoor 20W', 'Stereo Boom 60W'],
        colors: [
          { name: 'Forest Green', hex: '#228B22' },
          { name: 'Matte Black', hex: '#1C1C1C' }
        ],
        occasions: ['outdoor', 'beach wedding', 'travel', 'home office', 'pool party'],
        styles: ['scandinavian acoustic', 'rugged waterproof'],
        materials: ['Acoustic Recycled Fabric Grille', 'Shock-Absorbing Silicone Bumper'],
        useCases: ['Beach and pool parties', 'Campfire acoustic music', 'Home office desk speaker'],
        seasons: ['Summer', 'All-Season', 'Monsoon'],
        weatherSuitability: ['IP67 Waterproof', 'Floatable', 'Dustproof'],
        featuresList: ['360-degree room-filling acoustic soundstage', 'IP67 fully dustproof and buoyant floatable design', '24-Hour continuous music playback'],
        baseKeywords: ['bluetooth speaker', 'portable speaker', 'waterproof speaker', 'something stylish for a beach wedding', 'travel essentials'],
        items: [
          { name: '{brand} SoundCraft Terra360 Waterproof Outdoor Speaker', desc: 'Submersible floatable IP67 Bluetooth speaker with punchy bass radiators and 24-hour battery for beach travels and patio parties.', keywords: ['bluetooth speaker', 'portable speaker', 'waterproof speaker', 'something stylish for a beach wedding', 'travel essentials'] }
        ]
      },
      {
        name: 'Desk USB-C GaN Docks & Power Stations',
        code: 'DCK',
        priceRange: [2999, 16999],
        images: [
          'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['PulseTech', 'CyberForge', 'ZenSpace Living'],
        genders: ['Unisex'],
        sizes: ['100W Desktop', '140W Multi-Port Station'],
        colors: [
          { name: 'Space Grey Aluminum', hex: '#4A4A4A' }
        ],
        occasions: ['home office', 'work from home', 'travel', 'desk setup'],
        styles: ['clean tech', 'aluminum desktop'],
        materials: ['Anodized Aluminum Heat Dissipation Enclosure', 'GaNFast Semiconductor'],
        useCases: ['Single cable dual-4K monitor workstation hub', 'Fast charging laptop, phone, and tablet simultaneously'],
        seasons: ['All-Season'],
        weatherSuitability: ['Indoor'],
        featuresList: ['140W total GaN charging power output', 'Dual 4K@60Hz HDMI & DisplayPort video output', 'Built-in thermal overload and surge protection'],
        baseKeywords: ['home office setup', 'usb c hub', 'charging dock', 'gan charger', 'desk accessories', 'home office'],
        items: [
          { name: '{brand} Matrix 140W GaN Desktop Power Dock', desc: 'Compact 7-in-1 desktop GaN charging hub delivering 140W fast power with dual 4K video outputs for clean cable-free desk setups.', keywords: ['home office setup', 'charging dock', 'gan charger', 'desk accessories', 'home office'] }
        ]
      }
    ]
  }
];

module.exports = { CATEGORY_DEFS_3 };
