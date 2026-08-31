const CAT_GAMING = {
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
      images: ['https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1000&q=80'],
      brands: ['CyberForge', 'Apex Gaming', 'PulseTech'],
      genders: ['Unisex'],
      sizes: ['Symmetrical Medium'],
      colors: [{ name: 'Matte Stealth Black', hex: '#111111' }, { name: 'Ghost White', hex: '#FFFFFF' }],
      occasions: ['gaming', 'esports', 'fps gaming', 'desk setup'],
      styles: ['esports pro', 'ultralight'],
      materials: ['Carbon Composite Shell', 'Optical Switches (100M Clicks)'],
      useCases: ['Fast-paced competitive FPS shooters', 'Precision desk productivity'],
      seasons: ['All-Season'],
      weatherSuitability: ['Indoor'],
      featuresList: ['Featherweight 46g solid shell', 'PAW3950 30,000 DPI sensor', '8000Hz polling rate'],
      baseKeywords: ['gaming accessories', 'gaming mouse', 'wireless gaming mouse', 'esports mouse', 'gaming gear'],
      items: [
        { name: '{brand} Phantom 8K Ultralight 46g Wireless Gaming Mouse', desc: 'Competitive esports wireless mouse weighing just 46 grams, featuring 8000Hz polling rate and zero-delay optical switches.', keywords: ['gaming accessories', 'gaming mouse', 'wireless mouse', 'esports gaming', 'gaming gear'] }
      ]
    },
    {
      name: 'Custom Mechanical RGB Keyboards',
      code: 'GKBD',
      priceRange: [3499, 24000],
      images: ['https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80'],
      brands: ['CyberForge', 'Apex Gaming', 'PulseTech'],
      genders: ['Unisex'],
      sizes: ['75% Compact', 'Tenkeyless TKL'],
      colors: [{ name: 'Anodized Black Metal', hex: '#1C1C1C' }],
      occasions: ['gaming', 'coding', 'home office', 'desk setup'],
      styles: ['gasket mount enthusiast', 'custom mechanical'],
      materials: ['CNC Aluminum Case', 'Hall Effect Magnetic Switches', 'Double-Shot PBT Keycaps'],
      useCases: ['Rapid trigger gaming movement', 'Deep acoustic mechanical typing'],
      seasons: ['All-Season'],
      weatherSuitability: ['Indoor'],
      featuresList: ['Hall Effect magnetic switches with 0.1mm rapid trigger', 'Gasket-mounted acoustic dampening'],
      baseKeywords: ['gaming accessories', 'mechanical keyboard', 'gaming keyboard', 'home office setup', 'keyboard'],
      items: [
        { name: '{brand} Forge 75% Hall Effect Rapid Trigger Magnetic Keyboard', desc: 'CNC aluminum gasket-mount mechanical keyboard with adjustable magnetic actuation down to 0.1mm for god-tier gaming reaction speeds.', keywords: ['gaming accessories', 'mechanical keyboard', 'gaming keyboard', 'home office setup', 'RGB keyboard'] }
      ]
    },
    {
      name: 'Pro Esports Headsets',
      code: 'GHDP',
      priceRange: [2999, 19999],
      images: ['https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1000&q=80'],
      brands: ['Apex Gaming', 'CyberForge', 'Lumina Audio'],
      genders: ['Unisex'],
      sizes: ['Over-Ear Headset'],
      colors: [{ name: 'Stealth Black & RGB', hex: '#111111' }],
      occasions: ['gaming', 'esports', 'discord calls', 'streaming'],
      styles: ['esports headset', 'spatial audio'],
      materials: ['Reinforced Steel Headband', 'Cooling Gel Memory Foam', '50mm Planar Drivers'],
      useCases: ['Pinpoint footsteps tactical shooter gaming', 'Clear Discord communication'],
      seasons: ['All-Season'],
      weatherSuitability: ['Indoor'],
      featuresList: ['Planar magnetic drivers with spatial audio', 'Broadcast-grade boom microphone with AI noise cancellation'],
      baseKeywords: ['gaming accessories', 'gaming headset', 'headset', 'premium headphones', 'gaming gear'],
      items: [
        { name: '{brand} Apex Pro Wireless Spatial Gaming Headset', desc: 'Low-latency wireless gaming headset with 360-degree spatial audio, cooling gel memory foam cups, and broadcast-grade clear microphone.', keywords: ['gaming accessories', 'gaming headset', 'headset', 'gaming gear', 'premium headphones'] }
      ]
    },
    {
      name: 'Ergonomic Gaming Chairs',
      code: 'GCHR',
      priceRange: [12999, 48000],
      images: ['https://images.unsplash.com/photo-1580481077195-c990261176b6?auto=format&fit=crop&w=1000&q=80'],
      brands: ['CyberForge', 'Apex Gaming', 'Solace Living'],
      genders: ['Unisex'],
      sizes: ['Pro High-Back'],
      colors: [{ name: 'Cyber Stealth Black', hex: '#0F0F0F' }, { name: 'Carbon & Crimson', hex: '#8B0000' }],
      occasions: ['gaming', 'streaming', 'home office', 'esports'],
      styles: ['bucket seat ergonomic', 'carbon fiber finish'],
      materials: ['Cold-Cure Molded Foam', 'Breathable Hybrid Leatherette', 'Steel Reinforced Frame'],
      useCases: ['8+ hours competitive gaming and streaming', 'Lumbar posture support'],
      seasons: ['All-Season'],
      weatherSuitability: ['Indoor'],
      featuresList: ['Integrated internal 4-way lumbar dial system', 'Magnetic cold-cure memory foam head pillow with cooling gel', '165-degree multi-tilt recline locking'],
      baseKeywords: ['gaming chair', 'gaming accessories', 'home office setup', 'desk chair', 'office chair'],
      items: [
        { name: '{brand} CyberForge Titan 4D Lumbar Pro Gaming Chair', desc: 'Ergonomic cold-cure foam gaming throne equipped with internal dial lumbar curvature and magnetic cooling gel neck pillow.', keywords: ['gaming chair', 'gaming accessories', 'home office setup', 'desk chair'] }
      ]
    },
    {
      name: 'XXL Precision Desk Mats',
      code: 'GMST',
      priceRange: [999, 4999],
      images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1000&q=80'],
      brands: ['CyberForge', 'Apex Gaming', 'PulseTech'],
      genders: ['Unisex'],
      sizes: ['XXL Extended 900x400x4mm', '3XL Ultra 1200x600mm'],
      colors: [{ name: 'Stealth Black Micro-Weave', hex: '#111111' }],
      occasions: ['gaming', 'fps gaming', 'desk setup', 'home office'],
      styles: ['speed and control', 'low friction micro-weave'],
      materials: ['High-Density Textured Cloth', 'Natural Non-Slip Rubber Base', 'Anti-Fray Micro-Stitched Edge'],
      useCases: ['Ultra-smooth low-friction mouse flick tracking', 'Full keyboard and mouse desk protection'],
      seasons: ['All-Season'],
      weatherSuitability: ['Indoor', 'Water-Repellent'],
      featuresList: ['Hydrophobic spill-resistant nano coating', 'Flush zero-obstacle micro-stitched perimeter', '4mm plush cushioning absorbing desk vibrations'],
      baseKeywords: ['gaming mousepad', 'desk mat', 'gaming accessories', 'home office setup', 'mouse pad'],
      items: [
        { name: '{brand} CyberGlide XXL Micro-Weave Speed Gaming Desk Mat', desc: 'Water-repellent 900x400mm tournament-grade gaming mousepad with ultra-smooth glide surface and non-slip rubber base.', keywords: ['gaming accessories', 'gaming mousepad', 'desk mat', 'home office setup', 'mouse pad'] }
      ]
    },
    {
      name: 'Studio Streaming Microphones & Arms',
      code: 'GMIC',
      priceRange: [2499, 18999],
      images: ['https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1000&q=80'],
      brands: ['CyberForge', 'Lumina Audio', 'SoundCraft'],
      genders: ['Unisex'],
      sizes: ['USB-C Plug & Play Kit', 'XLR Broadcast Arm Kit'],
      colors: [{ name: 'Matte Studio Black', hex: '#141414' }],
      occasions: ['streaming', 'podcasting', 'gaming', 'discord', 'home office'],
      styles: ['broadcast condenser', 'low profile boom arm'],
      materials: ['All-Metal Die-Cast Chassis', 'Cardioid 24-bit/192kHz Condenser Capsule'],
      useCases: ['Crystal studio voice for twitch/youtube streaming', 'Home office zoom clarity'],
      seasons: ['All-Season'],
      weatherSuitability: ['Indoor'],
      featuresList: ['Internal dual-stage pop filter eliminating plosives', 'Tap-to-mute sensor with LED status indicator', '360-degree silent low-profile desk boom arm'],
      baseKeywords: ['streaming microphone', 'microphone', 'gaming accessories', 'home office setup', 'podcast mic', 'gift for someone who loves photography'],
      items: [
        { name: '{brand} BroadcastMaster 24-bit USB/XLR Studio Streaming Mic', desc: 'Broadcast-quality cardioid condenser microphone with tap-to-mute, built-in shock mount, and silent aluminum desk arm for gaming and podcasts.', keywords: ['gaming accessories', 'streaming microphone', 'microphone', 'home office setup', 'gift for someone who loves photography'] }
      ]
    },
    {
      name: 'Controller Docks & Stands',
      code: 'GDCK',
      priceRange: [899, 4499],
      images: ['https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&w=1000&q=80'],
      brands: ['CyberForge', 'Apex Gaming'],
      genders: ['Unisex'],
      sizes: ['Dual Controller Stand + Headphone Rest'],
      colors: [{ name: 'Matte Black Aluminum', hex: '#1C1C1C' }],
      occasions: ['gaming', 'desk setup', 'home office'],
      styles: ['magnetic charging dock', 'clean battlestation'],
      materials: ['CNC Milled Aluminum', 'Weighted Anti-Slip Base'],
      useCases: ['Organizing headset and gamepads in one compact spot', 'Magnetic quick-drop charging'],
      seasons: ['All-Season'],
      weatherSuitability: ['Indoor'],
      featuresList: ['Weighted 500g base preventing tipping', 'Universal fit for PS5, Xbox, and pro wireless controllers', 'Integrated ambient base RGB glow'],
      baseKeywords: ['controller stand', 'headphone stand', 'gaming accessories', 'desk setup', 'gaming gear'],
      items: [
        { name: '{brand} DualCharge Magnetic Gamepad & Headphone Stand', desc: 'Heavyweight aluminum desk stand providing magnetic drop-in wireless fast charging for two game controllers and headset hanger.', keywords: ['gaming accessories', 'controller stand', 'headphone stand', 'gaming gear', 'desk setup'] }
      ]
    }
  ]
};

module.exports = { CAT_GAMING };
