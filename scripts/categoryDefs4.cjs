const CATEGORY_DEFS_4 = [
  // =========================================================================
  // 5. TRAVEL & OUTDOOR
  // =========================================================================
  {
    id: 'cat-travel-outdoor',
    name: 'Travel & Outdoor',
    tag: 'Outdoor',
    description: 'Monsoon rain shells, hardshell luggage, packable down parkas, and alpine hydration packs.',
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=1000&q=80',
    subcategories: [
      {
        name: 'Waterproof Rain & Monsoon Jackets',
        code: 'RAIN',
        priceRange: [3499, 28000],
        images: [
          'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['HydroShield', 'Obsidian Gear', 'TerraQuest', 'Nordik Travel'],
        genders: ['Unisex', 'Men', 'Women'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: [
          { name: 'Onyx Stealth Black', hex: '#111111' },
          { name: 'Alpine Moss Green', hex: '#3B4D3C' },
          { name: 'Monsoon Navy', hex: '#0B1D3A' },
          { name: 'Safety Ochre', hex: '#E5A93B' }
        ],
        occasions: ['monsoon', 'rainy commute', 'travel', 'trekking', 'outdoor', 'hiking'],
        styles: ['technical rainwear', 'minimalist shell', 'outdoor performance'],
        materials: ['GORE-TEX Pro 3-Layer Membrane', 'Recycled HydroShield Ripstop Nylon', 'Fully Taped Seams', 'YKK AquaGuard Waterproof Zips'],
        useCases: ['Heavy tropical monsoon downpours', 'High altitude mountain rain and winds', 'Daily rain bike commute', 'Packable travel rain shell'],
        seasons: ['Monsoon', 'All-Season', 'Autumn', 'Spring'],
        weatherSuitability: ['Waterproof', 'Rainy', 'Stormy', 'Monsoon', 'Windy'],
        featuresList: ['28,000mm hydrostatic waterproof head rating', 'Underarm pit-zips for active ventilation', 'Adjustable 3-point storm hood with laminated brim', 'Packable into chest pocket with carabiner loop', 'Breathable microporous membrane preventing sweat buildup'],
        baseKeywords: ['waterproof jacket for monsoon', 'waterproof jacket', 'rain jacket', 'monsoon coat', 'raincoat', 'weatherproof jacket', 'travel essentials', 'windproof shell'],
        items: [
          { name: '{brand} Monsoon Shield 3L GORE-TEX Storm Parka', desc: 'Engineered for torrential tropical monsoon rains with 28,000mm waterproof rating, fully taped seams, and underarm ventilation zips.', keywords: ['waterproof jacket for monsoon', 'waterproof jacket', 'rain jacket', 'monsoon coat', 'raincoat', 'weatherproof jacket', 'travel essentials'] },
          { name: '{brand} TorrentPack Ultralight Packable Rain Shell', desc: 'Featherlight 220g 2.5L waterproof rain jacket that packs down to fist size for unpredictable monsoon travels and outdoor hikes.', keywords: ['waterproof jacket for monsoon', 'packable rain jacket', 'travel essentials', 'lightweight raincoat', 'waterproof jacket'] },
          { name: '{brand} StormCommute Urban Waterproof Longline Trench', desc: 'Minimalist sleek waterproof trench coat with magnetic closures and reflective detail tailored for wet-weather city commutes.', keywords: ['waterproof jacket for monsoon', 'waterproof trench coat', 'monsoon rain coat', 'smart raincoat'] }
        ]
      },
      {
        name: 'Hardshell Cabin Luggage',
        code: 'LUG',
        priceRange: [5999, 36000],
        images: [
          'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1581553680321-4fffae59fccd?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Nordik Travel', 'Aethelstan & Co.', 'TerraQuest', 'Solace Maison'],
        genders: ['Unisex'],
        sizes: ['20-inch Cabin', '24-inch Medium Check-in', '28-inch Large Trunk'],
        colors: [
          { name: 'Matte Titanium Slate', hex: '#4B5358' },
          { name: 'Midnight Obsidian', hex: '#0B0B0B' },
          { name: 'Champagne Sand', hex: '#D7C4B7' }
        ],
        occasions: ['travel', 'flight', 'vacation', 'business trip', 'wedding travel'],
        styles: ['scandinavian luxury', 'aerospace aluminum', 'minimalist sleek'],
        materials: ['100% German Makrolon Polycarbonate', 'Anodized Aircraft Aluminum Frame', 'Whisper-Quiet 360 Hinomoto Wheels'],
        useCases: ['International airline travel', 'Weekend business trips', 'Destination wedding luggage'],
        seasons: ['All-Season'],
        weatherSuitability: ['All-Weather', 'Water-Resistant'],
        featuresList: ['Dual TSA-approved biometric combination locks', 'Japanese Hinomoto 360-degree silent spinner wheels', 'Integrated ejectable power bank pocket', 'Internal compression divider system with laundry bag'],
        baseKeywords: ['travel essentials', 'cabin luggage', 'suitcase', 'hardshell trolley', 'travel backpack for laptop', 'luggage bag'],
        items: [
          { name: '{brand} Horizon Pro Polycarbonate Cabin Spinner 20\"', desc: 'Indestructible German Makrolon polycarbonate cabin suitcase with Japanese Hinomoto whisper-wheels and TSA combination locks.', keywords: ['travel essentials', 'cabin luggage', 'travel suitcase', 'hardshell trolley', 'travel gear'] }
        ]
      },
      {
        name: 'Compact Travel Organizers & Adapters',
        code: 'ADP',
        priceRange: [599, 4499],
        images: [
          'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Nordik Travel', 'TerraQuest', 'Aura Essentials'],
        genders: ['Unisex'],
        sizes: ['One Size', 'Set of 6'],
        colors: [
          { name: 'Stealth Black', hex: '#111111' },
          { name: 'Slate Grey', hex: '#666666' }
        ],
        occasions: ['travel', 'flight', 'packing', 'trip', 'monsoon'],
        styles: ['minimalist organization', 'lightweight compact'],
        materials: ['Water-Resistant Ripstop Nylon', 'GaN Fast-Charging Semiconductor', 'YKK Zippers'],
        useCases: ['Suitcase organization', 'Worldwide universal electrical charging', 'Toiletry and cable management'],
        seasons: ['All-Season'],
        weatherSuitability: ['All-Weather', 'Water-Resistant'],
        featuresList: ['Compression zipper saving 40% luggage space', 'Universal 150+ country plug adapter with 65W GaN USB-C', 'Waterproof TPU lined wash bag'],
        baseKeywords: ['travel essentials', 'packing cubes', 'travel adapter', 'travel organizer', 'travel backpack for laptop', 'toiletry bag'],
        items: [
          { name: '{brand} Ultralight Compression Packing Cube 6-Piece Set', desc: 'Space-saving expandable travel packing cubes made with waterproof ripstop nylon and reinforced grab handles.', keywords: ['travel essentials', 'packing cubes', 'travel organizer', 'travel luggage'] },
          { name: '{brand} Universal 65W GaN Fast Charger Global Travel Adapter', desc: 'All-in-one universal travel adapter with dual USB-C PD 65W fast charging ports compatible in over 150 countries.', keywords: ['travel essentials', 'travel adapter', 'fast charger', 'travel gear'] }
        ]
      }
    ]
  },

  // =========================================================================
  // 6. SPORTS & FITNESS
  // =========================================================================
  {
    id: 'cat-sports-fitness',
    name: 'Sports & Fitness',
    tag: 'Fitness',
    description: 'Silver-ion antimicrobial activewear, compression gear, high-density yoga mats, and recovery tools.',
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=1000&q=80',
    subcategories: [
      {
        name: 'Performance Training Tees & Tanks',
        code: 'TEE',
        priceRange: [799, 3999],
        images: [
          'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Kinesis Athletics', 'Velocity Lab', 'PulseTech', 'Aura Essentials'],
        genders: ['Men', 'Women', 'Unisex'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: [
          { name: 'Onyx Black', hex: '#111111' },
          { name: 'Charcoal Heather', hex: '#3B3B3B' },
          { name: 'Electric Cobalt', hex: '#0047AB' },
          { name: 'Sage Mint', hex: '#8FBC8F' }
        ],
        occasions: ['gym', 'workout', 'running', 'fitness', 'training', 'marathon'],
        styles: ['athletic athletic', 'seamless', 'minimalist activewear'],
        materials: ['Silver-Ion Infused Antimicrobial Poly', 'Micro-Perforated BreatheFlex Spandex', 'Recycled Ocean Polyester'],
        useCases: ['Intense HIIT workouts', 'Weightlifting sessions', 'Humid weather running', 'Gym clothes'],
        seasons: ['All-Season', 'Summer', 'Monsoon'],
        weatherSuitability: ['Breathable', 'Quick Dry', 'All-Weather'],
        featuresList: ['Permanent Silver-Ion anti-odor treatment', '4-Way mechanical flex recovery', 'Flatlock zero-chafing ergonomic seams', 'Laser-cut ventilation matrix across upper back'],
        baseKeywords: ['gym clothes', 'workout clothes', 'gym t-shirt', 'fitness apparel', 'training tee', 'running shoes under 5000', 'sports wear'],
        items: [
          { name: '{brand} Silver-Ion Seamless Anti-Odor Training Tee', desc: 'Engineered with pure silver-ion threads to permanently kill workout odors, featuring seamless 4-way stretch for unrestricted lifting.', keywords: ['gym clothes', 'workout clothes', 'gym t-shirt', 'fitness shirt', 'training clothes', 'athletic tee'] },
          { name: '{brand} BreatheFlex Micro-Ventilated Running Tank', desc: 'Featherweight breathable gym singlet with laser-cut sweat mapped ventilation zones for marathon training and hot gym sessions.', keywords: ['gym clothes', 'workout singlet', 'gym tank top', 'running tank', 'fitness wear'] }
        ]
      },
      {
        name: 'Gym Shorts & Compression Tights',
        code: 'CMPR',
        priceRange: [999, 4999],
        images: [
          'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Kinesis Athletics', 'Velocity Lab', 'PulseTech'],
        genders: ['Men', 'Women', 'Unisex'],
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [
          { name: 'Matte Black', hex: '#111111' },
          { name: 'Dark Slate', hex: '#2F4F4F' }
        ],
        occasions: ['gym', 'running', 'squats', 'crossfit', 'workout'],
        styles: ['athletic 2-in-1', 'compression', 'high performance'],
        materials: ['Hydro-Stretch Poly Spandex', 'Anti-Chafing Compression Liner'],
        useCases: ['Heavy leg day training', 'Long distance running', 'Recovery and muscle blood flow'],
        seasons: ['All-Season'],
        weatherSuitability: ['Breathable', 'Quick Dry'],
        featuresList: ['Concealed sweatproof phone pocket in liner', 'Towel/shirt pass-through waistband loop', 'Reinforced gusset for deep squats'],
        baseKeywords: ['gym clothes', 'gym shorts', 'compression tights', 'workout shorts', 'fitness shorts', 'running shorts'],
        items: [
          { name: '{brand} Apex 2-in-1 Compression Liner Training Shorts', desc: 'Durable 7-inch shell shorts with built-in anti-chafing compression liner and bounce-free phone holster for intense gym workouts.', keywords: ['gym clothes', 'gym shorts', 'workout shorts', 'fitness wear', 'running shorts'] }
        ]
      },
      {
        name: 'Recovery Foam Rollers & Massage Guns',
        code: 'RCV',
        priceRange: [1299, 14999],
        images: [
          'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['PulseTech', 'Kinesis Athletics', 'Velocity Lab'],
        genders: ['Unisex'],
        sizes: ['Standard Unit'],
        colors: [
          { name: 'Matte Black', hex: '#111111' },
          { name: 'Deep Space Grey', hex: '#333333' }
        ],
        occasions: ['post workout', 'recovery', 'gym', 'home fitness', 'travel'],
        styles: ['high tech recovery', 'physio grade'],
        materials: ['High-Torque Brushless Motor', 'High-Density EPP Foam', 'Aerospace Aluminum Casing'],
        useCases: ['Post-leg day muscle soreness relief', 'Deep tissue myofascial release', 'Pre-run warmup activation'],
        seasons: ['All-Season'],
        weatherSuitability: ['Indoor'],
        featuresList: ['Brushless 3200 RPM motor with 12mm deep amplitude', 'Whisper-quiet <40dB sound technology', '6 Interchangeable medical-grade silicone heads'],
        baseKeywords: ['gym clothes', 'massage gun', 'foam roller', 'muscle recovery', 'gym accessories', 'fitness equipment'],
        items: [
          { name: '{brand} PulsePro Deep-Tissue Percussion Massage Gun', desc: 'Quiet high-torque brushless massage gun delivering 3200 RPM deep muscle relief to dissolve soreness after tough gym workouts.', keywords: ['gym accessories', 'massage gun', 'recovery tool', 'fitness gift', 'gym clothes'] }
        ]
      }
    ]
  },

  // =========================================================================
  // 7. HOME
  // =========================================================================
  {
    id: 'cat-home',
    name: 'Home',
    tag: 'Home',
    description: 'Ergonomic mesh chairs, precision pour-over coffee gear, organic linen bedding, and minimal desk accessories.',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1000&q=80',
    subcategories: [
      {
        name: 'Ergonomic Mesh Office Chairs',
        code: 'CHR',
        priceRange: [8999, 65000],
        images: [
          'https://images.unsplash.com/photo-1580481077195-c990261176b6?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Solace Living', 'ZenSpace Living', 'CyberForge'],
        genders: ['Unisex'],
        sizes: ['Standard Ergonomic Fit', 'High-Back Executive'],
        colors: [
          { name: 'Matte Obsidian', hex: '#1A1A1A' },
          { name: 'Cool Mineral Grey', hex: '#A9A9A9' },
          { name: 'Midnight Slate', hex: '#2F4F4F' }
        ],
        occasions: ['home office', 'work from home', 'coding', 'study', 'gaming'],
        styles: ['ergonomic minimalist', 'modern executive', 'architectural'],
        materials: ['Self-Supporting Breathable Elastomer Mesh', 'Die-Cast Polished Aluminum Base', 'Class-4 KGS Gas Lift Cylinder'],
        useCases: ['12+ hours daily home office sitting', 'Lower back lumbar support and posture correction', 'Executive desk setups'],
        seasons: ['All-Season'],
        weatherSuitability: ['Indoor', 'Breathable'],
        featuresList: ['Dynamic 3D adaptive lumbar support tracking spinal curve', '4D multi-directional adjustable armrests', 'Synchro-tilt recline mechanism with 4 lockable angles', '135-degree lounge reclining tension control'],
        baseKeywords: ['home office setup', 'ergonomic chair', 'office chair', 'desk chair', 'home office', 'desk accessories', 'lumbar support chair'],
        items: [
          { name: '{brand} ErgoMaster 3D Adaptive Lumbar Mesh Office Chair', desc: 'Engineered for 12+ hour workdays with responsive auto-tuning lumbar support, breathable 3D woven mesh, and 4D adjustable armrests.', keywords: ['home office setup', 'ergonomic chair', 'office chair', 'home office', 'desk chair', 'lumbar support'] },
          { name: '{brand} Sovereign Executive High-Back Task Chair', desc: 'Die-cast aluminum executive task chair with synchro-tilt reclining, waterfall seat edge, and adjustable headrest for productive setups.', keywords: ['home office setup', 'executive chair', 'office chair', 'home office setup'] }
        ]
      },
      {
        name: 'Desk Organizers & Leather Mats',
        code: 'DSK',
        priceRange: [999, 7999],
        images: [
          'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['ZenSpace Living', 'Artisanal Loom', 'Solace Living', 'Aura Essentials'],
        genders: ['Unisex'],
        sizes: ['Medium 70x35cm', 'Large 90x45cm Desk Pad'],
        colors: [
          { name: 'Midnight Black Leather', hex: '#1C1C1C' },
          { name: 'Walnut Saddle Tan', hex: '#8B4513' },
          { name: 'Charcoal Merino Wool Felt', hex: '#363636' }
        ],
        occasions: ['home office', 'desk setup', 'work', 'study', 'minimalist aesthetic'],
        styles: ['minimalist scandi', 'artisan leather', 'workspace zen'],
        materials: ['Top-Grain Vegetable Tanned Leather', 'Natural Merino Wool Felt', 'Solid Walnut Wood Trays'],
        useCases: ['Home office desk setup', 'Smooth mouse gliding and desk surface protection', 'Cable and stationery decluttering'],
        seasons: ['All-Season'],
        weatherSuitability: ['Indoor'],
        featuresList: ['Water-resistant spill-proof surface treatment', 'Natural non-slip natural cork backing', 'Integrated magnetic cable organizer channel'],
        baseKeywords: ['home office setup', 'desk pad', 'desk organizer', 'leather desk mat', 'home office', 'minimalist desk'],
        items: [
          { name: '{brand} Artisanal Vegetable-Tanned Leather Desk Pad', desc: 'Large 90x45cm full-grain leather desk pad with natural cork underside and water-resistant finish for clean home office setups.', keywords: ['home office setup', 'desk pad', 'desk mat', 'leather desk mat', 'home office'] }
        ]
      },
      {
        name: 'Precision Coffee Gear',
        code: 'COF',
        priceRange: [1499, 18999],
        images: [
          'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Solace Living', 'ZenSpace Living', 'Artisanal Loom'],
        genders: ['Unisex'],
        sizes: ['600ml Kettle', 'Single Dose Grinder'],
        colors: [
          { name: 'Matte Obsidian Black', hex: '#141414' },
          { name: 'Brushed Stainless', hex: '#C0C0C0' }
        ],
        occasions: ['morning coffee', 'home office', 'weekend ritual', 'gift'],
        styles: ['japanese pour over', 'precision minimalist'],
        materials: ['Food-Grade 304 Stainless Steel', 'Titanium Coated 48mm Conical Burrs', 'Natural Walnut Wood Accents'],
        useCases: ['Specialty manual coffee brewing', 'Home office morning energy ritual', 'Gift for coffee enthusiasts'],
        seasons: ['All-Season'],
        weatherSuitability: ['Indoor'],
        featuresList: ['Gooseneck spout with 90-degree laminar water flow', 'Digital PID 1-degree temperature control', 'Titanium conical burrs with 40 micro-click grind settings'],
        baseKeywords: ['coffee maker', 'pour over kettle', 'home office setup', 'coffee grinder', 'coffee gear', 'gift for someone who loves photography'],
        items: [
          { name: '{brand} Artisan Gooseneck Variable Temperature Kettle', desc: 'Precision electric gooseneck kettle with LCD temperature dial and counterbalanced handle for specialty home pour-overs.', keywords: ['home office setup', 'pour over kettle', 'coffee gear', 'kitchen accessories'] }
        ]
      }
    ]
  }
];

module.exports = { CATEGORY_DEFS_4 };
