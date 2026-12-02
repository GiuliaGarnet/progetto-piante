window.PlantApp = window.PlantApp || {};

window.PlantApp.DATA = {
  INITIAL_PLANTS: [
    {
      id: 'monstera-thai',
      name: 'Monstera Thai',
      subtitle: 'Constellation • Water in 3 days',
      room: 'Living Room',
      healthLabel: 'Excellent (98%)',
      healthTone: 'primary',
      moisture: 65,
      moistureStatus: '65%',
      isLowMoisture: false,
      favorite: true,
      image: 'assets/images/monstera-thai.jpg',
      alt: 'Monstera Thai Constellation in a terracotta pot'
    },
    {
      id: 'philodendron',
      name: 'Philodendron',
      subtitle: 'Scandens • Needs water today',
      room: 'Office',
      healthLabel: 'Great (92%)',
      healthTone: 'primary',
      moisture: 28,
      moistureStatus: '28% (Low)',
      isLowMoisture: true,
      favorite: true,
      image: 'assets/images/philodendron-scandens.jpg',
      alt: 'Philodendron Scandens climbing plant in woven basket'
    },
    {
      id: 'sansevieria',
      name: 'Sansevieria',
      subtitle: 'Trifasciata • Water in 12 days',
      room: 'Bedroom',
      healthLabel: 'Perfect (100%)',
      healthTone: 'primary',
      moisture: 40,
      moistureStatus: '40%',
      isLowMoisture: false,
      favorite: true,
      image: 'assets/images/sansevieria.jpg',
      alt: 'Sansevieria Trifasciata in a ceramic pot'
    },
    {
      id: 'crocodile-fern',
      name: 'Crocodile Fern',
      subtitle: 'Microsorum • Loves high humidity',
      room: 'Bathroom',
      healthLabel: 'Good (88%)',
      healthTone: 'primary',
      moisture: 82,
      moistureStatus: '82%',
      isLowMoisture: false,
      favorite: true,
      image: 'assets/images/crocodile-fern.jpg',
      alt: 'Crocodile Fern with textured green leaves'
    }
  ],

  PLANT_IMAGE_PRESETS: [
    { label: 'Monstera Thai', value: 'assets/images/monstera-thai.jpg' },
    { label: 'Philodendron', value: 'assets/images/philodendron-scandens.jpg' },
    { label: 'Sansevieria', value: 'assets/images/sansevieria.jpg' },
    { label: 'Crocodile Fern', value: 'assets/images/crocodile-fern.jpg' },
    { label: 'Monstera Deliciosa', value: 'assets/images/monstera-deliciosa.svg' },
    { label: 'Pothos Aureus', value: 'assets/images/pothos-aureus.jpg' },
    { label: 'Ficus Lyrata', value: 'assets/images/ficus-lyrata.svg' }
  ],

  WEEKLY_WATERING: [
    { day: 'Mon', pct: 40, ml: 160, goal: 250, tone: 'bg-primary-fixed hover:bg-primary' },
    { day: 'Tue', pct: 75, ml: 300, goal: 250, tone: 'bg-primary hover:bg-primary-container' },
    { day: 'Wed', pct: 20, ml: 80, goal: 250, tone: 'bg-surface-container hover:bg-surface-container-high' },
    { day: 'Thu', pct: 90, ml: 360, goal: 250, tone: 'bg-primary hover:bg-primary-container' },
    { day: 'Fri', pct: 30, ml: 120, goal: 250, tone: 'bg-surface-container hover:bg-surface-container-high' },
    { day: 'Sat', pct: 60, ml: 240, goal: 250, tone: 'bg-primary hover:bg-primary-container' },
    { day: 'Sun', pct: 50, ml: 200, goal: 250, tone: 'bg-primary-fixed hover:bg-primary' }
  ],

  UPCOMING_WATERING: [
    {
      id: 'uw-monstera',
      name: 'Monstera Deliciosa',
      schedule: 'In 2 days • 250ml',
      image: 'assets/images/monstera-deliciosa.svg',
      alt: 'Monstera Deliciosa in terracotta pot'
    },
    {
      id: 'uw-pothos',
      name: 'Pothos Aureus',
      schedule: 'In 4 days • 150ml',
      image: 'assets/images/pothos-aureus.jpg',
      alt: 'Pothos Aureus trailing plant'
    },
    {
      id: 'uw-ficus',
      name: 'Ficus Lyrata',
      schedule: 'Tomorrow • 400ml',
      image: 'assets/images/ficus-lyrata.svg',
      alt: 'Ficus Lyrata fiddle-leaf fig'
    }
  ],

  DIAGNOSIS_HISTORY: [
    {
      id: 'diag-monstera',
      plant: 'Monstera Deliciosa',
      status: 'Under-watered',
      badgeClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
      summary: 'Dry tips and dehydrated soil',
      timeAgo: 'Yesterday',
      image: 'assets/images/diagnosis-underwatered.svg',
      confidence: '94% AI Match',
      details: 'Soil moisture dropped below 25% for multiple days, causing crispy brown margins on older leaves.',
      actions: [
        'Bottom-soak the nursery pot in room-temperature water for 20 minutes.',
        'Trim only the dead brown edge with clean shears, leaving a thin dry margin.',
        'Check top 5cm of soil every 4 days.'
      ]
    },
    {
      id: 'diag-ficus',
      plant: 'Ficus Lyrata',
      status: 'Leaf Spot',
      badgeClass: 'bg-error-container text-on-error-container',
      summary: 'Possible excess moisture',
      timeAgo: '3 days ago',
      image: 'assets/images/diagnosis-leafspot.svg',
      confidence: '89% AI Match',
      details: 'Dark brown necrotic spots suggest prolonged root wetness or cool standing water around the rootball.',
      actions: [
        'Pause watering until the top 7cm of substrate is dry.',
        'Improve airflow and move closer to bright indirect light.',
        'Inspect drainage holes to ensure runoff drains freely.'
      ]
    },
    {
      id: 'diag-pothos',
      plant: 'Pothos Aureus',
      status: 'Healthy',
      badgeClass: 'bg-primary-container text-on-primary-container',
      summary: 'Leaf in excellent health',
      timeAgo: '1 week ago',
      image: 'assets/images/pothos-aureus.jpg',
      confidence: '99% AI Match',
      details: 'Firm turgor, glossy cuticle, and vibrant chlorophyll distribution with zero pest activity detected.',
      actions: [
        'Maintain current indirect light and watering rhythm.',
        'Wipe foliage monthly with a damp microfiber cloth.'
      ]
    }
  ],

  SIMULATED_SCANS: [
    {
      plant: 'Monstera Thai Constellation',
      status: 'Healthy',
      badgeClass: 'bg-primary-container text-on-primary-container',
      summary: 'Strong variegation & optimal hydration',
      confidence: '97% AI Match',
      details: 'Cream variegation sectors show clean tissue without sunburn or edema. Leaf turgor is balanced.',
      actions: [
        'Keep in bright indirect light (400–800 FC).',
        'Continue checking top 5cm of chunky mix before watering.'
      ]
    },
    {
      plant: 'Philodendron Scandens',
      status: 'Thirsty',
      badgeClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
      summary: 'Slight leaf curl from dry substrate',
      confidence: '93% AI Match',
      details: 'Petiole angle and mild inward curling point to early dehydration stress.',
      actions: [
        'Water thoroughly with 200ml room-temperature water.',
        'Drain saucer completely after 15 minutes.'
      ]
    }
  ],

  SEASONS: {
    spring: {
      id: 'spring',
      label: 'Spring',
      icon: 'eco',
      title: 'Spring Growth Surge',
      tag: 'Resume fertilizing',
      body: 'New shoots are waking up. Restart balanced liquid fertilizer at half strength every 2–3 weeks and inspect rootbound pots for gentle repotting.',
      updated: 'Seasonal guide · Active growth'
    },
    summer: {
      id: 'summer',
      label: 'Summer',
      icon: 'light_mode',
      title: 'Summer Heat & Hydration',
      tag: 'Filter noon glare',
      body: 'High sun intensity can scorch variegated leaves. Pull sensitive aroids 60–90cm back from south/west glass or diffuse light with sheer curtains.',
      updated: 'Seasonal guide · Peak sun'
    },
    autumn: {
      id: 'autumn',
      label: 'Autumn',
      icon: 'wb_sunny',
      title: 'Autumn Light Advisory',
      tag: '50cm window rule',
      body: 'Days are getting shorter. Move your tropical plants within 50cm of south-facing windows to maximize sunlight without scorching foliage.',
      updated: 'Updated today'
    },
    winter: {
      id: 'winter',
      label: 'Winter',
      icon: 'ac_unit',
      title: 'Winter Dormancy Guard',
      tag: 'Cut watering by 30%',
      body: 'Cooler temperatures and dry radiators slow evaporation. Let the top half of substrate dry before watering and keep foliage away from cold drafts.',
      updated: 'Seasonal guide · Rest phase'
    }
  },

  ALERTS: [
    {
      id: 'thai-constellation',
      species: 'Monstera Thai Constellation',
      title: 'Variegation & Light Check',
      summary: 'White sections require bright filtered light to prevent browning and reversion. Reduce direct watering as cooler weather approaches.',
      icon: 'auto_awesome',
      tone: 'primary',
      metrics: ['Light: 400–800 FC', 'Water: Top 5cm dry', 'Soil: Extra chunky'],
      checklist: [
        'Place within bright indirect light so cream sectors keep photosynthesizing',
        'Wait until top 5cm of chunky mix is dry before watering deeply',
        'Check underside of leaves for early thrips or spider mites'
      ]
    },
    {
      id: 'philodendrons',
      species: 'Philodendrons (Pink Princess / Verrucosum)',
      title: 'Humidity & Moss Poles',
      summary: 'Maintain humidity above 60% to prevent new emergent leaves from sticking in the sheath. Keep moss poles consistently moist.',
      icon: 'potted_plant',
      tone: 'tertiary',
      metrics: ['Humidity: 60–75%', 'Pole: Evenly damp', 'Temp: 19–25°C'],
      checklist: [
        'Verify ambient hygrometer reads 60% or higher near climbing stems',
        'Slow-drip water from top of moss pole to hydrate aerial roots',
        'Gently wrap a damp cloth around stuck unfurling leaves (never force them)'
      ]
    }
  ],

  GUIDES: [
    {
      id: 'chunky-soil-mix',
      category: 'Soil',
      badge: 'Chunky Soil Mix',
      title: 'The Secret of Chunky Aroid Mix',
      readTime: '4 min read',
      image: 'assets/images/chunky-soil-mix.jpg',
      alt: 'Close up of rich chunky soil mix with perlite, orchid bark, and peat moss',
      summary: 'For aroids like Monsteras and Philodendrons, craft a fast-draining substrate mixing 40% peat, 30% pine bark, 20% perlite, and 10% activated charcoal.',
      steps: [
        'Use 40% coco coir or peat moss as a gentle moisture-retaining base.',
        'Add 30% medium orchid pine bark to create oxygen pockets around thick roots.',
        'Blend 20% coarse perlite or pumice to prevent compaction over time.',
        'Finish with 10% horticultural charcoal to absorb impurities and keep the mix sweet.'
      ],
      toolType: 'soil-calculator'
    },
    {
      id: 'mindful-watering',
      category: 'Watering',
      badge: 'Mindful Watering',
      title: 'The Finger & Pot Weight Test',
      readTime: '3 min read',
      image: 'assets/images/mindful-watering.jpg',
      alt: 'Water droplets falling onto a tropical leaf in soft morning sunlight',
      summary: 'Never water on a rigid schedule. Insert your finger 2 inches into soil: if dry, water deeply until runoff drains thoroughly.',
      steps: [
        'Lift the nursery pot right after watering so you memorize its heavy, hydrated weight.',
        'Before watering again, push a clean finger 5cm (2 inches) into the mix.',
        'If it feels cool and damp, wait 2–3 days and recheck.',
        'When dry, water slowly around the rim until 15% drains out the bottom holes, then empty the saucer.'
      ],
      toolType: 'watering-checker'
    },
    {
      id: 'moss-pole-care',
      category: 'Climbing',
      badge: 'Climbing & Roots',
      title: 'Moss Poles & Aerial Root Training',
      readTime: '5 min read',
      image: 'assets/images/moss-pole-care.jpg',
      alt: 'Monstera climbing a damp sphagnum moss pole with healthy aerial roots',
      summary: 'Guide aerial roots directly into damp sphagnum moss to unlock larger, more fenestrated leaves and sturdy upright stems.',
      steps: [
        'Position the moss pole behind the main stem (opposite the leaf petioles) so nodes press against the moss.',
        'Secure the stem—not the leaf petiole—using soft plant velcro.',
        'Invert a perforated water bottle on top of the pole once a week for a slow, even soak.',
        'Gently tuck emerging aerial roots into the moist moss layer so they anchor and feed.'
      ],
      toolType: 'pole-checker'
    }
  ],

  PRO_TIPS: [
    {
      id: 'wipe-leaves',
      text: 'Wipe leaves regularly with a damp microfiber cloth: you will boost photosynthesis by 15% and keep pests away.'
    },
    {
      id: 'tepid-water',
      text: 'Use room-temperature filtered or rested tap water. Ice-cold water shocks tropical root hairs and causes leaf spotting.'
    },
    {
      id: 'rotate-pots',
      text: 'Give potted plants a quarter-turn every Sunday so stems grow upright instead of leaning sharply toward the window.'
    },
    {
      id: 'drainage-check',
      text: 'Never let nursery pots sit in standing saucer water for more than 15 minutes—roots need oxygen as much as moisture.'
    },
    {
      id: 'quarantine-new',
      text: 'Keep newly bought plants separated by at least 2 meters for 14 days to protect your collection from hidden hitchhiking pests.'
    }
  ],

  LORE_HERO: {
    id: 'hero-monstera',
    archiveBadge: 'Botanical Archive • Mesoamerica',
    eyebrow: 'The Portal of Windows',
    title: 'Monstera Deliciosa: The Whispering Windows',
    image: 'assets/images/monstera-deliciosa.svg',
    quote: '"In forest folklore, each natural fenestration (slit) in a mature Monstera leaf was cut by moonlight so benevolent nocturnal spirits could pass through without tearing the plant\'s auric boundary."',
    affinity: 'Saturn & Sol',
    ward: 'Ward of Abundance',
    transit: 'Waxing Transit',
    timingNote: 'Best watered at midnight under Waxing Crescent',
    fullTale: [
      'Across Mesoamerican cloud-forest lore, the perforated leaves of Monstera Deliciosa were seen not as gaps, but as deliberate thresholds woven between canopy shadow and moonlight.',
      'Botanical elders observed that young leaves remain closed until the plant anchors firmly to a host tree; only then do the "windows" open to let monsoon wind and starlight pass through unscathed.',
      'In household folk magic, placing a mature fenestrated stem near an east-facing doorway invites clear discernment, steady abundance, and peaceful passage for restless thoughts.'
    ]
  },

  GRIMOIRE_SPECIES: [
    {
      id: 'lore-sansevieria',
      name: 'Sansevieria Trifasciata',
      planetTag: 'Mars • Protective Blade',
      planetColor: 'text-[#B08938]',
      moonPhase: 'Waning Moon',
      moonBadgeClass: 'bg-[#E3E0D8] text-[#4F5D53]',
      image: 'assets/images/sansevieria.jpg',
      quote: '"The Swords of Oya: Placed by thresholds to sever negative psychic currents and dissolve household tension before midnight."',
      ritual: 'Wipe upright blades with salt water during Dark Moon to recharge shielding energy.',
      loreBody: [
        'Known across West African and diasporic traditions as the Swords of Oya—guardian of winds, change, and threshold clarity—Sansevieria rises vertically like a sentinel.',
        'Because it releases oxygen after dusk through CAM photosynthesis, practitioners considered it an ally of quiet sleep and cleared domestic air.',
        'Place beside entryways or study desks and wipe each leaf upward from base to tip when resetting the mood of a room.'
      ]
    },
    {
      id: 'lore-pink-princess',
      name: "Philodendron 'Pink Princess'",
      planetTag: 'Venus • Heart Alchemy',
      planetColor: 'text-[#A85870]',
      moonPhase: 'Full Moon Peak',
      moonBadgeClass: 'bg-[#F3E2E6] text-[#863D52]',
      image: 'assets/images/philodendron-pink-princess.jpg',
      quote: '"The Maiden of Dusk: Ancient lore recounts that its rosy chimera emerges when dawn and dusk embrace in equal measure, attracting soft self-love."',
      ritual: 'Place rose quartz in the potting soil during the Pink Moon to deepen ruby variegation.',
      loreBody: [
        'Each leaf of the Pink Princess carries an unpredictable mosaic of deep forest green and blush rose—a botanical emblem of balance between rooted strength and tenderness.',
        'Modern green-witch folklore associates unstable variegation with creative alchemy: patience and steady light coax hidden color out of shadow.',
        'Mist gently at twilight and prune all-green reverted shoots only when you wish to redirect energy back into variegated nodes.'
      ]
    },
    {
      id: 'lore-thai-constellation',
      name: 'Monstera Thai Constellation',
      planetTag: 'Uranus • Astral Starlight',
      planetColor: 'text-[#9E7B35]',
      moonPhase: 'New Moon Seed',
      moonBadgeClass: 'bg-[#ECE5D8] text-[#695328]',
      image: 'assets/images/monstera-thai.jpg',
      quote: '"Cosmic Cartography: Modern botanic mystics hold that each splash of cream mirrors distant nebulae, grounding cosmic intuition into living soil."',
      ritual: 'Expose to clear starlight on the night of the New Moon to recharge celestial chlorophyll.',
      loreBody: [
        'Born from laboratory tissue culture in Thailand, its cream-flecked leaves resemble constellations scattered across midnight green.',
        'To contemporary herbalists, it symbolizes how human craft and natural vitality can co-create living star maps indoors.',
        'Because white speckled sectors lack chlorophyll, honor it with luminous indirect morning rays and airy, fast-draining bark.'
      ]
    }
  ]
};
