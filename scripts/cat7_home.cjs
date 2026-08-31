const CAT_HOME = {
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
      images: ['https://images.unsplash.com/photo-1580481077195-c990261176b6?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Solace Living', 'ZenSpace Living', 'CyberForge'],
      genders: ['Unisex'],
      sizes: ['Standard Ergonomic Fit'],
      colors: [{ name: 'Matte Obsidian', hex: '#1A1A1A' }],
      occasions: ['home office', 'work from home', 'coding'],
      styles: ['ergonomic minimalist', 'modern executive'],
      materials: ['Elastomer Mesh', 'Aluminum Base'],
      useCases: ['12+ hours sitting', 'Lower back lumbar support'],
      seasons: ['All-Season'],
      weatherSuitability: ['Indoor', 'Breathable'],
      featuresList: ['Dynamic 3D adaptive lumbar support', '4D adjustable armrests'],
      baseKeywords: ['home office setup', 'ergonomic chair', 'office chair', 'desk chair', 'home office'],
      items: [
        { name: '{brand} ErgoMaster 3D Adaptive Lumbar Mesh Office Chair', desc: 'Engineered for 12+ hour workdays with responsive auto-tuning lumbar support, breathable 3D woven mesh, and 4D adjustable armrests.', keywords: ['home office setup', 'ergonomic chair', 'office chair', 'home office', 'desk chair'] }
      ]
    },
    {
      name: 'Desk Organizers & Leather Mats',
      code: 'DSK',
      priceRange: [999, 7999],
      images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1000&q=80'],
      brands: ['ZenSpace Living', 'Artisanal Loom', 'Solace Living'],
      genders: ['Unisex'],
      sizes: ['Large 90x45cm'],
      colors: [{ name: 'Midnight Black Leather', hex: '#1C1C1C' }],
      occasions: ['home office', 'desk setup', 'work'],
      styles: ['minimalist scandi', 'artisan leather'],
      materials: ['Vegetable Tanned Leather', 'Merino Wool Felt'],
      useCases: ['Home office desk setup', 'Smooth mouse gliding'],
      seasons: ['All-Season'],
      weatherSuitability: ['Indoor'],
      featuresList: ['Water-resistant spill-proof surface', 'Non-slip natural cork backing'],
      baseKeywords: ['home office setup', 'desk pad', 'desk organizer', 'leather desk mat', 'home office'],
      items: [
        { name: '{brand} Artisanal Vegetable-Tanned Leather Desk Pad', desc: 'Large 90x45cm full-grain leather desk pad with natural cork underside and water-resistant finish for clean home office setups.', keywords: ['home office setup', 'desk pad', 'desk mat', 'leather desk mat', 'home office'] }
      ]
    },
    {
      name: 'Precision Coffee Gear',
      code: 'COF',
      priceRange: [1499, 18999],
      images: ['https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Solace Living', 'ZenSpace Living'],
      genders: ['Unisex'],
      sizes: ['600ml Kettle'],
      colors: [{ name: 'Matte Obsidian Black', hex: '#141414' }],
      occasions: ['morning coffee', 'home office', 'gift'],
      styles: ['japanese pour over'],
      materials: ['304 Stainless Steel', 'Titanium Conical Burrs'],
      useCases: ['Specialty pour over brewing', 'Home office morning ritual'],
      seasons: ['All-Season'],
      weatherSuitability: ['Indoor'],
      featuresList: ['Gooseneck spout 90-degree flow', 'Digital PID 1-degree temperature control'],
      baseKeywords: ['coffee maker', 'pour over kettle', 'home office setup', 'coffee gear', 'gift for someone who loves photography'],
      items: [
        { name: '{brand} Artisan Gooseneck Variable Temperature Kettle', desc: 'Precision electric gooseneck kettle with LCD temperature dial and counterbalanced handle for specialty home pour-overs.', keywords: ['home office setup', 'pour over kettle', 'coffee gear', 'kitchen accessories'] }
      ]
    },
    {
      name: 'Luxury Bedding & French Linen',
      code: 'BED',
      priceRange: [2999, 24000],
      images: ['https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Solace Living', 'Artisanal Loom'],
      genders: ['Unisex'],
      sizes: ['Queen Duvet Set'],
      colors: [{ name: 'Oatmeal Natural', hex: '#E6D7C3' }, { name: 'Crisp White', hex: '#FFFFFF' }],
      occasions: ['home relaxation', 'sleep luxury', 'bedroom decor'],
      styles: ['scandi bedroom', 'relaxed french linen'],
      materials: ['100% French Normandy Flax Linen'],
      useCases: ['Temperature regulating deep sleep', 'Resort bedroom aesthetic'],
      seasons: ['All-Season'],
      weatherSuitability: ['Breathable', 'Thermal Regulating'],
      featuresList: ['Pre-washed stone enzyme treatment', 'Thermoregulating open weave'],
      baseKeywords: ['bedding set', 'linen sheets', 'duvet cover', 'home decor', 'luxury bedroom'],
      items: [
        { name: '{brand} Pure French Flax Washed Linen Duvet Set', desc: 'Cloud-soft stonewashed pure French flax linen bedding that breathes naturally for five-star luxury sleep every night.', keywords: ['bedding set', 'linen sheets', 'duvet cover', 'luxury bedroom', 'home decor'] }
      ]
    },
    {
      name: 'Scented Candles & Aromatherapy',
      code: 'CND',
      priceRange: [899, 4999],
      images: ['https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Solace Living', 'Aether Labs'],
      genders: ['Unisex'],
      sizes: ['300g Ceramic Jar'],
      colors: [{ name: 'Matte Stoneware Cream', hex: '#F0ECE1' }],
      occasions: ['date night', 'home relaxation', 'bath ritual'],
      styles: ['artisanal minimalist'],
      materials: ['100% Coconut-Soy Wax', 'Cracking Wooden Wick'],
      useCases: ['Date night ambiance', 'Home office stress relief'],
      seasons: ['All-Season'],
      weatherSuitability: ['Indoor'],
      featuresList: ['Clean soot-free 60-hour burn time', 'Sustainably sourced crackling wooden wick'],
      baseKeywords: ['scented candle', 'aromatherapy', 'something for a date night', 'home office setup', 'luxury candle'],
      items: [
        { name: '{brand} Santal & Smoked Cardamom Wood-Wick Candle', desc: 'Hand-poured coconut-soy candle featuring soothing crackling wooden wick and rich botanical notes of amber and sandalwood.', keywords: ['something for a date night', 'scented candle', 'aromatherapy', 'home office setup', 'date night'] }
      ]
    },
    {
      name: 'Ambient Table Lamps & Architectural Lighting',
      code: 'LMP',
      priceRange: [1899, 16999],
      images: ['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80'],
      brands: ['ZenSpace Living', 'Solace Living'],
      genders: ['Unisex'],
      sizes: ['Compact Cordless Table Lamp'],
      colors: [{ name: 'Anodized Brass', hex: '#CC9933' }],
      occasions: ['home office', 'bedside', 'date night'],
      styles: ['bauhaus lamp', 'cordless architectural'],
      materials: ['Machined Brass & Aluminum', 'Opal Frosted Glass Diffuser'],
      useCases: ['Warm candle-glow bedside light', 'Home office accent glow'],
      seasons: ['All-Season'],
      weatherSuitability: ['Indoor'],
      featuresList: ['Touch-sensitive stepless warm dimming', 'Rechargeable 30 hours cordless battery'],
      baseKeywords: ['table lamp', 'desk lamp', 'home office setup', 'ambient light', 'cordless lamp'],
      items: [
        { name: '{brand} Aurelia Cordless Rechargeable Ambient Table Lamp', desc: 'Sculptural brass touch-dimming cordless table lamp with frosted opal diffuser that casts a warm golden glow anywhere in the home.', keywords: ['home office setup', 'table lamp', 'ambient lighting', 'desk lamp', 'something for a date night'] }
      ]
    },
    {
      name: 'Minimalist Silent Wall Clocks',
      code: 'CLK',
      priceRange: [1299, 7999],
      images: ['https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=1000&q=80'],
      brands: ['ZenSpace Living', 'Solace Living'],
      genders: ['Unisex'],
      sizes: ['30cm Diameter'],
      colors: [{ name: 'Walnut & Matte White', hex: '#5C4033' }],
      occasions: ['home office', 'living room'],
      styles: ['scandinavian wall decor', 'silent sweep'],
      materials: ['Solid American Walnut', 'Silent Quartz Movement'],
      useCases: ['Home office distraction-free timekeeping'],
      seasons: ['All-Season'],
      weatherSuitability: ['Indoor'],
      featuresList: ['Zero-tick whisper silent sweep quartz mechanism'],
      baseKeywords: ['wall clock', 'minimal watch', 'home office setup', 'home decor'],
      items: [
        { name: '{brand} Nordik Silent Walnut Minimalist Wall Clock 30cm', desc: 'Non-ticking silent sweep wall clock precision crafted from solid walnut wood with embossed minimalist hour indices.', keywords: ['home office setup', 'wall clock', 'minimalist clock', 'home decor', 'minimal watch'] }
      ]
    },
    {
      name: 'Artisan Ceramic Drinkware',
      code: 'CRM',
      priceRange: [699, 3999],
      images: ['https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Artisanal Loom', 'Solace Living'],
      genders: ['Unisex'],
      sizes: ['350ml Ceramic Mug Set (Pair)'],
      colors: [{ name: 'Speckled Sand Glaze', hex: '#E2D4B7' }],
      occasions: ['morning coffee', 'home office', 'gift'],
      styles: ['wabi sabi handmade'],
      materials: ['Stoneware Clay', 'Lead-Free Matte Glaze'],
      useCases: ['Specialty morning coffee companion'],
      seasons: ['All-Season'],
      weatherSuitability: ['Indoor'],
      featuresList: ['Hand-thrown on potter wheel with reactive glaze'],
      baseKeywords: ['coffee mug', 'ceramic mug', 'home office setup', 'handmade pottery'],
      items: [
        { name: '{brand} Wabi-Sabi Handcrafted Stoneware Coffee Mug Pair', desc: 'Hand-thrown speckled stoneware ceramic mugs with tactile raw base and satin reactive glaze for mindful coffee mornings.', keywords: ['home office setup', 'coffee mug', 'ceramic cup', 'home accessories'] }
      ]
    }
  ]
};

module.exports = { CAT_HOME };
