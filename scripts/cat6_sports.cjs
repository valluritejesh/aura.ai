const CAT_SPORTS = {
  id: 'cat-sports-fitness',
  name: 'Sports & Fitness',
  tag: 'Fitness',
  description: 'Silver-ion activewear, compression gear, high-density yoga mats, and recovery tools.',
  image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=1000&q=80',
  subcategories: [
    {
      name: 'Performance Training Tees & Tanks',
      code: 'TEE',
      priceRange: [799, 3999],
      images: ['https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Kinesis Athletics', 'Velocity Lab', 'PulseTech'],
      genders: ['Men', 'Women', 'Unisex'],
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [{ name: 'Onyx Black', hex: '#111111' }, { name: 'Charcoal Heather', hex: '#3B3B3B' }],
      occasions: ['gym', 'workout', 'running', 'fitness'],
      styles: ['athletic athletic', 'seamless'],
      materials: ['Silver-Ion Infused Antimicrobial Poly', 'Micro-Perforated Spandex'],
      useCases: ['HIIT workouts', 'Weightlifting sessions', 'Gym clothes'],
      seasons: ['All-Season'],
      weatherSuitability: ['Breathable', 'Quick Dry'],
      featuresList: ['Permanent Silver-Ion anti-odor treatment', '4-Way mechanical flex recovery'],
      baseKeywords: ['gym clothes', 'workout clothes', 'gym t-shirt', 'fitness apparel', 'training tee', 'running shoes under 5000'],
      items: [
        { name: '{brand} Silver-Ion Seamless Anti-Odor Training Tee', desc: 'Engineered with pure silver-ion threads to permanently kill workout odors, featuring seamless 4-way stretch for unrestricted lifting.', keywords: ['gym clothes', 'workout clothes', 'gym t-shirt', 'fitness shirt', 'training clothes'] }
      ]
    },
    {
      name: 'Gym Shorts & Compression Tights',
      code: 'CMPR',
      priceRange: [999, 4999],
      images: ['https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Kinesis Athletics', 'Velocity Lab'],
      genders: ['Men', 'Women', 'Unisex'],
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [{ name: 'Matte Black', hex: '#111111' }],
      occasions: ['gym', 'running', 'squats', 'crossfit'],
      styles: ['athletic 2-in-1', 'compression'],
      materials: ['Hydro-Stretch Poly Spandex', 'Anti-Chafing Compression Liner'],
      useCases: ['Heavy leg day training', 'Long distance running'],
      seasons: ['All-Season'],
      weatherSuitability: ['Breathable', 'Quick Dry'],
      featuresList: ['Sweatproof phone pocket in liner', 'Towel pass-through loop'],
      baseKeywords: ['gym clothes', 'gym shorts', 'compression tights', 'workout shorts'],
      items: [
        { name: '{brand} Apex 2-in-1 Compression Liner Training Shorts', desc: 'Durable 7-inch shell shorts with built-in anti-chafing compression liner and bounce-free phone holster for intense gym workouts.', keywords: ['gym clothes', 'gym shorts', 'workout shorts', 'fitness wear'] }
      ]
    },
    {
      name: 'Recovery Foam Rollers & Massage Guns',
      code: 'RCV',
      priceRange: [1299, 14999],
      images: ['https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=80'],
      brands: ['PulseTech', 'Kinesis Athletics'],
      genders: ['Unisex'],
      sizes: ['Standard Unit'],
      colors: [{ name: 'Matte Black', hex: '#111111' }],
      occasions: ['post workout', 'recovery', 'gym'],
      styles: ['high tech recovery'],
      materials: ['Brushless Motor', 'High-Density Foam'],
      useCases: ['Post-leg day muscle soreness relief', 'Deep tissue myofascial release'],
      seasons: ['All-Season'],
      weatherSuitability: ['Indoor'],
      featuresList: ['Brushless 3200 RPM motor', 'Whisper-quiet <40dB technology'],
      baseKeywords: ['gym clothes', 'massage gun', 'foam roller', 'muscle recovery', 'gym accessories'],
      items: [
        { name: '{brand} PulsePro Deep-Tissue Percussion Massage Gun', desc: 'Quiet high-torque brushless massage gun delivering 3200 RPM deep muscle relief to dissolve soreness after tough gym workouts.', keywords: ['gym accessories', 'massage gun', 'recovery tool', 'fitness gift', 'gym clothes'] }
      ]
    },
    {
      name: 'Yoga & Pilates Cork Mats',
      code: 'YOG',
      priceRange: [1499, 7999],
      images: ['https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Kinesis Athletics', 'ZenSpace Living'],
      genders: ['Unisex'],
      sizes: ['6mm High Density 183x68cm'],
      colors: [{ name: 'Natural Organic Cork', hex: '#D2B48C' }],
      occasions: ['yoga', 'pilates', 'stretching', 'meditation'],
      styles: ['eco wellness', 'alignment laser etched'],
      materials: ['Sustainable Portuguese Cork', 'Natural Tree Rubber Underside'],
      useCases: ['Sweaty hot yoga with non-slip grip', 'Pilates core exercises'],
      seasons: ['All-Season'],
      weatherSuitability: ['Indoor', 'Anti-Microbial'],
      featuresList: ['Sweat-activated grip', 'Laser-etched posture alignment grid'],
      baseKeywords: ['yoga mat', 'pilates mat', 'gym clothes', 'fitness accessories'],
      items: [
        { name: '{brand} Sacred Cork & Natural Rubber Non-Slip Yoga Mat', desc: 'Organic Portuguese cork yoga mat with laser alignment guidelines and sweat-activated natural grip for hot yoga and pilates.', keywords: ['yoga mat', 'pilates mat', 'gym clothes', 'fitness accessories'] }
      ]
    },
    {
      name: 'Resistance Gear & Mobility Bands',
      code: 'RST',
      priceRange: [599, 3999],
      images: ['https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Kinesis Athletics', 'PulseTech'],
      genders: ['Unisex'],
      sizes: ['Set of 5 Resistance Levels'],
      colors: [{ name: 'Nordic Monotone Set', hex: '#4A4A4A' }],
      occasions: ['home workout', 'travel gym', 'warmup'],
      styles: ['fabric resistance', 'non-slip'],
      materials: ['Non-Snap Woven Fabric Elastic', 'Anti-Pinch Latex'],
      useCases: ['Hotel room travel workouts', 'Glute and hip activation warmups'],
      seasons: ['All-Season'],
      weatherSuitability: ['All-Weather'],
      featuresList: ['Non-slip inner silicone grip strips', 'Triple-stitched break-proof woven cotton'],
      baseKeywords: ['resistance bands', 'gym clothes', 'workout gear', 'fitness equipment'],
      items: [
        { name: '{brand} ProLoop Non-Slip Fabric Resistance Bands Set', desc: 'Heavy-duty fabric resistance loop bands that never roll or pinch skin, complete with breathable travel carry pouch.', keywords: ['resistance bands', 'gym clothes', 'workout gear', 'fitness equipment'] }
      ]
    },
    {
      name: 'Workout Duffels & Stainless Shakers',
      code: 'SHK',
      priceRange: [799, 4999],
      images: ['https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Kinesis Athletics', 'Velocity Lab'],
      genders: ['Unisex'],
      sizes: ['750ml Shaker', '35L Gym Duffel'],
      colors: [{ name: 'Matte Black Metal', hex: '#1C1C1C' }],
      occasions: ['gym', 'workout', 'protein shake'],
      styles: ['odorless stainless', 'athletic gym carry'],
      materials: ['Kitchen-Grade 304 Stainless Steel', 'BPA-Free Tritan'],
      useCases: ['Protein and pre-workout mixing', 'Gym locker storage'],
      seasons: ['All-Season'],
      weatherSuitability: ['Indoor'],
      featuresList: ['Double-wall vacuum insulation', 'Silent vortex mixing grate'],
      baseKeywords: ['shaker bottle', 'gym bottle', 'gym clothes', 'gym bag'],
      items: [
        { name: '{brand} PureSteel Insulated Odorless Gym Shaker 750ml', desc: 'Double-wall stainless steel protein shaker bottle with built-in silent blending element and zero plastic taste or odor.', keywords: ['shaker bottle', 'gym bottle', 'gym clothes', 'workout gear'] }
      ]
    },
    {
      name: 'Weightlifting Belts & Wrist Wraps',
      code: 'LIFT',
      priceRange: [1299, 8999],
      images: ['https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Kinesis Athletics', 'Velocity Lab'],
      genders: ['Unisex'],
      sizes: ['S (28-32)', 'M (32-36)', 'L (36-40)'],
      colors: [{ name: 'Onyx Suede', hex: '#111111' }],
      occasions: ['powerlifting', 'squats', 'deadlifts', 'gym'],
      styles: ['heavy duty lever', 'powerlifting grade'],
      materials: ['10mm Full-Grain Buffalo Leather', 'Stainless Steel Lever'],
      useCases: ['Max effort squat and deadlift spine bracing', 'Heavy bench press stability'],
      seasons: ['All-Season'],
      weatherSuitability: ['Indoor'],
      featuresList: ['10mm thick IPF specification leather core', 'Quick-flick stainless steel lever'],
      baseKeywords: ['weightlifting belt', 'lifting belt', 'gym clothes', 'powerlifting belt'],
      items: [
        { name: '{brand} IronCore 10mm Steel Lever Weightlifting Belt', desc: 'Competition-grade 10mm buffalo leather lifting belt with quick-release steel lever mechanism for maximum intra-abdominal bracing.', keywords: ['weightlifting belt', 'lifting belt', 'gym clothes', 'powerlifting belt'] }
      ]
    }
  ]
};

module.exports = { CAT_SPORTS };
