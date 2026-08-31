const CATEGORY_DEFS = [
  // =========================================================================
  // 1. FASHION
  // =========================================================================
  {
    id: 'cat-fashion',
    name: 'Fashion',
    tag: 'Apparel',
    description: 'Bespoke tailoring, breathable resort wear, weatherproof parkas, and designer knitwear.',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1000&q=80',
    subcategories: [
      {
        name: "Men's Suits & Blazers",
        code: 'SUIT',
        priceRange: [7499, 45000],
        images: [
          'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Aethelstan & Co.', 'Aurum Bespoke', 'Solace Maison', 'Artisanal Loom'],
        genders: ['Men'],
        sizes: ['38R', '40R', '42R', '44R', '46R'],
        colors: [
          { name: 'Navy Blue', hex: '#0A192F' },
          { name: 'Charcoal Grey', hex: '#2A2E35' },
          { name: 'Midnight Black', hex: '#111111' },
          { name: 'Sand Beige', hex: '#D2B48C' },
          { name: 'Olive Green', hex: '#556B2F' }
        ],
        occasions: ['wedding', 'beach wedding', 'formal', 'date night', 'cocktail', 'business formal', 'celebration'],
        styles: ['classic', 'tailored', 'luxury', 'modern formal', 'sophisticated', 'elegant'],
        materials: ['Super 130s Italian Wool', 'Irish Breathable Linen', 'Silk Wool Blend', 'HydroShield Treated Cashmere'],
        useCases: ['Beach wedding guest', 'Cocktail galas', 'Executive meetings', 'Formal evening dinner'],
        seasons: ['All-Season', 'Summer', 'Autumn', 'Winter'],
        weatherSuitability: ['All-Weather', 'Mild', 'Humid', 'Cool'],
        featuresList: ['Half-canvas construction', 'Pick-stitched lapels', 'Bemberg cupro lining', 'Horn buttons', 'Wrinkle recovery fabric'],
        baseKeywords: ['suit', 'blazer', 'wedding suit', 'formal wear', 'beach wedding', 'tuxedo', 'coat', 'jacket', 'date night outfit'],
        items: [
          { name: '{brand} Amalfi Breeze Linen Blazer', desc: 'Ultralight unconstructed blazer woven from pure Irish linen, designed for coastal weddings and warm climate elegance.', keywords: ['something stylish for a beach wedding', 'beach wedding', 'linen blazer', 'summer wedding', 'breathable blazer', 'pastel blazer'] },
          { name: '{brand} Sartorial Super 130s Wool Suit', desc: 'Hand-tailored two-piece suit crafted from Italian Super 130s virgin wool with natural stretch and wrinkle resistance.', keywords: ['formal suit', 'wedding suit', 'luxury suit', 'business suit', 'gentleman attire'] },
          { name: '{brand} Midnight Velvet Evening Jacket', desc: 'Opulent silk-blend velvet dinner jacket with satin peak lapels for black-tie galas and luxury date nights.', keywords: ['something for a date night', 'date night', 'velvet jacket', 'evening wear', 'black tie', 'party wear'] },
          { name: '{brand} WeatherShield Travel Blazer', desc: 'Wrinkle-resistant technical wool blazer with stain repellent DWR coating and concealed passport pockets.', keywords: ['travel blazer', 'business travel', 'water resistant blazer', 'workwear', 'monsoon smart casual'] },
          { name: '{brand} Riviera Pastel Cotton-Linen Blazer', desc: 'Soft pastel-hued relaxed blazer engineered for destination beach weddings, summer cocktail evenings, and resort dinners.', keywords: ['something stylish for a beach wedding', 'beach wedding', 'pastel blazer', 'destination wedding', 'stylish blazer'] }
        ]
      },
      {
        name: "Women's Designer Dresses",
        code: 'DRS',
        priceRange: [3999, 38000],
        images: [
          'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Elysian Atelier', 'Solace Maison', 'Artisanal Loom', 'Haven Studio'],
        genders: ['Women'],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: [
          { name: 'Emerald Green', hex: '#046307' },
          { name: 'Dusty Rose', hex: '#DCAE96' },
          { name: 'Champagne Gold', hex: '#F7E7CE' },
          { name: 'Midnight Navy', hex: '#0B132B' },
          { name: 'Crimson Red', hex: '#8B0000' }
        ],
        occasions: ['wedding', 'beach wedding', 'date night', 'cocktail party', 'formal', 'anniversary'],
        styles: ['chic', 'minimalist', 'glamorous', 'resort', 'editorial', 'sophisticated'],
        materials: ['Pure Mulberry Silk', 'Pleated Satin', 'Breathable Linen Chiffon', 'Modal Ribbed Knit'],
        useCases: ['Romantic date night', 'Destination wedding guest', 'Rooftop cocktail party', 'Evening celebration'],
        seasons: ['Summer', 'Spring', 'All-Season', 'Autumn'],
        weatherSuitability: ['Warm', 'Humid', 'Mild', 'Pleasant'],
        featuresList: ['Hidden side zipper', 'Bias-cut drape', 'Double-layered lining', 'Adjustable straps', 'Zero static cling'],
        baseKeywords: ['dress', 'gown', 'date night dress', 'wedding guest dress', 'cocktail dress', 'silk slip dress', 'beach wedding dress'],
        items: [
          { name: '{brand} Silk Satin Bias-Cut Slip Dress', desc: 'Floor-length pure mulberry silk slip dress with effortless fluid drape for candlelit date nights and destination weddings.', keywords: ['something for a date night', 'date night', 'silk dress', 'slip dress', 'romantic dress', 'evening gown'] },
          { name: '{brand} Santorini Linen Maxi Sundress', desc: 'Breezy tier-skirted organic linen dress with smocked back bodice, crafted for coastal getaways and beach weddings.', keywords: ['something stylish for a beach wedding', 'beach wedding', 'linen dress', 'resort dress', 'summer dress'] },
          { name: '{brand} Lumina Pleated Cocktail Midi', desc: 'Shimmering micro-pleated cocktail dress featuring asymmetric neckline and flattering cinch waistband.', keywords: ['cocktail dress', 'party wear', 'wedding guest', 'designer dress', 'something for a date night'] },
          { name: '{brand} Sovereign Velvet Corset Gown', desc: 'Structured stretch-velvet formal evening gown with sweetheart neckline and thigh-high split.', keywords: ['something for a date night', 'date night', 'formal gown', 'velvet dress', 'gala dress'] }
        ]
      },
      {
        name: 'Luxury Knitwear & Sweaters',
        code: 'KNT',
        priceRange: [2499, 22000],
        images: [
          'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Nordik Travel', 'Artisanal Loom', 'Solace Maison', 'TerraQuest'],
        genders: ['Unisex', 'Men', 'Women'],
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        colors: [
          { name: 'Oatmeal Heather', hex: '#E0D8B0' },
          { name: 'Charcoal Melange', hex: '#333333' },
          { name: 'Camel Tan', hex: '#C19A6B' },
          { name: 'Forest Moss', hex: '#4A5D4E' },
          { name: 'Burgundy Wine', hex: '#5E1914' }
        ],
        occasions: ['travel', 'winter trip', 'casual', 'college', 'workplace', 'date night', 'daily wear'],
        styles: ['cozy', 'minimalist', 'classic', 'nordic', 'subtle luxury'],
        materials: ['100% Mongolian Cashmere', 'Extra-Fine Merino Wool', 'Brushed Alpaca Wool', 'Organic Pima Cotton Knit'],
        useCases: ['Winter trip to Kashmir', 'Cold office layering', 'Weekend mountain getaways', 'Cozy college outfit'],
        seasons: ['Winter', 'Autumn', 'Cold Weather'],
        weatherSuitability: ['Cold', 'Sub-Zero', 'Freezing', 'Chilly'],
        featuresList: ['Seamless 3D knit technology', 'Non-itch hypoallergenic fibers', 'Thermal heat-retention', 'Ribbed cuffs and hem'],
        baseKeywords: ['sweater', 'cashmere', 'merino wool', 'pullover', 'knitwear', 'winter clothes', 'winter clothes for Kashmir', 'cardigan'],
        items: [
          { name: '{brand} Pure Mongolian Cashmere Roll-Neck', desc: 'Grade-A cloud-soft pure cashmere turtleneck providing featherweight warmth in sub-zero alpine conditions.', keywords: ['winter clothes for Kashmir', 'winter clothes', 'cashmere sweater', 'turtleneck', 'sub-zero warmth', 'merino thermal'] },
          { name: '{brand} Merino Heritage Chunky Cable Knit', desc: 'Heavyweight ribbed fisherman cable sweater spun from 100% temperature-regulating Australian merino wool.', keywords: ['winter clothes for Kashmir', 'cable knit', 'merino sweater', 'winter trip', 'heavy sweater'] },
          { name: '{brand} Altitude Seamless Thermal Zip Pullover', desc: 'Half-zip performance knit layering piece with moisture-wicking waffle interior and windproof chest panel.', keywords: ['winter clothes for Kashmir', 'half zip sweater', 'winter layering', 'travel sweater', 'outdoor knit'] },
          { name: '{brand} Minimalist Crewneck Cashmere-Wool Blend', desc: 'Everyday crewneck sweater offering exceptional softness, anti-pilling durability, and clean Scandinavian lines.', keywords: ['crewneck sweater', 'college outfit under 3000', 'daily sweater', 'work sweater'] }
        ]
      },
      {
        name: 'Casual Shirts & Polos',
        code: 'SHRT',
        priceRange: [1299, 7999],
        images: [
          'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['AeroStitch', 'Artisanal Loom', 'Haven Studio', 'Aura Essentials'],
        genders: ['Men', 'Unisex'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: [
          { name: 'Pure White', hex: '#FFFFFF' },
          { name: 'Sky Blue', hex: '#87CEEB' },
          { name: 'Sage Green', hex: '#9CAF88' },
          { name: 'Terracotta', hex: '#E2725B' },
          { name: 'Midnight Black', hex: '#1C1C1C' }
        ],
        occasions: ['casual', 'beach wedding', 'college', 'work', 'weekend', 'brunch', 'travel'],
        styles: ['resort', 'smart casual', 'minimalist', 'streetwear', 'relaxed'],
        materials: ['100% French Flax Linen', 'Long-Staple Egyptian Giza Cotton', 'Mercerized Pima Cotton', 'Bamboo Modal'],
        useCases: ['Resort vacations', 'College campus daily wear', 'Smart-casual office', 'Beach weddings'],
        seasons: ['Summer', 'Spring', 'All-Season'],
        weatherSuitability: ['Warm', 'Humid', 'Sunny', 'All-Weather'],
        featuresList: ['Mother-of-pearl buttons', 'Camp collar design', 'Breathable open weave', 'Pre-shrunk organic fabric'],
        baseKeywords: ['shirt', 'linen shirt', 'polo shirt', 'casual shirt', 'beach wedding', 'college outfit', 'summer shirt'],
        items: [
          { name: '{brand} Resort Camp-Collar Pure Linen Shirt', desc: 'Airy pure linen short-sleeve shirt tailored with retro cuban collar for beach weddings and summer seaside getaways.', keywords: ['something stylish for a beach wedding', 'beach wedding', 'linen shirt', 'resort shirt', 'camp collar', 'coastal style'] },
          { name: '{brand} Mercerized Pima Cotton Luxe Polo', desc: 'Silky smooth high-density pima polo with knitted self-collar and understated concealed placket.', keywords: ['polo t-shirt', 'smart casual', 'college polo', 'premium polo'] },
          { name: '{brand} Oxford Giza Cotton Button-Down', desc: 'Classic heavy Oxford cloth button-down with structured roll collar that looks sharp tucked or untucked.', keywords: ['oxford shirt', 'college outfit under 3000', 'work shirt', 'white shirt', 'college shirt'] },
          { name: '{brand} Bamboo Micro-Stripe Oversized Shirt', desc: 'Ultra-breathable flowy oversized shirt designed for streetwear styling, college campus, and humid climates.', keywords: ['college outfit under 3000', 'oversized shirt', 'college outfit', 'streetwear shirt', 'striped shirt'] }
        ]
      },
      {
        name: 'Winter Coats & Down Parkas',
        code: 'COAT',
        priceRange: [5999, 48000],
        images: [
          'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1539533018447-63fcce667823?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Nordik Travel', 'TerraQuest', 'Obsidian Gear', 'HydroShield'],
        genders: ['Unisex', 'Men', 'Women'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: [
          { name: 'Matte Stealth Black', hex: '#151515' },
          { name: 'Arctic Glacier Grey', hex: '#B0C4DE' },
          { name: 'Alpine Moss', hex: '#3E4F3E' },
          { name: 'Navy Midnight', hex: '#1B263B' }
        ],
        occasions: ['winter trip', 'snow trek', 'travel', 'extreme cold', 'outdoor'],
        styles: ['technical', 'expedition', 'urban tactical', 'clean luxury'],
        materials: ['800-Fill Goose Down', 'GORE-TEX 3L Membrane', 'Pertex Quantum Ripstop', 'Polartec Thermal Fleece Lining'],
        useCases: ['Sub-zero winter trip to Kashmir or Ladakh', 'Snow blizzard protection', 'High altitude Himalayan trekking'],
        seasons: ['Winter', 'Extreme Cold'],
        weatherSuitability: ['Sub-Zero', 'Snow', 'Blizzard', 'Rainy', 'Freezing Winds'],
        featuresList: ['800-fill power RDS certified down', 'Fully seam-taped waterproof shell', 'Storm-resistant magnetic storm flap', 'Internal thermal draft collar', 'Glove-friendly fleece pockets'],
        baseKeywords: ['winter clothes for Kashmir', 'winter coat', 'down parka', 'puffer jacket', 'snow jacket', 'heavy winter jacket', 'sub zero coat'],
        items: [
          { name: '{brand} Arctic Expedition 800-Fill Down Parka', desc: 'Rated to -30°C with waterproof GORE-TEX outer shell, internal storm skirt, and RDS goose down insulation for Kashmir and Himalayan winter.', keywords: ['winter clothes for Kashmir', 'down parka', 'sub-zero jacket', 'snow coat', 'heavy winter jacket', 'Kashmir winter'] },
          { name: '{brand} Glacier Shield Waterproof Down Coat', desc: 'Longline waterproof down coat combining urban minimalism with blizzard-grade insulation and fleece-lined pockets.', keywords: ['winter clothes for Kashmir', 'long puffer coat', 'waterproof winter coat', 'monsoon jacket'] },
          { name: '{brand} Summit Ultralight Packable Puffer', desc: 'Featherlight 850-fill down jacket that packs into its own pocket for alpine transitions and freezing city evenings.', keywords: ['packable puffer', 'travel down jacket', 'lightweight winter jacket', 'winter clothes for Kashmir'] }
        ]
      },
      {
        name: 'High-End Streetwear & Hoodies',
        code: 'STRT',
        priceRange: [999, 6999],
        images: [
          'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['CyberForge', 'PulseTech', 'AeroBasics', 'UrbanCraft'],
        genders: ['Unisex'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: [
          { name: 'Washed Charcoal', hex: '#363636' },
          { name: 'Bone White', hex: '#F9F6EE' },
          { name: 'Onyx Black', hex: '#111111' },
          { name: 'Vintage Olive', hex: '#4B5320' },
          { name: 'Electric Cobalt', hex: '#0047AB' }
        ],
        occasions: ['college', 'casual', 'streetwear', 'travel', 'weekend', 'skate', 'lounge'],
        styles: ['streetwear', 'oversized', 'heavyweight', 'cyberpunk', 'boxy fit'],
        materials: ['500 GSM French Terry Cotton', 'Heavy Organic Cotton Jersey', 'Loopback Fleece', 'Nylon Tech Overlay'],
        useCases: ['College campus outfit', 'Late night coding sessions', 'Casual hangout with friends', 'Airport travel'],
        seasons: ['All-Season', 'Autumn', 'Winter', 'Spring'],
        weatherSuitability: ['Cool', 'Pleasant', 'Mild'],
        featuresList: ['500 GSM heavyweight drape', 'Double-lined seamless hood', 'Drop shoulder boxy silhouette', 'Distressed vintage silicone wash'],
        baseKeywords: ['college outfit under 3000', 'streetwear', 'hoodie', 'oversized hoodie', 'heavyweight hoodie', 'college outfit', 'sweatshirt'],
        items: [
          { name: '{brand} Heavyweight 500 GSM Boxy Hoodie', desc: 'Substantial organic French terry cotton hoodie featuring double-layered architectural hood and drop shoulders for peak streetwear drape.', keywords: ['college outfit under 3000', 'hoodie', 'oversized hoodie', 'streetwear', 'college clothes', 'college outfit'] },
          { name: '{brand} Cyber Oversized Acid-Wash Tee', desc: 'Heavyweight 260 GSM drop-shoulder tee with vintage acid wash treatment and reinforced collar ribbing.', keywords: ['college outfit under 3000', 'oversized tee', 'streetwear t-shirt', 'college outfit', 'black t-shirt'] },
          { name: '{brand} Matrix Relaxed Cargo Jogger Pants', desc: 'Tactical multi-pocket cargo joggers in heavy cotton twill with elasticated drawstring waist and ankle cuffs.', keywords: ['college outfit under 3000', 'cargo pants', 'college outfit', 'joggers', 'streetwear pants'] }
        ]
      },
      {
        name: 'Ethnic & Festive Wear',
        code: 'ETHN',
        priceRange: [3499, 42000],
        images: [
          'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['Artisanal Loom', 'Aurum Bespoke', 'Solace Maison'],
        genders: ['Men', 'Women', 'Unisex'],
        sizes: ['38', '40', '42', '44', '46', 'S', 'M', 'L'],
        colors: [
          { name: 'Royal Ivory', hex: '#FFFFF0' },
          { name: 'Maroon Velvet', hex: '#800000' },
          { name: 'Mustard Ochre', hex: '#CC7722' },
          { name: 'Midnight Blue', hex: '#191970' }
        ],
        occasions: ['wedding', 'beach wedding', 'festive', 'celebration', 'diwali', 'reception'],
        styles: ['heritage', 'regal', 'contemporary ethnic', 'festive luxury'],
        materials: ['Raw Tussar Silk', 'Chanderi Silk-Cotton', 'Embroidered Velvet', 'Handspun Khadi Silk'],
        useCases: ['Wedding ceremonies', 'Festive celebrations', 'Reception dinner', 'Sangeet night'],
        seasons: ['All-Season', 'Autumn', 'Winter'],
        weatherSuitability: ['All-Weather', 'Mild', 'Pleasant'],
        featuresList: ['Intricate thread embroidery', 'Concealed side placket', 'Silk lining', 'Handcrafted metallic buttons'],
        baseKeywords: ['kurta', 'sherwani', 'festive wear', 'wedding kurta', 'ethnic wear', 'beach wedding', 'bandhgala'],
        items: [
          { name: '{brand} Handcrafted Tussar Silk Bundi Kurta Set', desc: 'Regal hand-woven raw silk kurta paired with contrasting embroidered Nehru jacket for grand weddings and celebrations.', keywords: ['wedding kurta', 'something stylish for a beach wedding', 'festive wear', 'sherwani', 'ethnic wedding'] },
          { name: '{brand} Contemporary Chanderi Asymmetric Kurta', desc: 'Modern asymmetric drape kurta woven in lightweight Chanderi silk blend with minimalist mandarin collar.', keywords: ['modern kurta', 'beach wedding', 'festive kurta', 'designer ethnic'] }
        ]
      },
      {
        name: 'Tailored Trousers & Chinos',
        code: 'TRSR',
        priceRange: [1499, 11999],
        images: [
          'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=1000&q=80'
        ],
        brands: ['AeroStitch', 'Aethelstan & Co.', 'Solace Maison', 'Aura Essentials'],
        genders: ['Men', 'Unisex'],
        sizes: ['30', '32', '34', '36', '38'],
        colors: [
          { name: 'Olive Khaki', hex: '#6B8E23' },
          { name: 'Stone Grey', hex: '#808080' },
          { name: 'Navy', hex: '#000080' },
          { name: 'Tobacco Brown', hex: '#71523E' }
        ],
        occasions: ['work', 'college', 'beach wedding', 'casual', 'date night', 'travel'],
        styles: ['smart casual', 'pleated', 'tailored', 'minimalist'],
        materials: ['Stretch Cotton Twill', 'Tropical Wool-Linen Blend', 'Technical Moisture-Wicking Poly-Viscose'],
        useCases: ['Office meetings', 'College daily wear', 'Weekend social outings', 'Destination travel'],
        seasons: ['All-Season', 'Summer', 'Autumn'],
        weatherSuitability: ['All-Weather', 'Warm', 'Mild'],
        featuresList: ['Single forward pleat', 'Concealed flex-waistband', 'Stay-press crease retention', 'Deep coin and phone pockets'],
        baseKeywords: ['trousers', 'chinos', 'pants', 'pleated trousers', 'college outfit under 3000', 'smart pants', 'linen pants'],
        items: [
          { name: '{brand} Relaxed Pleated Linen-Cotton Trousers', desc: 'Breezy tailored trousers featuring single forward pleat and side tab adjusters for warm seaside weddings and smart casual days.', keywords: ['something stylish for a beach wedding', 'linen trousers', 'pleated pants', 'beach wedding'] },
          { name: '{brand} Everyday Technical Stretch Chinos', desc: 'Wrinkle-resistant all-day comfort chinos with 4-way mechanical stretch and stain-resistant finish.', keywords: ['college outfit under 3000', 'chinos', 'work pants', 'college outfit'] }
        ]
      }
    ]
  }
];

module.exports = { CATEGORY_DEFS };
