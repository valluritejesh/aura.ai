const CAT_TRAVEL = {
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
        'https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=1000&q=80'
      ],
      brands: ['HydroShield', 'Obsidian Gear', 'TerraQuest', 'Nordik Travel'],
      genders: ['Unisex', 'Men', 'Women'],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: [
        { name: 'Onyx Stealth Black', hex: '#111111' },
        { name: 'Alpine Moss Green', hex: '#3B4D3C' }
      ],
      occasions: ['monsoon', 'rainy commute', 'travel', 'trekking', 'outdoor'],
      styles: ['technical rainwear', 'minimalist shell'],
      materials: ['GORE-TEX Pro 3-Layer Membrane', 'Recycled HydroShield Ripstop Nylon'],
      useCases: ['Heavy tropical monsoon downpours', 'High altitude mountain rain', 'Daily rain bike commute'],
      seasons: ['Monsoon', 'All-Season', 'Autumn'],
      weatherSuitability: ['Waterproof', 'Rainy', 'Stormy', 'Monsoon', 'Windy'],
      featuresList: ['28,000mm hydrostatic waterproof rating', 'Underarm pit-zips for active ventilation', 'Adjustable 3-point storm hood'],
      baseKeywords: ['waterproof jacket for monsoon', 'waterproof jacket', 'rain jacket', 'monsoon coat', 'raincoat', 'travel essentials'],
      items: [
        { name: '{brand} Monsoon Shield 3L GORE-TEX Storm Parka', desc: 'Engineered for torrential tropical monsoon rains with 28,000mm waterproof rating, fully taped seams, and underarm ventilation zips.', keywords: ['waterproof jacket for monsoon', 'waterproof jacket', 'rain jacket', 'monsoon coat', 'raincoat', 'travel essentials'] }
      ]
    },
    {
      name: 'Hardshell Cabin Luggage',
      code: 'LUG',
      priceRange: [5999, 36000],
      images: ['https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Nordik Travel', 'Aethelstan & Co.', 'TerraQuest'],
      genders: ['Unisex'],
      sizes: ['20-inch Cabin', '28-inch Trunk'],
      colors: [{ name: 'Matte Titanium Slate', hex: '#4B5358' }, { name: 'Midnight Obsidian', hex: '#0B0B0B' }],
      occasions: ['travel', 'flight', 'vacation', 'business trip'],
      styles: ['scandinavian luxury', 'aerospace aluminum'],
      materials: ['100% German Makrolon Polycarbonate', 'Hinomoto Silent Wheels'],
      useCases: ['International airline travel', 'Weekend business trips'],
      seasons: ['All-Season'],
      weatherSuitability: ['All-Weather'],
      featuresList: ['Dual TSA combination locks', 'Hinomoto 360-degree silent spinner wheels', 'Ejectable battery pocket'],
      baseKeywords: ['travel essentials', 'cabin luggage', 'suitcase', 'hardshell trolley', 'travel backpack for laptop'],
      items: [
        { name: '{brand} Horizon Pro Polycarbonate Cabin Spinner 20\"', desc: 'Indestructible German Makrolon polycarbonate cabin suitcase with Japanese Hinomoto whisper-wheels and TSA combination locks.', keywords: ['travel essentials', 'cabin luggage', 'travel suitcase', 'hardshell trolley'] }
      ]
    },
    {
      name: 'Compact Travel Organizers & Adapters',
      code: 'ADP',
      priceRange: [599, 4499],
      images: ['https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Nordik Travel', 'TerraQuest', 'Aura Essentials'],
      genders: ['Unisex'],
      sizes: ['Set of 6'],
      colors: [{ name: 'Stealth Black', hex: '#111111' }],
      occasions: ['travel', 'flight', 'packing'],
      styles: ['minimalist organization'],
      materials: ['Ripstop Nylon', 'GaN Semiconductor'],
      useCases: ['Suitcase organization', 'Worldwide universal charging'],
      seasons: ['All-Season'],
      weatherSuitability: ['All-Weather'],
      featuresList: ['Compression zippers saving 40% space', 'Universal 150+ country plug adapter'],
      baseKeywords: ['travel essentials', 'packing cubes', 'travel adapter', 'travel organizer'],
      items: [
        { name: '{brand} Ultralight Compression Packing Cube 6-Piece Set', desc: 'Space-saving expandable travel packing cubes made with waterproof ripstop nylon and reinforced grab handles.', keywords: ['travel essentials', 'packing cubes', 'travel organizer'] }
      ]
    },
    {
      name: 'Weatherproof Travel Duffels',
      code: 'TDUF',
      priceRange: [3999, 18999],
      images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Obsidian Gear', 'TerraQuest', 'Nordik Travel'],
      genders: ['Unisex'],
      sizes: ['50L Expedition', '70L Cargo'],
      colors: [{ name: 'Matte Black Tarpaulin', hex: '#1C1C1C' }],
      occasions: ['travel', 'monsoon travel', 'outdoor'],
      styles: ['rugged expedition', 'weatherproof'],
      materials: ['1000D Waterproof TPU Tarpaulin', 'Alpine Backpack Straps'],
      useCases: ['River expeditions', 'Monsoon road trips'],
      seasons: ['All-Season', 'Monsoon'],
      weatherSuitability: ['Waterproof', 'Mud-Resistant'],
      featuresList: ['Concealable ergonomic backpack harness', 'Indestructible welded TPU seams'],
      baseKeywords: ['travel essentials', 'waterproof duffle', 'travel bag', 'monsoon travel'],
      items: [
        { name: '{brand} Expedition 60L Submersible TPU Travel Duffel', desc: 'Heavy-duty 1000D TPU waterproof cargo duffle with tuck-away backpack straps for rough monsoon expeditions and mountain travel.', keywords: ['travel essentials', 'waterproof duffle', 'expedition bag', 'waterproof jacket for monsoon'] }
      ]
    },
    {
      name: 'Hiking Packs & Hydration',
      code: 'HYD',
      priceRange: [2999, 21999],
      images: ['https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1000&q=80'],
      brands: ['TerraQuest', 'Obsidian Gear'],
      genders: ['Unisex'],
      sizes: ['18L Speed Hike', '32L Alpine'],
      colors: [{ name: 'Alpine Teal', hex: '#008080' }],
      occasions: ['hiking', 'trekking', 'outdoor', 'running'],
      styles: ['alpine technical', 'hydration vest'],
      materials: ['Robic High-Tenacity Ripstop', 'Aerospace Foam Backpanel'],
      useCases: ['High altitude Himalayan treks', 'Trail running hydration'],
      seasons: ['Summer', 'Monsoon'],
      weatherSuitability: ['Water-Resistant', 'Breathable'],
      featuresList: ['Integrated 2.5L insulated hydration reservoir', 'Tensioned trampoline mesh airflow back'],
      baseKeywords: ['hiking backpack', 'hydration pack', 'trekking gear', 'winter clothes for Kashmir'],
      items: [
        { name: '{brand} Apex Alpine 30L Hydration Trekking Pack', desc: 'Technical alpine hiking backpack featuring trampoline ventilated suspension and built-in 2.5L insulated water reservoir.', keywords: ['hiking backpack', 'hydration pack', 'trekking gear', 'travel essentials'] }
      ]
    },
    {
      name: 'Insulated Down Parkas & Thermal Layers',
      code: 'PRK',
      priceRange: [4999, 44000],
      images: ['https://images.unsplash.com/photo-1539533018447-63fcce667823?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Nordik Travel', 'TerraQuest', 'Obsidian Gear'],
      genders: ['Unisex', 'Men', 'Women'],
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [{ name: 'Arctic Glacier', hex: '#B0C4DE' }, { name: 'Stealth Black', hex: '#111111' }],
      occasions: ['winter trip', 'snow', 'travel', 'cold weather'],
      styles: ['sub zero expedition', 'alpine thermal'],
      materials: ['850-Fill Hydrophobic Goose Down', 'Pertex Quantum Ultralight Shell'],
      useCases: ['Kashmir and Ladakh sub-zero winters', 'Snow blizzards'],
      seasons: ['Winter', 'Extreme Cold'],
      weatherSuitability: ['Sub-Zero', 'Snow', 'Freezing Winds'],
      featuresList: ['850-fill power water-repellent down', 'Internal thermal draft tubes'],
      baseKeywords: ['winter clothes for Kashmir', 'down parka', 'snow jacket', 'sub zero coat'],
      items: [
        { name: '{brand} Glacier Shield 850-Fill Alpine Down Parka', desc: 'Expedition-grade 850-fill hydrophobic down parka engineered to lock in heat down to -25°C in snowbound Kashmir.', keywords: ['winter clothes for Kashmir', 'down parka', 'snow jacket', 'sub zero coat'] }
      ]
    },
    {
      name: 'Packable Storm Umbrellas',
      code: 'UMB',
      priceRange: [999, 4999],
      images: ['https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1000&q=80'],
      brands: ['HydroShield', 'Nordik Travel', 'Aura Essentials'],
      genders: ['Unisex'],
      sizes: ['Compact 28cm Folded'],
      colors: [{ name: 'Matte Midnight', hex: '#0B0B0B' }],
      occasions: ['monsoon', 'rainy commute', 'travel'],
      styles: ['windproof engineered'],
      materials: ['210T Teflon Coated Pongee Fabric', 'Fiberglass Ribs'],
      useCases: ['Heavy monsoon gale force wind protection', 'Daily rain carry'],
      seasons: ['Monsoon', 'All-Season'],
      weatherSuitability: ['Waterproof', 'Windproof', 'Stormy'],
      featuresList: ['Windproof double-vented canopy tested to 70 MPH winds', 'One-touch auto open/close'],
      baseKeywords: ['umbrella', 'waterproof jacket for monsoon', 'windproof umbrella', 'monsoon umbrella'],
      items: [
        { name: '{brand} StormForce 70MPH Windproof Auto Umbrella', desc: 'Double-canopy Teflon coated storm umbrella with flexible fiberglass ribs that deflect heavy monsoon wind gusts without inverting.', keywords: ['waterproof jacket for monsoon', 'umbrella', 'windproof umbrella', 'monsoon umbrella', 'travel essentials'] }
      ]
    },
    {
      name: 'Camping & Trekking Shelters',
      code: 'CMP',
      priceRange: [3499, 29000],
      images: ['https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1000&q=80'],
      brands: ['TerraQuest', 'Obsidian Gear'],
      genders: ['Unisex'],
      sizes: ['2-Person Ultralight'],
      colors: [{ name: 'Moss Green', hex: '#556B2F' }],
      occasions: ['camping', 'trekking', 'outdoor'],
      styles: ['ultralight backpacking'],
      materials: ['Silicone-Coated 20D Ripstop Nylon', 'DAC Aluminum Poles'],
      useCases: ['Himalayan wild camping', 'Monsoon trail shelter'],
      seasons: ['All-Season', 'Winter'],
      weatherSuitability: ['Waterproof (5000mm)', 'Snow'],
      featuresList: ['Freestanding geodesic frame', 'Total packed weight under 1.6kg'],
      baseKeywords: ['camping tent', 'trekking gear', 'travel essentials', 'outdoor gear'],
      items: [
        { name: '{brand} TerraQuest Ultralight 2P 4-Season Alpine Tent', desc: 'Featherweight 1.5kg geodesic backpacking tent with silicone rainfly and DAC poles for alpine treks in Kashmir.', keywords: ['camping tent', 'trekking gear', 'travel essentials', 'outdoor gear'] }
      ]
    }
  ]
};

module.exports = { CAT_TRAVEL };
