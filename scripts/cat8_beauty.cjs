const CAT_BEAUTY = {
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
      images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Elysian Skincare', 'PureBotanics', 'Aether Labs'],
      genders: ['Unisex'],
      sizes: ['30ml Dropper', '50ml Value Pack'],
      colors: [{ name: 'Amber Glass', hex: '#FFBF00' }],
      occasions: ['daily skincare', 'morning routine', 'glow'],
      styles: ['clean beauty', 'clinical potency'],
      materials: ['Hyaluronic Acid (2%)', 'Pure Niacinamide (10%)', 'Stabilized Vitamin C'],
      useCases: ['Deep dermal hydration', 'Evening out dark spots'],
      seasons: ['All-Season'],
      weatherSuitability: ['All-Weather'],
      featuresList: ['Quadruple-weight hyaluronic acid matrix', 'Fragrance-free formula'],
      baseKeywords: ['skincare products', 'serum', 'hyaluronic acid', 'face serum', 'vitamin c serum'],
      items: [
        { name: '{brand} Multi-Molecular Hyaluronic Barrier Plumping Serum', desc: 'Clinical 4-layer hyaluronic acid serum combined with soothing peptides to lock deep moisture into thirsty skin cells for 48 hours.', keywords: ['skincare products', 'hyaluronic acid', 'face serum', 'skincare', 'hydration serum'] }
      ]
    },
    {
      name: 'SPF 50+ Sunscreens & Shields',
      code: 'SPF',
      priceRange: [649, 3499],
      images: ['https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Elysian Skincare', 'PureBotanics', 'Aura Essentials'],
      genders: ['Unisex'],
      sizes: ['50ml Pump'],
      colors: [{ name: 'Matte White', hex: '#FFFFFF' }],
      occasions: ['daily', 'beach wedding', 'outdoor', 'summer'],
      styles: ['invisible finish', 'water resistant'],
      materials: ['Zinc Oxide', 'Ceramide Complex'],
      useCases: ['Broad spectrum UVA/UVB protection', 'Invisible layer under makeup'],
      seasons: ['Summer', 'All-Season'],
      weatherSuitability: ['Sunny', 'Humid', 'All-Weather'],
      featuresList: ['SPF 50+ PA++++ broad spectrum', 'Zero white cast on Indian skin'],
      baseKeywords: ['skincare products', 'sunscreen', 'spf 50', 'sunblock', 'something stylish for a beach wedding'],
      items: [
        { name: '{brand} Invisible Matte Shield SPF 50+ PA++++ Sunscreen', desc: 'Ultra-lightweight invisible water-gel sunscreen with zero white cast and 80-minute water resistance for outdoor sports and beach weddings.', keywords: ['skincare products', 'sunscreen', 'spf 50', 'sunblock', 'something stylish for a beach wedding'] }
      ]
    },
    {
      name: 'Luxury Eau de Parfum & Colognes',
      code: 'PRF',
      priceRange: [1999, 18999],
      images: ['https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Aether Labs', 'Solace Maison', 'Aurum Bespoke'],
      genders: ['Unisex', 'Men', 'Women'],
      sizes: ['50ml Extrait', '100ml EDP'],
      colors: [{ name: 'Smoky Glass', hex: '#2E2B2A' }],
      occasions: ['date night', 'wedding', 'evening', 'formal', 'gift'],
      styles: ['niche perfumery', 'sensual woody'],
      materials: ['Natural Mysore Sandalwood', 'Cardamom & Amber'],
      useCases: ['Romantic dinner date night', 'Wedding celebration presence'],
      seasons: ['All-Season', 'Autumn', 'Winter'],
      weatherSuitability: ['All-Weather'],
      featuresList: ['25% High concentration Extrait', '12+ Hour long-lasting sillage'],
      baseKeywords: ['perfume', 'cologne', 'fragrance', 'something for a date night', 'date night', 'luxury scent'],
      items: [
        { name: '{brand} Santal Noir Extrait de Parfum 100ml', desc: 'Magnetic blend of smoky Mysore sandalwood, cardamom, and leather crafted for unforgettable romantic date nights and black-tie evenings.', keywords: ['something for a date night', 'perfume', 'cologne', 'date night', 'fragrance', 'luxury perfume'] }
      ]
    },
    {
      name: 'Restorative Night Creams & Ceramides',
      code: 'NCRM',
      priceRange: [999, 7499],
      images: ['https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Elysian Skincare', 'PureBotanics'],
      genders: ['Unisex'],
      sizes: ['50g Jar'],
      colors: [{ name: 'Frosted Glass', hex: '#EAEAEA' }],
      occasions: ['night routine', 'skincare', 'winter recovery'],
      styles: ['barrier repair', 'dermatology'],
      materials: ['5-Ceramide Essential Complex', 'Encapsulated Retinal (0.05%)', 'Oat Beta-Glucan'],
      useCases: ['Overnight lipid barrier restoration', 'Anti-aging cell renewal'],
      seasons: ['Winter', 'All-Season'],
      weatherSuitability: ['Cold', 'Dry'],
      featuresList: ['Micro-encapsulated retinal with zero irritation', 'Locks in moisture during air-conditioned sleep'],
      baseKeywords: ['skincare products', 'night cream', 'moisturizer', 'ceramide cream', 'anti aging'],
      items: [
        { name: '{brand} Ceramide Barrier Overnight Lipid Recovery Cream', desc: 'Rich lipid-replenishing night cream packed with 5 essential ceramides and peptides to reverse skin dryness and environmental damage.', keywords: ['skincare products', 'night cream', 'moisturizer', 'skincare', 'face cream'] }
      ]
    },
    {
      name: 'Gentle Botanical Foaming Cleansers',
      code: 'CLN',
      priceRange: [599, 2999],
      images: ['https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1000&q=80'],
      brands: ['PureBotanics', 'Elysian Skincare', 'Aura Essentials'],
      genders: ['Unisex'],
      sizes: ['150ml Pump'],
      colors: [{ name: 'Clear Bottle', hex: '#FFFFFF' }],
      occasions: ['daily skincare', 'morning wash', 'gym cleanup'],
      styles: ['pH balanced 5.5', 'gentle wash'],
      materials: ['Green Tea Extract', 'Amino Acid Surfactants', 'Centella Asiatica'],
      useCases: ['Gently removing pollution and SPF without stripping natural oils'],
      seasons: ['All-Season'],
      weatherSuitability: ['All-Weather'],
      featuresList: ['Sulfate-free amino acid foam base', 'Natural skin pH 5.5 balance'],
      baseKeywords: ['skincare products', 'face wash', 'cleanser', 'gentle cleanser', 'skincare'],
      items: [
        { name: '{brand} Green Tea & Amino Acid Calming Foam Cleanser', desc: 'Gentle pH 5.5 balanced facial cleanser that purifies pores of excess oil and sunscreen without drying skin barrier.', keywords: ['skincare products', 'face wash', 'cleanser', 'skincare'] }
      ]
    },
    {
      name: 'Beard Care & Precision Shaving Kits',
      code: 'BRD',
      priceRange: [899, 6999],
      images: ['https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Aethelstan & Co.', 'Solace Maison'],
      genders: ['Men'],
      sizes: ['Complete Grooming Set'],
      colors: [{ name: 'Matte Gunmetal & Sandalwood', hex: '#333333' }],
      occasions: ['grooming', 'date night', 'morning routine', 'gift'],
      styles: ['barbershop luxury', 'traditional safety razor'],
      materials: ['Cold-Pressed Argan & Jojoba Oils', 'Stainless Steel Safety Razor Head'],
      useCases: ['Zero-burn barber grade wet shaving', 'Softening coarse beard hair'],
      seasons: ['All-Season'],
      weatherSuitability: ['All-Weather'],
      featuresList: ['Single-blade zero irritation razor geometry', 'Non-greasy organic argan oil conditioning blend'],
      baseKeywords: ['beard oil', 'shaving kit', 'grooming', 'something for a date night', 'mens grooming'],
      items: [
        { name: '{brand} Artisanal Sandalwood Beard Conditioning Oil & Razor Kit', desc: 'Cold-pressed organic argan beard oil paired with heavy stainless steel single-blade safety razor for immaculate grooming.', keywords: ['beard oil', 'grooming', 'shaving kit', 'something for a date night', 'mens grooming'] }
      ]
    },
    {
      name: 'Hair Styling Clays & Scalp Treatments',
      code: 'HAR',
      priceRange: [749, 3999],
      images: ['https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=80'],
      brands: ['PureBotanics', 'Aether Labs'],
      genders: ['Unisex'],
      sizes: ['100g Matte Tin'],
      colors: [{ name: 'Charcoal Tin', hex: '#222222' }],
      occasions: ['hair styling', 'daily', 'date night', 'college'],
      styles: ['matte texture', 'high hold natural finish'],
      materials: ['Natural Bentonite Clay', 'Beeswax & Rosemary Essential Oil'],
      useCases: ['High volume textured hair styling with zero greasy shine'],
      seasons: ['All-Season', 'Summer', 'Monsoon'],
      weatherSuitability: ['Humid', 'Sweat-Resistant'],
      featuresList: ['All-day pliable hold with reworkable matte finish', 'Water-soluble formula that washes out cleanly in one rinse'],
      baseKeywords: ['hair clay', 'hair styling', 'grooming', 'college outfit under 3000', 'something for a date night'],
      items: [
        { name: '{brand} Bentonite High-Hold Natural Matte Hair Clay', desc: 'Natural bentonite matte clay that delivers strong all-day texture and volume without stiffness or oily sheen.', keywords: ['hair clay', 'hair styling', 'grooming', 'college outfit', 'something for a date night'] }
      ]
    }
  ]
};

module.exports = { CAT_BEAUTY };
