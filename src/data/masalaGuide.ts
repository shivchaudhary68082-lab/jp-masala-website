export interface MasalaGuideEntry {
  id: string;
  dishName: string;
  keywords: string[];
  productSlugs: string[];
  tip: string;
  isFallback?: boolean;
}

export const QUICK_SELECT_DISHES = [
  'Khichdi',
  'Gujarati Dal',
  'Pav Bhaji',
  'Masala Chai',
  'Sev Tameta',
  'Kathiyawadi Shaak',
] as const;

/**
 * 100% client-side Gujarati & Indian dish-to-spice database.
 * Every slug matches an exact product in src/data/products.ts (pure spices only).
 */
export const MASALA_GUIDE_DISHES: MasalaGuideEntry[] = [
  {
    id: 'khichdi',
    dishName: 'Khichdi (Vaghareli / Moong)',
    keywords: ['khichdi', 'khichadi', 'vaghareli khichdi', 'masala khichdi', 'moong khichdi', 'kadhi khichdi'],
    productSlugs: [
      'pure-salem-turmeric-powder',
      'akhu-jeeru-whole-cumin-seeds',
      'fresh-dhana-jeeru-powder',
      'guntur-reshampatti-chilli-powder',
    ],
    tip: 'Bloom Akhu Jeeru in warm ghee and add Guntur Reshampatti off the flame for fragrant vaghareli khichdi.',
  },
  {
    id: 'gujarati-dal',
    dishName: 'Gujarati Dal & Dal Tadka',
    keywords: ['gujarati dal', 'dal', 'daal', 'toovar dal', 'tuver dal', 'dal tadka', 'dal fry', 'mung dal'],
    productSlugs: [
      'pure-salem-turmeric-powder',
      'fresh-dhana-jeeru-powder',
      'akhu-jeeru-whole-cumin-seeds',
      'guntur-reshampatti-chilli-powder',
    ],
    tip: 'Simmer dal with Selam Haldar and Dhana-Jeeru, then finish with a ghee tadka of Akhu Jeeru and Reshampatti chilli.',
  },
  {
    id: 'pav-bhaji',
    dishName: 'Pav Bhaji',
    keywords: ['pav bhaji', 'paav bhaji', 'pavbhaji', 'bhaji'],
    productSlugs: [
      'kashmiri-red-chilli-powder',
      'fresh-dhana-jeeru-powder',
      'pure-salem-turmeric-powder',
      'special-garam-masala',
    ],
    tip: 'Cook Kashmiri Red Chilli in butter for rich natural street-style red colour without harsh heat.',
  },
  {
    id: 'masala-chai',
    dishName: 'Masala Chai',
    keywords: ['masala chai', 'chai', 'cha', 'tea', 'kadak chai', 'adrak chai', 'chaha', 'gujarati cha'],
    productSlugs: ['tea-masala'],
    tip: 'Add Tea Masala during the final 1–2 minutes of simmering so its fresh spice aroma stays bright in the cup.',
  },
  {
    id: 'sev-tameta',
    dishName: 'Sev Tameta Nu Shaak',
    keywords: ['sev tameta', 'sev tamatar', 'sev tameta nu shaak', 'tameta', 'tomato sabzi'],
    productSlugs: [
      'guntur-reshampatti-chilli-powder',
      'pure-salem-turmeric-powder',
      'fresh-dhana-jeeru-powder',
      'akhu-jeeru-whole-cumin-seeds',
    ],
    tip: 'Sauté tomatoes with turmeric and Dhana-Jeeru until glossy, and fold in crisp sev just before serving.',
  },
  {
    id: 'kathiyawadi-shaak',
    dishName: 'Kathiyawadi Shaak / Lasaniya Bateta',
    keywords: [
      'kathiyawadi shaak',
      'kathiyawadi',
      'kathiyavadi',
      'lasaniya bateta',
      'lasaniya',
      'ringna no olo',
      'olo',
      'baingan bharta',
    ],
    productSlugs: [
      'guntur-teja-spicy-chilli-powder',
      'kashmiri-red-chilli-powder',
      'fresh-dhana-jeeru-powder',
      'special-garam-masala',
    ],
    tip: 'Pair Guntur Teja for bold heat with Kashmiri Red Chilli for deep Kathiyawadi colour.',
  },
  {
    id: 'kadhi',
    dishName: 'Gujarati Kadhi',
    keywords: ['kadhi', 'gujarati kadhi', 'pakoda kadhi', 'dahi kadhi'],
    productSlugs: ['akhu-jeeru-whole-cumin-seeds', 'guntur-reshampatti-chilli-powder'],
    tip: 'Keep the kadhi white and fragrant, then crown it with a gentle ghee tadka of Akhu Jeeru and Reshampatti chilli.',
  },
  {
    id: 'shaak',
    dishName: 'Daily Gujarati Shaak / Sabji',
    keywords: ['shaak', 'shak', 'sabji', 'sabzi', 'mix veg', 'mixed veg', 'veg curry', 'curry'],
    productSlugs: [
      'guntur-reshampatti-chilli-powder',
      'pure-salem-turmeric-powder',
      'fresh-dhana-jeeru-powder',
      'akhu-jeeru-whole-cumin-seeds',
    ],
    tip: 'Add Dhana-Jeeru midway while simmering so its fresh coriander-cumin aroma binds smoothly with the gravy.',
  },
  {
    id: 'dhokla',
    dishName: 'Dhokla, Khaman & Handvo',
    keywords: ['dhokla', 'khaman', 'handvo', 'idra', 'muthiya', 'muthia', 'patra'],
    productSlugs: [
      'pure-salem-turmeric-powder',
      'guntur-reshampatti-chilli-powder',
      'akhu-jeeru-whole-cumin-seeds',
    ],
    tip: 'Use a gentle pinch of pure Selam turmeric in the batter for warm golden colour without bitterness.',
  },
  {
    id: 'undhiyu',
    dishName: 'Surti Undhiyu',
    keywords: ['undhiyu', 'undhiyo', 'surti undhiyu', 'winter shaak'],
    productSlugs: [
      'fresh-dhana-jeeru-powder',
      'guntur-reshampatti-chilli-powder',
      'pure-salem-turmeric-powder',
      'special-garam-masala',
    ],
    tip: 'Mix Fresh Dhana-Jeeru generously into the green masala stuffing and finish with a light pinch of Special Garam Masala.',
  },
  {
    id: 'bhindi',
    dishName: 'Bhinda Nu Shaak (Bhindi)',
    keywords: ['bhindi', 'bhinda', 'bhinda nu shaak', 'bhindi fry', 'okra', 'bharela bhinda'],
    productSlugs: [
      'fresh-dhana-jeeru-powder',
      'pure-salem-turmeric-powder',
      'guntur-reshampatti-chilli-powder',
      'akhu-jeeru-whole-cumin-seeds',
    ],
    tip: 'Cook bhindi uncovered until tender first, then sprinkle dry spices so the colour stays bright and never turns sticky.',
  },
  {
    id: 'paneer',
    dishName: 'Paneer Gravies & Tikka',
    keywords: [
      'paneer',
      'shahi paneer',
      'kadai paneer',
      'paneer butter masala',
      'mutter paneer',
      'palak paneer',
      'paneer bhurji',
      'punjabi gravy',
    ],
    productSlugs: [
      'kashmiri-red-chilli-powder',
      'pure-salem-turmeric-powder',
      'fresh-dhana-jeeru-powder',
      'special-garam-masala',
    ],
    tip: 'Sprinkle Special Garam Masala in the final minute off high heat to preserve rich aromatic finish.',
  },
  {
    id: 'pulao',
    dishName: 'Jeera Rice, Pulao & Biryani',
    keywords: ['pulao', 'pulav', 'biryani', 'jeera rice', 'jira rice', 'masala rice', 'rice', 'bhat'],
    productSlugs: [
      'akhu-jeeru-whole-cumin-seeds',
      'special-garam-masala',
      'pure-salem-turmeric-powder',
    ],
    tip: 'Let Akhu Jeeru crackle in hot ghee until golden before folding in soaked rice for unmistakable aroma.',
  },
  {
    id: 'thepla',
    dishName: 'Methi Thepla & Masala Paratha',
    keywords: ['thepla', 'methi thepla', 'paratha', 'parotha', 'bhakhri', 'roti', 'dhebra'],
    productSlugs: [
      'pure-salem-turmeric-powder',
      'guntur-reshampatti-chilli-powder',
      'fresh-dhana-jeeru-powder',
      'akhu-jeeru-whole-cumin-seeds',
    ],
    tip: 'Knead Reshampatti chilli, turmeric, and Dhana-Jeeru straight into warm oil-rubbed dough for soft travel-ready theplas.',
  },
  {
    id: 'farsan',
    dishName: 'Farsan, Bhajiya & Snacks',
    keywords: [
      'farsan',
      'gathiya',
      'bhajiya',
      'pakoda',
      'pakora',
      'samosa',
      'kachori',
      'chevdo',
      'chivda',
      'khakhra',
      'fafda',
      'namkeen',
    ],
    productSlugs: [
      'fresh-dhana-jeeru-powder',
      'guntur-reshampatti-chilli-powder',
      'akha-dhana-whole-coriander-seeds',
      'special-garam-masala',
    ],
    tip: 'Lightly crush Akha Dhana (whole coriander seeds) for authentic crunch and aroma in samosa and kachori fillings.',
  },
  {
    id: 'chutney',
    dishName: 'Garlic & Dry Chilli Chutney',
    keywords: ['chutney', 'chatni', 'lasan ni chutney', 'garlic chutney', 'dry chutney', 'thecha', 'marcha'],
    productSlugs: [
      'guntur-reshampatti-chilli-powder',
      'guntur-teja-spicy-chilli-powder',
      'akhu-jeeru-whole-cumin-seeds',
    ],
    tip: 'Blend garlic with a 2:1 mix of Reshampatti and Teja chilli plus roasted Akhu Jeeru for vibrant colour and punch.',
  },
  {
    id: 'aloo-bateta',
    dishName: 'Bateta Nu Shaak / Dum Aloo',
    keywords: ['aloo', 'bateta', 'bataka', 'potato', 'dum aloo', 'jeera aloo', 'sukhi bhaji'],
    productSlugs: [
      'akhu-jeeru-whole-cumin-seeds',
      'pure-salem-turmeric-powder',
      'guntur-reshampatti-chilli-powder',
      'fresh-dhana-jeeru-powder',
    ],
    tip: 'Coat boiled potatoes in turmeric and Dhana-Jeeru on low flame so every piece turns evenly golden and fragrant.',
  },
  {
    id: 'chole-chana',
    dishName: 'Chole, Chana Masala & Rajma',
    keywords: ['chole', 'chana', 'chana masala', 'rajma', 'kathol', 'desi chana', 'choli'],
    productSlugs: [
      'kashmiri-red-chilli-powder',
      'fresh-dhana-jeeru-powder',
      'special-garam-masala',
      'akhu-jeeru-whole-cumin-seeds',
    ],
    tip: 'Cook onions and tomato paste until oil separates before adding Dhana-Jeeru and Kashmiri chilli for hearty gravy body.',
  },
  {
    id: 'mag-moong',
    dishName: 'Mag / Moong Nu Shaak',
    keywords: ['mag', 'mug', 'moong', 'moong nu shaak', 'sprouts', 'usal', 'misal'],
    productSlugs: [
      'pure-salem-turmeric-powder',
      'fresh-dhana-jeeru-powder',
      'guntur-reshampatti-chilli-powder',
      'special-garam-masala',
    ],
    tip: 'Temper boiled mag with gentle garlic, turmeric, and Dhana-Jeeru, finishing with lemon juice and coriander.',
  },
  {
    id: 'cabbage-gobhi',
    dishName: 'Kobi, Gobhi & Phool Bateta',
    keywords: ['kobi', 'cabbage', 'gobhi', 'gobi', 'cauliflower', 'flower', 'patta gobhi', 'aloo gobi'],
    productSlugs: [
      'pure-salem-turmeric-powder',
      'fresh-dhana-jeeru-powder',
      'guntur-reshampatti-chilli-powder',
      'akhu-jeeru-whole-cumin-seeds',
    ],
    tip: 'Keep the flame medium-high briefly when tossing dry spices into cabbage or cauliflower to lock in clean flavour.',
  },
  {
    id: 'gourd-shaak',
    dishName: 'Dudhi, Tindora & Parval Shaak',
    keywords: ['dudhi', 'lauki', 'tindora', 'tinda', 'parval', 'galka', 'turiya', 'karela', 'bharela'],
    productSlugs: [
      'pure-salem-turmeric-powder',
      'fresh-dhana-jeeru-powder',
      'guntur-reshampatti-chilli-powder',
    ],
    tip: 'Balance mild gourds with Fresh Dhana-Jeeru and medium-heat Guntur Reshampatti for everyday home comfort.',
  },
  {
    id: 'dabeli-vadapav',
    dishName: 'Dabeli & Vada Pav Masala',
    keywords: ['dabeli', 'vada pav', 'vadapav', 'batata vada', 'puff', 'kutchi dabeli'],
    productSlugs: [
      'kashmiri-red-chilli-powder',
      'fresh-dhana-jeeru-powder',
      'akha-dhana-whole-coriander-seeds',
      'special-garam-masala',
    ],
    tip: 'Dry-roast Akha Dhana and grind coarsely with Kashmiri chilli for classic fragrant street-snack seasoning.',
  },
  {
    id: 'raita-chaas',
    dishName: 'Masala Chaas & Raita',
    keywords: ['chaas', 'chhas', 'buttermilk', 'raita', 'dahi', 'curd', 'lassi'],
    productSlugs: ['akhu-jeeru-whole-cumin-seeds', 'fresh-dhana-jeeru-powder'],
    tip: 'Dry-roast Akhu Jeeru until fragrant and crush freshly before stirring into chilled chaas or raita.',
  },
  {
    id: 'pickle-athanu',
    dishName: 'Athanu (Pickles)',
    keywords: ['athanu', 'pickle', 'achar', 'achaar', 'kairi', 'mango pickle', 'gunda', 'limbu'],
    productSlugs: [
      'guntur-reshampatti-chilli-powder',
      'akha-dhana-whole-coriander-seeds',
      'pure-salem-turmeric-powder',
    ],
    tip: 'Sun-warm raw spices lightly before mixing pickles so moisture stays out and flavour lasts all year.',
  },
  {
    id: 'haldi-milk',
    dishName: 'Haldi Doodh (Turmeric Milk)',
    keywords: ['haldi doodh', 'haldi milk', 'turmeric milk', 'golden milk', 'ukalo'],
    productSlugs: ['pure-salem-turmeric-powder'],
    tip: 'Whisk a small pinch of JP Selam Haldar (Selam Turmeric Powder) into gently simmered milk for clean colour and earthy warmth.',
  },
  {
    id: 'nasta-chaat',
    dishName: 'Poha, Upma & Chaat',
    keywords: ['poha', 'pauva', 'batata pauva', 'upma', 'bhel', 'chaat', 'sev puri', 'khichu'],
    productSlugs: [
      'pure-salem-turmeric-powder',
      'akhu-jeeru-whole-cumin-seeds',
      'fresh-dhana-jeeru-powder',
    ],
    tip: 'Add turmeric straight into warm oil before folding in rinsed poha for an even, bright yellow tint.',
  },
  {
    id: 'dal-bati',
    dishName: 'Dal Bati',
    keywords: ['dal bati', 'bati', 'rajasthani dal', 'panchmel dal'],
    productSlugs: [
      'guntur-teja-spicy-chilli-powder',
      'kashmiri-red-chilli-powder',
      'fresh-dhana-jeeru-powder',
      'special-garam-masala',
    ],
    tip: 'Finish panchmel dal with a sizzling ghee tadka of Kashmiri and Teja chilli plus a touch of Special Garam Masala.',
  },
  {
    id: 'tandoori-marinade',
    dishName: 'Tandoori & Tikka Marinades',
    keywords: ['tandoori', 'tikka', 'marinade', 'grill', 'roast', 'kebab', 'kabab'],
    productSlugs: [
      'kashmiri-red-chilli-powder',
      'pure-salem-turmeric-powder',
      'fresh-dhana-jeeru-powder',
      'special-garam-masala',
    ],
    tip: 'Mix Kashmiri Red Chilli into thick hung curd and oil for vibrant tandoori colour with balanced warmth.',
  },
  {
    id: 'home-masala',
    dishName: 'Homemade Spice Blends',
    keywords: ['garam masala', 'homemade masala', 'sambhar', 'rasam', 'masala blend', 'powder'],
    productSlugs: [
      'akha-dhana-whole-coriander-seeds',
      'akhu-jeeru-whole-cumin-seeds',
      'special-garam-masala',
    ],
    tip: 'Dry-roast Akha Dhana and Akhu Jeeru separately on low flame until aromatic before grinding fresh at home.',
  },
];

export const DEFAULT_MASALA_FALLBACK: MasalaGuideEntry = {
  id: 'daily-essentials-fallback',
  dishName: 'Daily Gujarati Essentials',
  keywords: [],
  productSlugs: [
    'guntur-reshampatti-chilli-powder',
    'pure-salem-turmeric-powder',
    'fresh-dhana-jeeru-powder',
  ],
  tip: 'These three daily staples form the backbone of most Gujarati and Indian dishes—message us on WhatsApp if you want a custom suggestion.',
  isFallback: true,
};

function normalizeDishText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function matchDishToSpices(rawQuery: string): MasalaGuideEntry {
  const query = normalizeDishText(rawQuery);
  if (!query) {
    return DEFAULT_MASALA_FALLBACK;
  }

  // 1. Exact keyword match
  for (const entry of MASALA_GUIDE_DISHES) {
    if (entry.keywords.some((kw) => normalizeDishText(kw) === query)) {
      return entry;
    }
  }

  // 2. Full keyword phrase inside query (prefer longest matched phrase)
  let bestPhraseMatch: { entry: MasalaGuideEntry; length: number } | null = null;
  for (const entry of MASALA_GUIDE_DISHES) {
    for (const kw of entry.keywords) {
      const normalizedKw = normalizeDishText(kw);
      if (normalizedKw.length >= 2 && (query.includes(normalizedKw) || normalizedKw.includes(query))) {
        const matchScore = normalizedKw === query ? 1000 : normalizedKw.length;
        if (!bestPhraseMatch || matchScore > bestPhraseMatch.length) {
          bestPhraseMatch = { entry, length: matchScore };
        }
      }
    }
  }
  if (bestPhraseMatch) {
    return bestPhraseMatch.entry;
  }

  // 3. Token overlap fallback
  const queryTokens = new Set(query.split(' ').filter((token) => token.length >= 2));
  let bestTokenMatch: { entry: MasalaGuideEntry; score: number } | null = null;

  for (const entry of MASALA_GUIDE_DISHES) {
    let score = 0;
    for (const kw of entry.keywords) {
      const kwTokens = normalizeDishText(kw).split(' ');
      for (const token of kwTokens) {
        if (queryTokens.has(token)) {
          score += token.length;
        }
      }
    }
    if (score > 0 && (!bestTokenMatch || score > bestTokenMatch.score)) {
      bestTokenMatch = { entry, score };
    }
  }

  return bestTokenMatch?.entry ?? DEFAULT_MASALA_FALLBACK;
}
