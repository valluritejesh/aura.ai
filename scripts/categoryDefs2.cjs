const CATEGORY_DEFS_2 = [
  // =========================================================================
  // 2. FOOTWEAR
  // =========================================================================
  {
    id: 'cat-footwear',
    name: 'Footwear',
    tag: 'Footwear',
    description: 'Carbon-plate marathon racers, Italian calfskin derbies, waterproof boots, and cushioned walking sneakers.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80',
    subcategories: [
      {
        name: 'Running & Performance Shoes',
        code: 'RUN',
        priceRange: [2999, 16999],
        images: [
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Velocity Lab', 'Kinesis Athletics', 'PulseTech', 'TerraQuest'],
        genders: ['Unisex', 'Men', 'Women'],
        sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11', 'UK 12'],
        colors: [
          { name: 'Onyx Black', hex: '#111111' },
          { name: 'Electric Cyan', hex: '#00FFFF' },
          { name: 'Crimson Red', hex: '#FF0033' },
          { name: 'Pure White', hex: '#FFFFFF' },
          { name: 'Volt Lime', hex: '#CCFF00' }
        ],
        occasions: ['running', 'marathon', 'gym', 'fitness', 'training', 'daily walking', 'sports'],
        styles: ['sporty', 'aerodynamic', 'high performance', 'futuristic'],
        materials: ['Supercritical Nitrogen Foam', 'Engineered Monomesh', 'Full Carbon Fiber Plate', 'Continental Sticky Rubber'],
        useCases: ['Marathon racing', 'Daily 10k road running', 'High intensity gym training', 'Comfortable long walking'],
        seasons: ['All-Season', 'Summer', 'Monsoon'],
        weatherSuitability: ['All-Weather', 'Breathable', 'Water-Resistant', 'Rainy'],
        featuresList: ['Nitrogen-infused midsole', 'Curved carbon fiber propulsion plate', 'Ortholite anti-microbial sockliner', 'Reflective 3M nighttime accents'],
        baseKeywords: ['running shoes', 'running shoes under ₹5000', 'running shoes under 5000', 'black sneakers', 'carbon plate shoe', 'marathon shoe', 'comfortable shoes for long walking', 'gym shoes'],
        items: [
          { name: '{brand} AeroFlex Nitro 3 Carbon Marathon Racer', desc: 'Supercritical nitrogen-infused race shoe equipped with full-length curved carbon plate for record-breaking energy return.', keywords: ['running shoes', 'marathon shoe', 'carbon plate', 'running shoes under 5000', 'performance running', 'comfortable shoes for long walking'] },
          { name: '{brand} Velocity Nimbus Max Cushion Daily Trainer', desc: 'Plush high-stack daily runner engineered with dual-density foam for effortless long distance recovery and marathon training.', keywords: ['running shoes under ₹5000', 'running shoes under 5000', 'comfortable shoes for long walking', 'cushioned running shoes', 'walking shoes'] },
          { name: '{brand} Stealth HydroStride Waterproof Road Runner', desc: 'Seam-sealed stormproof running shoe with HydroShield membrane and wet-traction lugged rubber for rainy monsoon sprints.', keywords: ['running shoes under 5000', 'waterproof running shoes', 'monsoon running shoes', 'black sneakers', 'running shoes'] },
          { name: '{brand} Pulse SpeedLite 5k Fast Tempo Shoe', desc: 'Ultralight featherweight 185g road racing flat designed for 5k/10k tempo paces and track workouts.', keywords: ['running shoes under ₹5000', 'running shoes under 5000', 'lightweight running shoes', 'fast sneakers'] }
        ]
      },
      {
        name: 'Luxury Dress Shoes & Derbies',
        code: 'DRB',
        priceRange: [5499, 32000],
        images: [
          'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Aethelstan & Co.', 'Aurum Bespoke', 'Solace Maison'],
        genders: ['Men'],
        sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
        colors: [
          { name: 'Midnight Black', hex: '#0D0D0D' },
          { name: 'Burnished Tan', hex: '#A0522D' },
          { name: 'Oxblood Cordovan', hex: '#4A0E17' },
          { name: 'Espresso Brown', hex: '#362B28' }
        ],
        occasions: ['wedding', 'beach wedding', 'formal', 'black tie', 'date night', 'boardroom'],
        styles: ['classic', 'heritage', 'bespoke', 'luxury formal'],
        materials: ['Full-Grain Italian Calfskin', 'Goodyear Welted Oak-Bark Leather Sole', 'Vibram Commando Rubber Grip', 'HydroShield Waterproof Treated Upper'],
        useCases: ['Wedding ceremonies', 'Formal gala evenings', 'High-stakes boardroom meetings', 'Luxury date night'],
        seasons: ['All-Season', 'Monsoon', 'Winter'],
        weatherSuitability: ['All-Weather', 'Waterproof', 'Water-Resistant', 'Rainy'],
        featuresList: ['Hand-burnished patina finish', 'Full Goodyear-welted construction', 'Cork footbed moldable to foot', 'HydroShield waterproof membrane lining'],
        baseKeywords: ['formal shoes', 'derby shoes', 'oxford shoes', 'wedding shoes', 'leather dress shoes', 'waterproof formal shoes', 'date night shoes'],
        items: [
          { name: '{brand} HydroShield Waterproof Calfskin Derby', desc: 'Full-grain Italian calfskin derbies engineered with HydroShield internal barrier and Vibram non-slip wet-surface sole for coastal weddings and monsoon galas.', keywords: ['something stylish for a beach wedding', 'waterproof shoes', 'wedding shoes', 'formal shoes', 'derby shoes', 'monsoon formal'] },
          { name: '{brand} Kensington Hand-Burnished Cap-Toe Oxford', desc: 'Timeless formal oxford featuring closed-channel Goodyear welted leather sole and hand-applied museum patina.', keywords: ['wedding shoes', 'oxford shoes', 'formal leather shoes', 'black formal shoes', 'something for a date night'] },
          { name: '{brand} Sovereign Monk Strap Dress Shoes', desc: 'Double buckle monk strap in rich oxblood cordovan leather with solid brass hardware for standout formal occasions.', keywords: ['monk strap shoes', 'wedding shoes', 'formal shoes', 'date night shoes'] }
        ]
      },
      {
        name: 'Casual & Lifestyle Sneakers',
        code: 'SNK',
        priceRange: [1999, 14999],
        images: [
          'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Velocity Lab', 'CyberForge', 'PulseTech', 'Aura Essentials'],
        genders: ['Unisex', 'Men', 'Women'],
        sizes: ['UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
        colors: [
          { name: 'Triple Black', hex: '#000000' },
          { name: 'Clean Chalk White', hex: '#FAF9F6' },
          { name: 'Vintage Grey', hex: '#808080' },
          { name: 'Deep Forest Green', hex: '#1B4D3E' }
        ],
        occasions: ['casual', 'college', 'daily wear', 'streetwear', 'travel', 'walking'],
        styles: ['minimalist', 'retro tennis', 'chunky skate', 'urban sleek'],
        materials: ['Italian Nappa Leather', 'Recycled Suede Panels', 'Natural Rubber Cupsole', 'Memory Foam Insole'],
        useCases: ['College daily outfit', 'Urban street exploring', 'Casual weekend social', 'Comfortable walking'],
        seasons: ['All-Season', 'Summer', 'Spring', 'Autumn'],
        weatherSuitability: ['All-Weather', 'Mild', 'Pleasant'],
        featuresList: ['Hand-stitched cupsole', 'Butter-soft calf leather lining', 'Anatomical arch support insole', 'Water-resistant suede protection'],
        baseKeywords: ['black sneakers', 'sneakers', 'white sneakers', 'college outfit under 3000', 'casual shoes', 'comfortable shoes for long walking', 'lifestyle sneakers'],
        items: [
          { name: '{brand} Monochrome Onyx Minimalist Leather Sneaker', desc: 'Crafted in butter-soft full-grain Nappa leather in a blackout silhouette. Low profile, clean stitchlines, and all-day ergonomic cushioning.', keywords: ['black sneakers', 'sneakers', 'minimalist sneakers', 'black leather sneakers', 'college outfit', 'casual sneakers'] },
          { name: '{brand} Heritage Court Chalk Low-Top', desc: 'Timeless retro tennis court sneaker in pristine white leather with off-white vintage rubber cupsole and cushioned heel counter.', keywords: ['white sneakers', 'casual sneakers', 'college outfit under 3000', 'comfortable shoes for long walking'] },
          { name: '{brand} CyberGlide Chunky Urban Trainer', desc: 'Futuristic multi-layered chunky sneaker combining technical mesh, 3M reflective accents, and exaggerated shock-absorbing midsole.', keywords: ['black sneakers', 'streetwear sneakers', 'chunky sneakers', 'college outfit under 3000'] }
        ]
      },
      {
        name: 'Comfort Walking Shoes',
        code: 'WLK',
        priceRange: [2299, 9999],
        images: [
          'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Velocity Lab', 'TerraQuest', 'Kinesis Athletics', 'Aura Essentials'],
        genders: ['Unisex', 'Men', 'Women'],
        sizes: ['UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
        colors: [
          { name: 'Stealth Black', hex: '#1C1C1C' },
          { name: 'Heather Grey', hex: '#8E8E93' },
          { name: 'Navy Ocean', hex: '#002244' }
        ],
        occasions: ['travel', 'walking', 'daily', 'commute', 'work'],
        styles: ['orthopedic modern', 'slip on', 'breathable', 'comfort'],
        materials: ['Stretchy Engineered Knit', 'EVA Rebound Midsole', 'Memory Foam Arch Cushioning'],
        useCases: ['15,000+ steps daily walking', 'Airport transit and travel', 'Healthcare/standing work shifts'],
        seasons: ['All-Season', 'Summer', 'Spring'],
        weatherSuitability: ['All-Weather', 'Breathable', 'Mild'],
        featuresList: ['Targeted podiatrist-certified arch support', 'Slip-on hands-free entry', 'Featherweight 190g build', 'Shock-absorbing heel crash pad'],
        baseKeywords: ['comfortable shoes for long walking', 'walking shoes', 'comfort sneakers', 'slip on shoes', 'black sneakers', 'travel shoes'],
        items: [
          { name: '{brand} StrataWalk Ergo-Cloud Walking Shoe', desc: 'Engineered specifically for all-day standing and 20,000-step travel days with podiatrist-designed arch cradle and cloud cushioning.', keywords: ['comfortable shoes for long walking', 'walking shoes', 'black sneakers', 'travel essentials', 'all day comfort shoes'] },
          { name: '{brand} EasySlip Hands-Free Stretch Walker', desc: 'Zero-compression breathable knit slip-on with collapsible heel and high-rebound cushioning for effortless long walks.', keywords: ['comfortable shoes for long walking', 'slip on walking shoes', 'travel shoes', 'comfort sneakers'] }
        ]
      },
      {
        name: 'Loafers & Slip-ons',
        code: 'LFR',
        priceRange: [3299, 21999],
        images: [
          'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1582898956334-1184d0c156f6?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Aethelstan & Co.', 'Solace Maison', 'Artisanal Loom'],
        genders: ['Men', 'Unisex'],
        sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
        colors: [
          { name: 'Sand Suede', hex: '#C2B280' },
          { name: 'Navy Blue', hex: '#000080' },
          { name: 'Dark Chocolate', hex: '#3B2F2F' }
        ],
        occasions: ['beach wedding', 'date night', 'resort', 'casual', 'summer party'],
        styles: ['resort chic', 'italian penny loafer', 'belgian loafer', 'smart casual'],
        materials: ['Water-Repellent Hydro Suede', 'Supple Deerskin', 'Flexible Driving Sole'],
        useCases: ['Beach weddings', 'Riviera yacht trips', 'Romantic sunset dinners', 'Smart weekend brunches'],
        seasons: ['Summer', 'Spring', 'All-Season'],
        weatherSuitability: ['Warm', 'Humid', 'Mild'],
        featuresList: ['Unlined construction for barefoot comfort', 'Flexible sacchetto stitching', 'Water-repellent nanotech suede coating', 'Non-slip driving rubber pebbles'],
        baseKeywords: ['loafers', 'suede loafers', 'beach wedding shoes', 'something stylish for a beach wedding', 'driving shoes', 'date night shoes'],
        items: [
          { name: '{brand} Capri Water-Resistant Suede Penny Loafer', desc: 'Sumptuous Italian unlined suede penny loafer treated with water-resistant nano-barrier, tailored for beach weddings and seaside promenades.', keywords: ['something stylish for a beach wedding', 'beach wedding', 'suede loafers', 'loafers', 'resort footwear', 'something for a date night'] },
          { name: '{brand} Riviera Woven Deerskin Driving Moccasin', desc: 'Hand-woven supple deerskin driver with rubber pebble sole offering cloud-like flexibility and casual refinement.', keywords: ['something stylish for a beach wedding', 'driving moccasin', 'casual loafers', 'date night shoes'] }
        ]
      },
      {
        name: 'Leather Chelsea & Ankle Boots',
        code: 'BOT',
        priceRange: [4999, 28000],
        images: [
          'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Obsidian Gear', 'Aethelstan & Co.', 'TerraQuest'],
        genders: ['Men', 'Women', 'Unisex'],
        sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
        colors: [
          { name: 'Matte Obsidian Black', hex: '#0B0B0B' },
          { name: 'Rustic Waxed Brown', hex: '#5C4033' }
        ],
        occasions: ['winter trip', 'date night', 'travel', 'monsoon', 'casual formal'],
        styles: ['rugged luxury', 'minimalist chelsea', 'heritage workboot'],
        materials: ['Waxed Full-Grain Leather', 'Weatherproof Vibram Lug Sole', 'Heavy-Duty Elastic Gusset'],
        useCases: ['Winter trip to Kashmir', 'Monsoon walking', 'Date night styling with dark denim'],
        seasons: ['Winter', 'Monsoon', 'Autumn'],
        weatherSuitability: ['Cold', 'Rainy', 'Snow', 'All-Weather'],
        featuresList: ['Storm-welt construction', 'Wax-impregnated water-resistant leather', 'Heavy-duty pull tabs', 'High-grip Commando tread'],
        baseKeywords: ['boots', 'chelsea boots', 'leather boots', 'winter clothes for Kashmir', 'waterproof boots', 'something for a date night', 'black sneakers'],
        items: [
          { name: '{brand} StormShield Waterproof Leather Chelsea Boot', desc: 'Seamlessly waterproof waxed leather chelsea boots with rugged Vibram lug sole for snow in Kashmir and heavy monsoon city rains.', keywords: ['winter clothes for Kashmir', 'chelsea boots', 'waterproof boots', 'something for a date night', 'leather boots'] }
        ]
      }
    ]
  }
];

module.exports = { CATEGORY_DEFS_2 };
