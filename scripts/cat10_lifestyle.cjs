const CAT_LIFESTYLE = {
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
      images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Chronos & Co.', 'Solace Maison', 'Aethelstan & Co.'],
      genders: ['Unisex', 'Men', 'Women'],
      sizes: ['38mm Dress', '40mm Classic'],
      colors: [{ name: 'Silver / White Dial', hex: '#F5F5F5' }, { name: 'Midnight Black', hex: '#1C1C1C' }],
      occasions: ['formal', 'date night', 'beach wedding', 'daily', 'gift', 'college'],
      styles: ['bauhaus', 'minimalist luxury', 'understated classic'],
      materials: ['316L Stainless Steel', 'Double-Domed Sapphire Crystal', 'Italian Calfskin Strap'],
      useCases: ['Understated minimalist luxury accessory', 'Formal wedding attire pairing', 'Date night watch'],
      seasons: ['All-Season'],
      weatherSuitability: ['All-Weather', 'Water-Resistant (50M)'],
      featuresList: ['Anti-reflective sapphire crystal glass', 'Ultra-slim 7.2mm case profile', 'Automatic mechanical movement'],
      baseKeywords: ['minimal watch', 'minimalist watch', 'watch', 'analog watch', 'automatic watch', 'something stylish for a beach wedding', 'something for a date night', 'gift for someone who loves photography'],
      items: [
        { name: '{brand} Bauhaus Minimalist Sapphire Automatic Watch', desc: 'Clean, understated 38mm bauhaus dial framed by scratchproof double-domed sapphire crystal and Italian leather strap for timeless elegance.', keywords: ['minimal watch', 'minimalist watch', 'watch', 'automatic watch', 'something stylish for a beach wedding', 'something for a date night', 'analog watch'] }
      ]
    },
    {
      name: 'Vacuum Insulated Water Bottles',
      code: 'BTL',
      priceRange: [899, 3999],
      images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Nordik Travel', 'TerraQuest', 'Aura Essentials'],
      genders: ['Unisex'],
      sizes: ['600ml Slim', '950ml Wide Mouth'],
      colors: [{ name: 'Matte Obsidian Black', hex: '#111111' }, { name: 'Glacier White', hex: '#FFFFFF' }],
      occasions: ['travel', 'gym', 'college', 'outdoor'],
      styles: ['minimalist drinkware'],
      materials: ['18/8 Pro Stainless Steel', 'BPA-Free Flex Cap'],
      useCases: ['Keeping water freezing cold for 24 hours', 'Gym and college backpack bottle'],
      seasons: ['All-Season'],
      weatherSuitability: ['All-Weather'],
      featuresList: ['Double-wall vacuum insulation (24h cold, 12h hot)', '100% leakproof flex cap'],
      baseKeywords: ['water bottle', 'insulated bottle', 'travel essentials', 'gym clothes', 'college outfit under 3000'],
      items: [
        { name: '{brand} HydroTherm 24H Vacuum Insulated Flask 750ml', desc: 'Double-wall pro stainless steel thermal flask that keeps beverages icy cold for 24 hours in hot summer weather and boiling hot for 12 hours.', keywords: ['travel essentials', 'water bottle', 'insulated flask', 'gym accessories', 'college outfit'] }
      ]
    },
    {
      name: 'Leather Bound Notebooks & Pens',
      code: 'NTB',
      priceRange: [799, 5999],
      images: ['https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Aethelstan & Co.', 'Solace Maison', 'Artisanal Loom'],
      genders: ['Unisex'],
      sizes: ['A5 Hardcover Grid', 'Pocket Journal + Brass Pen'],
      colors: [{ name: 'Espresso Full-Grain Leather', hex: '#3B2F2F' }],
      occasions: ['journaling', 'home office', 'gift', 'travel', 'college'],
      styles: ['heirloom stationery', 'artisan leather'],
      materials: ['100 GSM Bleed-Proof Acid-Free Paper', 'Full-Grain Horween Leather Cover', 'Solid Machined Brass Rollerball'],
      useCases: ['Daily bullet journaling and ideation', 'Executive meeting notes', 'Gift for writers and creatives'],
      seasons: ['All-Season'],
      weatherSuitability: ['Indoor'],
      featuresList: ['Lies completely flat 180 degrees', 'Fountain-pen friendly 100 GSM ink-resistant paper', 'Integrated leather pen loop and ribbon bookmark'],
      baseKeywords: ['notebook', 'journal', 'leather journal', 'home office setup', 'gift for someone who loves photography', 'fountain pen'],
      items: [
        { name: '{brand} Heirloom Full-Grain Leather Refillable Journal & Brass Pen', desc: 'Handcrafted Horween leather refillable A5 journal containing 100 GSM ink-proof paper paired with solid machined brass rollerball pen.', keywords: ['gift for someone who loves photography', 'leather journal', 'notebook', 'home office setup', 'stationery gift'] }
      ]
    },
    {
      name: 'Everyday Carry Multi-Tools',
      code: 'EDC',
      priceRange: [1299, 11999],
      images: ['https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Obsidian Gear', 'TerraQuest'],
      genders: ['Unisex'],
      sizes: ['Pocket Multi-Tool 16-in-1', 'Titanium Pry Bar EDC'],
      colors: [{ name: 'Stonewashed Titanium', hex: '#696969' }, { name: 'Black Oxide Steel', hex: '#1C1C1C' }],
      occasions: ['edc', 'outdoor', 'travel', 'diy', 'gift'],
      styles: ['precision machined EDC', 'tactical utility'],
      materials: ['Grade 5 Titanium & 440C Stainless Steel', 'Tungsten Carbide Wire Cutters'],
      useCases: ['Emergency repairs and gear adjustments', 'Unboxing and package slicing', 'Outdoor adventure tool'],
      seasons: ['All-Season'],
      weatherSuitability: ['All-Weather', 'Rust-Proof'],
      featuresList: ['One-handed accessible locking blades and pliers', 'Replaceable tungsten carbide wire cutters', 'Pocket-clip deep carry design'],
      baseKeywords: ['multi tool', 'pocket knife', 'edc gear', 'travel essentials', 'gift for someone who loves photography'],
      items: [
        { name: '{brand} Titanium 16-in-1 One-Hand Deploy EDC Multi-Tool', desc: 'Machined titanium pocket multi-tool with spring-action pliers, stainless locking knife, scissors, and bottle opener for daily gear readiness.', keywords: ['multi tool', 'edc gear', 'travel essentials', 'gift for someone who loves photography', 'outdoor tool'] }
      ]
    },
    {
      name: 'Scented Room Diffusers',
      code: 'DIF',
      priceRange: [999, 6499],
      images: ['https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Solace Living', 'Aether Labs'],
      genders: ['Unisex'],
      sizes: ['200ml Glass Decanter + 8 Reeds'],
      colors: [{ name: 'Amber Smoked Glass', hex: '#79443B' }],
      occasions: ['home fragrance', 'date night', 'home office', 'living room'],
      styles: ['apothecary luxury', 'reed diffuser'],
      materials: ['Alcohol-Free Botanical Fragrance Oil', 'Natural Rattan Porous Reeds'],
      useCases: ['Continuous luxury aroma filling 400 sq ft room for 90 days', 'Home office calm focus environment'],
      seasons: ['All-Season'],
      weatherSuitability: ['Indoor'],
      featuresList: ['90-day long-lasting slow diffusion rate', 'Alcohol-free formula preventing quick evaporation', 'Includes heavy architectural glass decanter'],
      baseKeywords: ['room diffuser', 'reed diffuser', 'home fragrance', 'something for a date night', 'home office setup'],
      items: [
        { name: '{brand} Santal & Crisp Cedarwood Luxury Reed Diffuser 200ml', desc: 'Smoked amber glass reed diffuser releasing warm therapeutic notes of cedar, white amber, and eucalyptus for continuous home luxury.', keywords: ['room diffuser', 'reed diffuser', 'home fragrance', 'something for a date night', 'home office setup'] }
      ]
    },
    {
      name: 'Sustainable Canvas Totes',
      code: 'TOT',
      priceRange: [699, 3999],
      images: ['https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Artisanal Loom', 'Aura Essentials', 'Nordik Travel'],
      genders: ['Unisex'],
      sizes: ['Large 22L Daily Tote'],
      colors: [{ name: 'Raw Natural Ecru', hex: '#FDFBF7' }, { name: 'Washed Black', hex: '#262626' }],
      occasions: ['college', 'shopping', 'weekend market', 'beach wedding', 'daily'],
      styles: ['eco minimalist', 'heavy canvas tote'],
      materials: ['16oz Heavy Organic Cotton Canvas', 'Reinforced Full-Grain Leather Handles'],
      useCases: ['College books and laptop daily hauling', 'Farmer market weekend groceries', 'Casual beach day tote'],
      seasons: ['All-Season', 'Summer'],
      weatherSuitability: ['All-Weather'],
      featuresList: ['Heavy 16oz cotton canvas holding up to 15kg load', 'Internal zipper security pocket for phone and keys', 'Water-resistant coated base panel'],
      baseKeywords: ['canvas tote', 'tote bag', 'college outfit under 3000', 'something stylish for a beach wedding', 'eco bag'],
      items: [
        { name: '{brand} Heavyweight 16oz Organic Canvas Market Tote', desc: 'Indestructible 16oz organic cotton canvas shoulder tote with reinforced leather handles and internal zipper valuables pocket.', keywords: ['canvas tote', 'tote bag', 'college outfit under 3000', 'college bag', 'something stylish for a beach wedding'] }
      ]
    }
  ]
};

module.exports = { CAT_LIFESTYLE };
