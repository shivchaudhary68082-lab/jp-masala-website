import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');

// Mirrors src/config/siteConfig.ts verbatim
const SITE = {
  BRAND_NAME: 'JP Masala Jalotra',
  BRAND_NAME_GU: 'જે.પી. મસાલા જલોત્રા',
  SITE_URL: 'https://jp-masala.web.app',
  PHONE_DISPLAY: '+91 95129 73027',
  TELEPHONE_SCHEMA: '+91-95129-73027',
  WHATSAPP_NUMBER: '919512973027',
  EMAIL: 'jpmasalajalotra@gmail.com',
  ADDRESS:
    'Beside Sawan Hotel, Abu-Ambaji Highway (NH58), Jalotra, Vadgam, Banaskantha, Gujarat 385001',
  FOUNDED: 'November 2024',
  FOUNDING_DATE_ISO: '2024-11',
  HOURS: 'Daily 8:00 AM - 8:00 PM (Open Sunday)',
  MAPS_URL: 'https://maps.google.com/maps?cid=1319801615048783260',
  OG_IMAGE_URL: 'https://jp-masala.web.app/og-image.jpg',
  GEO: {
    latitude: 24.141467,
    longitude: 72.5812497,
  },
  ALTERNATE_NAMES: [
    'JP Masala (NH58 Jalotra, Palanpur)',
    'JP Masala Jalotra Banaskantha',
  ],
  AREA_SERVED: [
    'Jalotra',
    'Palanpur',
    'Vadgam',
    'Ambaji',
    'Danta',
    'Chhapi',
    'Kheralu',
    'Satlasana',
    'Chitrasani',
    'Gola',
    'Malan',
    'Moriya',
    'Dhandha',
    'Virampur',
    'Sardarpura',
    'Vansol',
    'Chansol',
    'Saklana',
    'Sisrana',
    'Ghodiyal',
    'Banaskantha',
  ],
};

// Mirrors src/data/products.ts verbatim (9 real products, zero fake prices/ratings)
const PRODUCTS = [
  {
    slug: 'guntur-reshampatti-chilli-powder',
    name: 'Guntur Reshampatti Chilli Powder',
    category: 'Chilli Powders',
    description:
      'Pure ground Guntur Reshampatti red chilli powder prepared for everyday Gujarati cooking, dal, kadhi tadka, pickles, and chutneys.',
    image: '/images/products/guntur-reshampatti-chilli-powder.jpg',
    packSizes: ['250g', '500g', '1kg', '5kg+ Bulk'],
  },
  {
    slug: 'guntur-teja-spicy-chilli-powder',
    name: 'Guntur Teja Spicy Chilli Powder',
    category: 'Chilli Powders',
    description:
      'Pure ground Guntur Teja red chilli powder suited for spicy gravies, Kathiyawadi dishes, tadka, and dry chutneys.',
    image: '/images/products/guntur-teja-spicy-chilli-powder.jpg',
    packSizes: ['250g', '500g', '1kg', '5kg+ Bulk'],
  },
  {
    slug: 'kashmiri-red-chilli-powder',
    name: 'Kashmiri Red Chilli Powder',
    category: 'Chilli Powders',
    description:
      'Pure Kashmiri red chilli powder suited for rich natural red colour in Punjabi and festive gravies, tandoori marinades, pav bhaji, and mild curries.',
    image: '/images/products/kashmiri-red-chilli-powder.jpg',
    packSizes: ['250g', '500g', '1kg'],
    note: 'New Batch Arriving Soon — Pre-book via WhatsApp.',
  },
  {
    slug: 'pure-salem-turmeric-powder',
    name: 'Pure Selam Turmeric Powder (Haldar)',
    category: 'Ground Spices & Blends',
    description:
      'Pure ground Selam turmeric powder (Haldar) for everyday dal, shaak, khichdi, marinades, pickles, and warm turmeric milk.',
    image: '/images/products/selam-turmeric.jpg',
    packSizes: ['250g', '500g', '1kg', '5kg+ Bulk'],
  },
  {
    slug: 'fresh-dhana-jeeru-powder',
    name: 'Fresh Dhana-Jeeru Powder',
    category: 'Ground Spices & Blends',
    description:
      'Freshly ground blend of coriander seeds (dhana) and cumin seeds (jeeru) for daily Gujarati shaak, dal, farsan, raita, and chaas.',
    image: '/images/products/fresh-dhana-jeeru-powder.jpg',
    packSizes: ['250g', '500g', '1kg', '5kg+ Bulk'],
  },
  {
    slug: 'special-garam-masala',
    name: 'Pure Veg Special Garam Masala',
    category: 'Ground Spices & Blends',
    description:
      'JP Masala Jalotra pure veg finishing spice blend for curries, gravies, pulao, biryani, stuffed vegetables, and festive Indian dishes.',
    image: '/images/products/special-garam-masala.jpg',
    packSizes: ['100g', '250g', '500g', '5kg+ Bulk'],
  },
  {
    slug: 'tea-masala',
    name: 'Special Chai / Tea Masala',
    category: 'Ground Spices & Blends',
    description:
      'JP Masala Jalotra aromatic spice blend crafted for daily Indian masala chai as well as monsoon and winter kadak chai.',
    image: '/images/products/tea-masala.jpg',
    packSizes: ['100g', '250g'],
    note: 'Retail Packs Only (100g, 250g).',
  },
  {
    slug: 'akhu-jeeru-whole-cumin-seeds',
    name: 'Unjha Akhu Jeeru (Whole Cumin Seeds)',
    category: 'Whole Spices',
    description:
      'Whole cumin seeds for tadka (vaghar) in dal, kadhi, and sabzi, as well as jeera rice, pulao, and freshly roasted cumin powder for chaas.',
    image: '/images/products/akhu-jeeru-whole-cumin-seeds.jpg',
    packSizes: ['250g', '500g', '1kg', '5kg+ Bulk'],
  },
  {
    slug: 'akha-dhana-whole-coriander-seeds',
    name: 'Akha Dhana (Whole Coriander Seeds)',
    category: 'Whole Spices',
    description:
      'Whole coriander seeds suited for home-ground spices and masalas, pickles, tempering, and slow-cooked gravies.',
    image: '/images/products/akha-dhana-whole-coriander-seeds.jpg',
    packSizes: ['250g', '500g', '1kg', '5kg+ Bulk'],
  },
];

// Mirrors src/data/recipes.ts verbatim (5 authentic Gujarati recipes)
const RECIPES = [
  {
    slug: 'kathiyawadi-sev-tameta-nu-shaak',
    title: 'Kathiyawadi Sev Tameta Nu Shaak',
    category: 'Everyday Meals',
    image: '/images/recipes/sev-tameta.jpg',
    prepTime: '10 mins',
    cookTime: '15 mins',
    servings: '4 servings',
    description:
      'A beloved everyday Gujarati and Kathiyawadi family curry combining ripe tomatoes, sweet-tangy balance, and crisp besan sev—coloured naturally with Guntur Reshampatti Chilli Powder, JP Selam Haldar, and Fresh Dhana-Jeeru Powder.',
    heroSpices: [
      'Guntur Reshampatti Chilli Powder',
      'Selam Turmeric Powder (Selam Haldar)',
      'Fresh Dhana-Jeeru',
    ],
    ingredients: [
      '4 large ripe red tomatoes, finely chopped',
      '1 cup thick Kathiyawadi ratlami or plain sev',
      '1.5 tsp JP Masala Jalotra Guntur Reshampatti Chilli Powder',
      '1/2 tsp JP Selam Haldar (Selam Turmeric Powder)',
      '1.5 tsp JP Masala Jalotra Fresh Dhana-Jeeru Powder',
      '1/2 tsp mustard seeds and 1/2 tsp cumin seeds',
      '1 pinch hing (asafoetida) and 6 curry leaves',
      '2 tsp jaggery or sugar (adjust to taste)',
      '2 tbsp cooking oil, 1/2 cup warm water, salt to taste',
      '2 tbsp fresh chopped coriander leaves',
    ],
    steps: [
      'Heat oil in a kadai over medium flame. Add mustard seeds, cumin seeds, hing, and curry leaves until they crackle.',
      'Add chopped tomatoes and salt. Stir well and cook covered for 5 to 6 minutes until soft and juicy.',
      'Lower the flame and stir in JP Selam Haldar (Selam Turmeric Powder), Fresh Dhana-Jeeru Powder, and Guntur Reshampatti Chilli Powder.',
      'Sauté the tomatoes and spices for 2 minutes until oil gleams along the edges with bright natural red colour.',
      'Pour in warm water and jaggery, simmering gently for 4 minutes to create a glossy sweet-tangy gravy.',
      'Switch off the flame, fold in crisp sev just before serving, garnish with fresh coriander, and serve hot with bajra rotla or phulka roti.',
    ],
  },
  {
    slug: 'gujarati-shahi-undhiyu',
    title: 'Gujarati Shahi Undhiyu (Winter Special)',
    category: 'Winter Specials',
    image: '/images/recipes/undhiyu.jpg',
    prepTime: '25 mins',
    cookTime: '35 mins',
    servings: '6 servings',
    description:
      'A classic Gujarati winter delicacy featuring tender surti papdi, baby brinjals, purple yam, sweet potato, and methi muthiyas—slow-cooked with aromatic Fresh Dhana-Jeeru Powder, Unjha Cumin (Jeeru), Whole Khada Masala, and JP Garam Masala.',
    heroSpices: [
      'Fresh Dhana-Jeeru Powder',
      'Unjha Cumin (Jeeru)',
      'Whole Khada Masala',
      'JP Garam Masala',
    ],
    ingredients: [
      '300 g surti papdi (valor beans), strung and opened',
      '200 g purple yam (ratalu) and 150 g sweet potato, cubed',
      '4 baby brinjals and 4 baby potatoes, slit lengthwise',
      '12–14 crisp fried methi muthiyas',
      '1/2 cup fresh grated coconut and 1 cup chopped coriander leaves',
      '2.5 tbsp JP Masala Jalotra Fresh Dhana-Jeeru Powder',
      '1 tsp JP Masala Jalotra Akhu Jeeru (Unjha Cumin Seeds)',
      '1 tbsp Whole Khada Masala (bay leaf, clove, cinnamon, green cardamom)',
      '1 tsp JP Garam Masala (Special Garam Masala)',
      '1/2 tsp JP Selam Haldar, 1 tbsp green chilli-ginger paste, 1 tbsp sesame seeds',
      '3 tbsp peanut oil, pinch of hing, 1 tbsp lemon juice, salt & 1 tsp jaggery',
    ],
    steps: [
      'Combine fresh coconut, chopped coriander, green chilli-ginger paste, sesame seeds, Fresh Dhana-Jeeru Powder, turmeric, lemon juice, jaggery, and salt to make the stuffing masala.',
      'Stuff the slit baby brinjals and baby potatoes generously with half of the prepared green masala; toss the remaining masala with surti papdi.',
      'Heat peanut oil in a heavy wide vessel. Add Whole Khada Masala, JP Masala Jalotra Akhu Jeeru, and hing; let the spices release their warm winter aroma.',
      'Layer the cubed yam and sweet potato at the bottom, followed by seasoned surti papdi, stuffed brinjals, and stuffed potatoes. Sprinkle 1/2 cup warm water.',
      'Cover tightly with a rimmed lid and slow-cook on low flame for 25 to 30 minutes, gently shaking the pot occasionally without breaking the vegetables.',
      'Nestle in the methi muthiyas during the final 5 minutes, sprinkle JP Garam Masala on top, rest 5 minutes covered, and serve warm with crisp puris.',
    ],
  },
  {
    slug: 'nh58-dhaba-style-dal-tadka',
    title: 'NH58 Dhaba-Style Dal Tadka',
    category: 'Dhaba Specials',
    image: '/images/recipes/dal-tadka.jpg',
    prepTime: '10 mins',
    cookTime: '20 mins',
    servings: '4 servings',
    description:
      'Rich, aromatic highway-style dal inspired by Banaskantha’s Palanpur–Ambaji NH58 dhabas—built on creamy toovar dal, JP Selam Haldar, Unjha Cumin (Jeeru), bold Guntur Teja Chilli Powder, and finishing JP Garam Masala. Available in retail packs and 5kg+ bulk supply for hotels and dhabas.',
    heroSpices: [
      'JP Garam Masala',
      'Teja Chilli Powder',
      'Unjha Cumin (Jeeru)',
      'Selam Turmeric Powder',
    ],
    ingredients: [
      '1 cup toovar dal (or 3/4 cup toovar + 1/4 cup yellow moong dal), rinsed',
      '1/2 tsp JP Selam Haldar (Selam Turmeric Powder)',
      '1 tsp JP Masala Jalotra Akhu Jeeru (Unjha Cumin Seeds)',
      '3/4 tsp JP Masala Jalotra Guntur Teja Spicy Chilli Powder (adjust heat to taste)',
      '3/4 tsp JP Garam Masala (Special Garam Masala)',
      '1 medium onion, finely chopped & 2 ripe tomatoes, finely chopped',
      '6–8 garlic cloves, minced & 1 inch ginger, grated',
      '2 tbsp ghee, 1 tbsp butter, 2 dried red chillies, 1/4 tsp hing',
      'Salt to taste, 1 tbsp lemon juice, and fresh coriander leaves',
    ],
    steps: [
      'Pressure cook rinsed dal with 3 cups water, salt, and JP Selam Haldar (Selam Turmeric Powder) for 3 to 4 whistles until silky and soft.',
      'In a heavy kadai, heat butter and 1 tbsp ghee. Sauté minced garlic, ginger, and chopped onions until deep golden along the edges.',
      'Add chopped tomatoes and cook until pulpy. Stir in the whisked cooked dal, warm water to adjust body, and simmer for 6 to 7 minutes.',
      'Sprinkle JP Garam Masala into the simmering dal and finish with lemon juice and fresh chopped coriander.',
      'For the signature NH58 dhaba tadka, heat remaining ghee in a tadka pan. Crackle JP Masala Jalotra Akhu Jeeru, dried red chillies, and hing.',
      'Switch off the flame, stir in Guntur Teja Spicy Chilli Powder, and immediately pour the sizzling red tadka across the dal. Serve hot with jeera rice or tandoori roti.',
    ],
  },
  {
    slug: 'rajwadi-kadak-masala-chai',
    title: 'Rajwadi Kadak Masala Chai',
    category: 'Beverages',
    image: '/images/recipes/masala-chai.jpg',
    prepTime: '2 mins',
    cookTime: '8 mins',
    servings: '2 cups',
    description:
      'A rich, slow-simmered Rajwadi-style kadak chai finished with JP Special Chai Masala—freshly ground every week so essential spice oils burst open with unmistakable warmth and daily repeat freshness.',
    heroSpices: ['JP Special Chai Masala'],
    ingredients: [
      '1 cup water',
      '1 cup full-cream buffalo or cow milk',
      '2 tsp strong loose Assam CTC tea leaves',
      '2 to 3 tsp sugar (adjust to taste)',
      '1/2 inch fresh ginger, lightly crushed (optional)',
      '1/4 to 1/2 tsp JP Special Chai Masala (Tea Masala)',
    ],
    steps: [
      'Pour water into a heavy saucepan and bring it to a rolling boil over medium-high heat. Add crushed ginger if using.',
      'Add Assam tea leaves and sugar, boiling briskly for 2 minutes until the brew turns deep amber.',
      'Pour in the full-cream milk. Once the tea rises, lower the flame and simmer gently for 3 to 4 minutes for a velvety, kadak body.',
      'Sprinkle JP Special Chai Masala during the final 1 to 2 minutes of simmering so its weekly fresh-ground aroma stays vibrant rather than boiling off.',
      'Turn off the heat, rest covered for 30 seconds, strain into warmed cups, and enjoy hot.',
    ],
  },
  {
    slug: 'kathiyawadi-lasaniya-bateta-nu-shaak',
    title: 'Kathiyawadi Lasaniya Bateta Nu Shaak',
    category: 'Main Course',
    image: '/images/recipes/lasaniya-bateta.jpg',
    prepTime: '10 mins',
    cookTime: '20 mins',
    servings: '4 servings',
    description:
      'A classic Kathiyawadi favourite pairing tender baby potatoes with a fragrant garlic-chilli paste—blending Kashmiri Chilli Powder for deep natural red colour with Guntur Reshampatti Chilli Powder, JP Selam Haldar, and Fresh Dhana-Jeeru Powder, zero artificial dye.',
    heroSpices: [
      'Kashmiri Chilli Powder',
      'Guntur Reshampatti Chilli Powder',
      'Selam Turmeric Powder (Selam Haldar)',
      'Fresh Dhana-Jeeru',
    ],
    ingredients: [
      '500 g baby potatoes or cubed boiled potatoes',
      '12 to 15 garlic cloves, pounded into a coarse paste',
      '1.5 tsp JP Masala Jalotra Kashmiri Red Chilli Powder (for deep natural red colour)',
      '1 tsp JP Masala Jalotra Guntur Reshampatti Chilli Powder',
      '1/2 tsp JP Selam Haldar (Selam Turmeric Powder)',
      '2 tsp JP Masala Jalotra Fresh Dhana-Jeeru Powder',
      '1 tsp cumin seeds and 1/4 tsp hing (asafoetida)',
      '2 tbsp finely chopped tomato (optional, for silky gravy)',
      '3 tbsp cooking oil, 1/2 cup warm water, salt & fresh coriander',
    ],
    steps: [
      'In a bowl, combine pounded garlic with Kashmiri Red Chilli Powder, Guntur Reshampatti Chilli Powder, JP Selam Haldar, Fresh Dhana-Jeeru Powder, and 2 tbsp water to form a vibrant red paste.',
      'Heat oil in a heavy kadai over medium flame. Add cumin seeds and hing; let the seeds turn golden and aromatic.',
      'Add the garlic-chilli masala paste and sauté on low-medium heat for 3 to 4 minutes, stirring steadily until rich red oil separates along the edges.',
      'Stir in chopped tomato (if using) and cook 2 minutes until softened and glossy.',
      'Fold in the boiled potatoes and salt, coating every piece evenly in the natural red masala. Add warm water, cover, and simmer 5 to 6 minutes.',
      'Garnish with fresh chopped coriander leaves and serve hot with bajra rotla, bhakri, or crisp khakhra.',
    ],
  },
];

// Mirrors src/data/faq.ts verbatim (8 verified FAQs)
const CONTACT_FAQS = [
  {
    question: 'Which is the best masala shop for pure spices in Palanpur and Jalotra?',
    answer:
      'JP Masala Jalotra, located beside Sawan Hotel on the Palanpur–Ambaji Highway (NH58) in Jalotra, is a trusted destination for 100% pure, freshly ground spices. We supply chemical-free Guntur Reshampatti chilli powder, Selam turmeric powder (Selam Haldar), dhana-jeeru, and Unjha cumin directly from our grinding unit.',
  },
  {
    question: 'What are the current prices for Reshampatti chilli powder and other spices at JP Masala Jalotra?',
    answer:
      "Spice prices fluctuate based on Guntur and Unjha mandi rates. At JP Masala Jalotra, you get direct mill-fresh rates on retail packs (250g, 500g, 1kg) and wholesale bulk packs (5kg+). Message us directly on WhatsApp at +91 95129 73027 for today's latest retail and wholesale rate list.",
  },
  {
    question: 'Does JP Masala Jalotra supply wholesale spices for hotels, dhabas, and caterers in Palanpur?',
    answer:
      'Yes. JP Masala Jalotra is a reliable chilli powder manufacturer and wholesale spices supplier in Palanpur and Banaskantha. We supply freshly ground spices in 5kg, 10kg, and 25kg+ bulk packing at special wholesale rates for hotels, restaurants, dhabas, caterers, and kirana retailers.',
  },
  {
    question: 'Is JP Masala Jalotra open on Sundays near Palanpur?',
    answer:
      'Yes! While many spice shops in Palanpur remain closed on Sundays, JP Masala Jalotra is open every day—including Sundays—from 8:00 AM to 8:00 PM, making it convenient for working families and Ambaji Highway travellers to buy fresh spices anytime.',
  },
  {
    question: 'Are JP Masala Jalotra spices 100% pure with no artificial colours or fillers?',
    answer:
      'Absolutely. All JP Masala Jalotra spices are 100% pure with zero artificial colours, starch, or chemical additives. We grind our spices in small weekly batches to preserve their natural colour, essential oils, aroma, and authentic taste.',
  },
  {
    question: 'Which areas does JP Masala Jalotra serve around Palanpur and Banaskantha?',
    answer:
      'Our shop and unit are on NH58 in Jalotra, and we serve retail and wholesale customers across Palanpur, Jalotra, Vadgam, Chhapi, Ambaji, Danta, Kheralu, Satlasana, Chitrasani, Gola, Malan, Vansol, and surrounding Banaskantha villages.',
  },
  {
    question:
      'What is the difference between Reshampatti, Teja, and Kashmiri chilli powder? Which is best for home use?',
    answer:
      'Guntur Reshampatti offers balanced medium heat and a rich natural red colour, making it the top choice for daily Gujarati cooking. Guntur Teja is best for those who prefer strong heat, while Kashmiri chilli is ideal for a deep red colour with very mild pungency.',
  },
  {
    question: "How can I check today's rates or place an order from home?",
    answer:
      "You can message us directly on WhatsApp at +91 95129 73027 or click any WhatsApp button on our website to get today's retail (250g, 500g, 1kg) and 5kg+ wholesale prices and book your order.",
  },
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function serializeJsonLd(schema) {
  return JSON.stringify(schema).replace(/</g, '\\u003c');
}

function buildCanonicalUrl(routePath) {
  const normalized = routePath.startsWith('/') ? routePath : `/${routePath}`;
  if (normalized === '/') return `${SITE.SITE_URL}/`;
  return `${SITE.SITE_URL}${normalized.replace(/\/+$/, '')}`;
}

function resolveAbsoluteUrl(assetPath) {
  if (/^https?:\/\//i.test(assetPath)) return assetPath;
  return `${SITE.SITE_URL}${assetPath.startsWith('/') ? assetPath : `/${assetPath}`}`;
}

function toIsoDuration(label) {
  const minutesMatch = label.match(/(\d+)\s*(?:min|mins|minute|minutes)/i);
  if (minutesMatch) return `PT${minutesMatch[1]}M`;
  const hoursMatch = label.match(/(\d+)\s*(?:hr|hrs|hour|hours)/i);
  if (hoursMatch) return `PT${hoursMatch[1]}H`;
  return undefined;
}

function buildLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness', 'GroceryStore'],
    '@id': SITE.SITE_URL,
    name: SITE.BRAND_NAME,
    alternateName: [...SITE.ALTERNATE_NAMES],
    url: SITE.SITE_URL,
    image: SITE.OG_IMAGE_URL,
    foundingDate: SITE.FOUNDING_DATE_ISO,
    description:
      'JP Masala Jalotra is an independent pure Indian spices retail and 5kg+ wholesale shop beside Sawan Hotel on NH58 (Abu-Ambaji Highway), Jalotra, Vadgam, Banaskantha, Gujarat 385001.',
    telephone: SITE.TELEPHONE_SCHEMA,
    email: SITE.EMAIL,
    hasMap: SITE.MAPS_URL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Beside Sawan Hotel, Abu-Ambaji Highway (NH58), Jalotra, Vadgam',
      addressLocality: 'Jalotra',
      addressRegion: 'Gujarat',
      postalCode: '385001',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.GEO.latitude,
      longitude: SITE.GEO.longitude,
    },
    areaServed: [...SITE.AREA_SERVED],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '08:00',
        closes: '20:00',
      },
    ],
  };
}

function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

function buildFaqSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

function buildProductSchema(product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    category: product.category,
    brand: {
      '@type': 'Brand',
      name: SITE.BRAND_NAME,
    },
    seller: {
      '@type': 'Organization',
      name: SITE.BRAND_NAME,
    },
    url: buildCanonicalUrl(`/products/${product.slug}`),
    image: resolveAbsoluteUrl(product.image),
  };
}

function buildRecipeNode(recipe) {
  const prepTime = toIsoDuration(recipe.prepTime);
  const cookTime = toIsoDuration(recipe.cookTime);
  return {
    '@type': 'Recipe',
    name: recipe.title,
    description: recipe.description,
    image: resolveAbsoluteUrl(recipe.image),
    recipeCategory: recipe.category,
    recipeCuisine: 'Gujarati',
    keywords: [
      SITE.BRAND_NAME,
      'Gujarati recipe',
      'Selam Haldar',
      'Salem Turmeric',
      'pure Indian spices',
      ...recipe.heroSpices,
    ].join(', '),
    ...(prepTime ? { prepTime } : {}),
    ...(cookTime ? { cookTime } : {}),
    recipeYield: recipe.servings,
    recipeIngredient: recipe.ingredients,
    recipeInstructions: recipe.steps.map((text, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      text,
    })),
    author: {
      '@type': 'Organization',
      name: SITE.BRAND_NAME,
    },
    url: buildCanonicalUrl(`/recipes/${recipe.slug}`),
  };
}

function buildNoscriptFooterNav() {
  return [
    '<p>',
    `<strong>Address:</strong> ${escapeHtml(SITE.ADDRESS)}<br />`,
    `<strong>Business Hours:</strong> ${escapeHtml(SITE.HOURS)}<br />`,
    `<strong>Phone / WhatsApp:</strong> <a href="tel:${escapeHtml(SITE.TELEPHONE_SCHEMA.replace(/-/g, ''))}">${escapeHtml(SITE.PHONE_DISPLAY)}</a><br />`,
    `<strong>Email:</strong> <a href="mailto:${escapeHtml(SITE.EMAIL)}">${escapeHtml(SITE.EMAIL)}</a>`,
    '</p>',
    '<nav aria-label="JP Masala Jalotra pages"><ul>',
    '<li><a href="/">Home</a></li>',
    '<li><a href="/products">Pure Indian Spices (9 Products)</a></li>',
    '<li><a href="/our-story">Our Story</a></li>',
    '<li><a href="/quality">5-Step Quality &amp; Weekly-Fresh Grinding</a></li>',
    '<li><a href="/recipes">Gujarati Recipes (5 Recipes)</a></li>',
    '<li><a href="/wholesale">Wholesale &amp; Bulk Supply (5 kg+ Packing)</a></li>',
    '<li><a href="/contact">Contact &amp; FAQ</a></li>',
    '<li><a href="/privacy">Privacy Policy</a></li>',
    '</ul></nav>',
  ].join('');
}

function wrapNoscript(innerHtml) {
  return `<noscript><div style="max-width:720px;margin:0 auto;padding:2rem 1.25rem;font-family:sans-serif;line-height:1.6;color:#241712;background:#f3ebdd;">${innerHtml}${buildNoscriptFooterNav()}</div></noscript>`;
}

function buildRouteHtml(template, route) {
  const canonicalUrl = buildCanonicalUrl(route.path);
  const ogImageUrl = resolveAbsoluteUrl(route.image || SITE.OG_IMAGE_URL);
  const ogType = route.ogType || 'website';
  const safeTitle = escapeHtml(route.title);
  const safeDesc = escapeHtml(route.description);
  const safeCanonical = escapeHtml(canonicalUrl);
  const safeOgImage = escapeHtml(ogImageUrl);

  let html = template;

  // Replace <title>
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);

  // Replace meta description
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${safeDesc}" />`
  );

  // Replace canonical link
  html = html.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/i,
    `<link rel="canonical" href="${safeCanonical}" />`
  );

  // Replace Open Graph tags
  html = html.replace(
    /<meta\s+property="og:site_name"[\s\S]*?\/>/i,
    `<meta property="og:site_name" content="${escapeHtml(SITE.BRAND_NAME)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/i,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"[\s\S]*?\/>/i,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/i,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"[\s\S]*?\/>/i,
    `<meta property="og:image" content="${safeOgImage}" />`
  );

  // Replace Twitter tags
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/>/i,
    `<meta name="twitter:image" content="${safeOgImage}" />`
  );

  // Remove any previously injected static JSON-LD scripts and inject route schemas before </head>
  html = html.replace(
    /\s*<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi,
    ''
  );
  if (Array.isArray(route.schemas) && route.schemas.length > 0) {
    const schemaScripts = route.schemas
      .map(
        ({ id, schema }) =>
          `    <script type="application/ld+json" data-seo-schema="${escapeHtml(id)}">${serializeJsonLd(schema)}</script>`
      )
      .join('\n');
    html = html.replace('</head>', `${schemaScripts}\n  </head>`);
  }

  // Replace <noscript>...</noscript> with route-specific fallback content
  if (route.noscriptHtml) {
    html = html.replace(
      /<noscript>[\s\S]*?<\/noscript>/i,
      wrapNoscript(route.noscriptHtml)
    );
  }

  return html;
}

function buildRoutes() {
  const routes = [
    // Root home page (enriched with static LocalBusiness/GroceryStore/Organization JSON-LD)
    {
      path: '/',
      title: `${SITE.BRAND_NAME} | Pure Spices & Masala Shop, Jalotra Palanpur`,
      description: `${SITE.BRAND_NAME} — pure spices & masala shop on NH58 (Abu-Ambaji Highway), Jalotra, Palanpur. Freshly ground chillies, turmeric & blends. Daily 8 AM – 8 PM.`,
      image: '/og-image.jpg',
      schemas: [{ id: 'local-business', schema: buildLocalBusinessSchema() }],
      noscriptHtml: null, // preserve root index.html noscript verbatim
    },
    // Static pages (7 routes)
    {
      path: '/products',
      title: `Pure Spices & Chilli Powder | ${SITE.BRAND_NAME} Palanpur & Jalotra`,
      description:
        'Freshly ground chilli powder & pure spices in Palanpur & Jalotra: Guntur Reshampatti, Teja, Kashmiri, Selam turmeric (Selam Haldar), dhana-jeeru, cumin & blends.',
      image: '/og-image.jpg',
      schemas: [
        {
          id: 'breadcrumb',
          schema: buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Products', path: '/products' },
          ]),
        },
      ],
      noscriptHtml: `<h1>Pure Indian Spices Catalog — ${escapeHtml(SITE.BRAND_NAME)}</h1><p>Explore 9 freshly ground pure Indian spices, blends, and whole seeds from ${escapeHtml(SITE.BRAND_NAME)} on NH58, Jalotra, Palanpur. Direct mill-fresh rates via WhatsApp.</p><ul>${PRODUCTS.map((p) => `<li><a href="/products/${escapeHtml(p.slug)}">${escapeHtml(p.name)}</a> — ${escapeHtml(p.description)}</li>`).join('')}</ul>`,
    },
    {
      path: '/our-story',
      title: `Our Story — ${SITE.BRAND_NAME} | Jalotra, Gujarat`,
      description:
        'Started by our father in November 2024 on NH58, Jalotra, Banaskantha. Hand-selected Grade-A whole spices ground fresh every week.',
      image: '/images/story/story-origin.jpg',
      schemas: [
        {
          id: 'breadcrumb',
          schema: buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Our Story', path: '/our-story' },
          ]),
        },
      ],
      noscriptHtml: `<h1>Our Story — ${escapeHtml(SITE.BRAND_NAME)} (${escapeHtml(SITE.BRAND_NAME_GU)})</h1><p>Founded in ${escapeHtml(SITE.FOUNDED)} beside Sawan Hotel on NH58 (Abu-Ambaji Highway), Jalotra, Vadgam, Banaskantha, Gujarat. ${escapeHtml(SITE.BRAND_NAME)} personally hand-selects Grade-A whole spices and grinds them fresh weekly in small batches with zero artificial colours or fillers.</p>`,
    },
    {
      path: '/quality',
      title: `Quality & Process — ${SITE.BRAND_NAME} | Jalotra`,
      description:
        'See our 5-step process in Jalotra, Banaskantha: personal sourcing, sun-drying, cleaning, weekly cyclone grinding, and zip-lock or bulk packing.',
      image: '/images/process/step-04-grinding.jpg',
      schemas: [
        {
          id: 'breadcrumb',
          schema: buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Quality & Process', path: '/quality' },
          ]),
        },
      ],
      noscriptHtml: `<h1>5-Step Quality &amp; Grinding Process — ${escapeHtml(SITE.BRAND_NAME)}</h1><p>Every batch of ${escapeHtml(SITE.BRAND_NAME)} spices follows 5 steps: (1) Personal sourcing of Grade-A whole spices, (2) Natural sun-drying, (3) Thorough cleaning, (4) Weekly small-batch blower-assisted cyclone grinding, and (5) Airtight zip-lock retail or 5kg+ bulk wholesale packing.</p>`,
    },
    {
      path: '/recipes',
      title: `Gujarati Recipes — ${SITE.BRAND_NAME} | Jalotra`,
      description: `Cook Kathiyawadi Sev Tameta, Gujarati Shahi Undhiyu, NH58 Dhaba-Style Dal Tadka, Rajwadi Kadak Masala Chai, and Lasaniya Bateta with pure ${SITE.BRAND_NAME} spices.`,
      image: '/images/recipes/sev-tameta.jpg',
      schemas: [
        {
          id: 'recipes-graph',
          schema: {
            '@context': 'https://schema.org',
            '@graph': RECIPES.map((r) => buildRecipeNode(r)),
          },
        },
        {
          id: 'breadcrumb',
          schema: buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Recipes', path: '/recipes' },
          ]),
        },
      ],
      noscriptHtml: `<h1>Authentic Gujarati Recipes — ${escapeHtml(SITE.BRAND_NAME)}</h1><p>Cook 5 authentic Gujarati recipes using freshly ground ${escapeHtml(SITE.BRAND_NAME)} pure Indian spices:</p><ul>${RECIPES.map((r) => `<li><a href="/recipes/${escapeHtml(r.slug)}">${escapeHtml(r.title)}</a> — ${escapeHtml(r.description)}</li>`).join('')}</ul>`,
    },
    {
      path: '/wholesale',
      title: `Wholesale Spices Supplier | ${SITE.BRAND_NAME} Palanpur & Banaskantha`,
      description:
        'Wholesale spices supplier in Palanpur, Vadgam, Chhapi, Ambaji & Banaskantha. 5kg+ bulk packing for hotels, dhabas, caterers & kirana stores.',
      image: '/images/gallery/bulk-wholesale-packing.jpg',
      schemas: [
        {
          id: 'breadcrumb',
          schema: buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Wholesale', path: '/wholesale' },
          ]),
        },
      ],
      noscriptHtml: `<h1>Wholesale &amp; Bulk Spice Supply — ${escapeHtml(SITE.BRAND_NAME)}</h1><p>Freshly ground pure Indian spices in 5kg, 10kg, 25kg+ and assorted bulk packing for hotels, dhabas, caterers, and kirana stores across Palanpur, Jalotra, Vadgam, Chhapi, Ambaji, and Banaskantha. Message ${escapeHtml(SITE.PHONE_DISPLAY)} on WhatsApp for today's mandi-linked wholesale rate list.</p>`,
    },
    {
      path: '/contact',
      title: `Contact ${SITE.BRAND_NAME} — NH58 Jalotra, Palanpur, Banaskantha`,
      description: `Visit ${SITE.BRAND_NAME} beside Sawan Hotel, NH58, Jalotra, Palanpur. ${SITE.HOURS}. Call or WhatsApp ${SITE.PHONE_DISPLAY}.`,
      image: '/images/gallery/nh58-storefront.jpg',
      schemas: [
        { id: 'local-business', schema: buildLocalBusinessSchema() },
        { id: 'faq-page', schema: buildFaqSchema(CONTACT_FAQS) },
        {
          id: 'breadcrumb',
          schema: buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        },
      ],
      noscriptHtml: `<h1>Contact ${escapeHtml(SITE.BRAND_NAME)} &amp; FAQ</h1><p>Visit ${escapeHtml(SITE.BRAND_NAME)} beside Sawan Hotel on NH58 (Abu-Ambaji Highway), Jalotra, Vadgam, Banaskantha, Gujarat 385001. Open ${escapeHtml(SITE.HOURS)}.</p><h2>Frequently Asked Questions</h2><dl>${CONTACT_FAQS.map((f) => `<dt><strong>${escapeHtml(f.question)}</strong></dt><dd>${escapeHtml(f.answer)}</dd>`).join('')}</dl>`,
    },
    {
      path: '/privacy',
      title: `Privacy Policy — ${SITE.BRAND_NAME} | Jalotra`,
      description: `Plain-English privacy policy for ${SITE.BRAND_NAME} in Jalotra, Banaskantha. No backend database and no server storage of website form submissions.`,
      image: '/og-image.jpg',
      schemas: [
        {
          id: 'breadcrumb',
          schema: buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Privacy Policy', path: '/privacy' },
          ]),
        },
      ],
      noscriptHtml: `<h1>Privacy Policy — ${escapeHtml(SITE.BRAND_NAME)}</h1><p>This website is a static informational catalog for ${escapeHtml(SITE.BRAND_NAME)} (${escapeHtml(SITE.SITE_URL)}). There is no backend database, user login, or server storage of form submissions; enquiries open directly in WhatsApp on your device.</p>`,
    },
  ];

  // 9 Product detail pages
  for (const product of PRODUCTS) {
    routes.push({
      path: `/products/${product.slug}`,
      title: `${product.name} — ${SITE.BRAND_NAME} | Jalotra`,
      description: product.description,
      image: product.image,
      schemas: [
        { id: 'product', schema: buildProductSchema(product) },
        {
          id: 'breadcrumb',
          schema: buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Products', path: '/products' },
            { name: product.name, path: `/products/${product.slug}` },
          ]),
        },
      ],
      noscriptHtml: `<h1>${escapeHtml(product.name)} — ${escapeHtml(SITE.BRAND_NAME)}</h1><p>${escapeHtml(product.description)}</p><p><strong>Category:</strong> ${escapeHtml(product.category)}<br /><strong>Available Pack Sizes:</strong> ${escapeHtml(product.packSizes.join(', '))}${product.note ? `<br /><strong>Note:</strong> ${escapeHtml(product.note)}` : ''}</p><p>Message ${escapeHtml(SITE.BRAND_NAME)} on WhatsApp at ${escapeHtml(SITE.PHONE_DISPLAY)} for today's direct mill-fresh rate.</p>`,
    });
  }

  // 5 Recipe detail pages
  for (const recipe of RECIPES) {
    routes.push({
      path: `/recipes/${recipe.slug}`,
      title: `${recipe.title} — ${SITE.BRAND_NAME} Recipes`,
      description: recipe.description,
      image: recipe.image,
      ogType: 'article',
      schemas: [
        {
          id: 'recipe',
          schema: {
            '@context': 'https://schema.org',
            ...buildRecipeNode(recipe),
          },
        },
        {
          id: 'breadcrumb',
          schema: buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Recipes', path: '/recipes' },
            { name: recipe.title, path: `/recipes/${recipe.slug}` },
          ]),
        },
      ],
      noscriptHtml: `<h1>${escapeHtml(recipe.title)} — ${escapeHtml(SITE.BRAND_NAME)}</h1><p>${escapeHtml(recipe.description)}</p><p><strong>Prep Time:</strong> ${escapeHtml(recipe.prepTime)} | <strong>Cook Time:</strong> ${escapeHtml(recipe.cookTime)} | <strong>Servings:</strong> ${escapeHtml(recipe.servings)}</p><h2>Ingredients</h2><ul>${recipe.ingredients.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul><h2>Steps</h2><ol>${recipe.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>`,
    });
  }

  return routes;
}

function main() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`Missing build template at ${TEMPLATE_PATH}. Run "vite build" first.`);
  }

  const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');
  const routes = buildRoutes();

  for (const route of routes) {
    const html = buildRouteHtml(template, route);
    const outPath =
      route.path === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, route.path.replace(/^\/+/, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf8');
  }

  console.log(`Generated static route HTML for ${routes.length} routes in dist/.`);
}

main();
