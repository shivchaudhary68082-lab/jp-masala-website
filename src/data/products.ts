export interface ProductImage {
  src: string;
  alt: string;
  label?: string;
}

export interface Product {
  slug: string;
  name: string;
  category: string;
  description: string;
  images: ProductImage[];
  packSizes: string[];
  ingredients: string[];
  uses: string[];
  storage: string;
  featured: boolean;
}

export const SAMPLE_PRODUCT_SLUG = 'guntur-reshampatti-chilli-powder';

/**
 * Official JP Masala pure Indian spices catalog (9 real products).
 * Do not add invented products, ratings, awards, certifications, health claims, or dry fruits.
 */
export const PRODUCTS: Product[] = [
  // Chilli Powders
  {
    slug: 'guntur-reshampatti-chilli-powder',
    name: 'Guntur Reshampatti Chilli Powder',
    category: 'Chilli Powders',
    description:
      'Pure ground Guntur Reshampatti red chilli powder prepared for everyday Gujarati cooking, dal, kadhi tadka, pickles, and chutneys.',
    images: [],
    packSizes: ['250g', '500g', '1kg', '5kg Bulk'],
    ingredients: ['100% Pure Guntur Reshampatti Red Chillies'],
    uses: ['Daily Gujarati shaak & curries', 'Dal & kadhi tadka', 'Pickles & chutneys'],
    storage: 'Store in a cool, dry place away from direct sunlight. Keep tightly sealed after every use.',
    featured: true,
  },
  {
    slug: 'guntur-teja-spicy-chilli-powder',
    name: 'Guntur Teja Spicy Chilli Powder',
    category: 'Chilli Powders',
    description:
      'Pure ground Guntur Teja red chilli powder suited for spicy gravies, Kathiyawadi dishes, tadka, and dry chutneys.',
    images: [],
    packSizes: ['250g', '500g', '1kg', '5kg Bulk'],
    ingredients: ['100% Pure Guntur Teja Red Chillies'],
    uses: ['Spicy gravies & sabzis', 'Kathiyawadi dishes', 'Tadka & dry chutneys'],
    storage: 'Store in a cool, dry place away from direct sunlight. Keep tightly sealed after every use.',
    featured: true,
  },
  {
    slug: 'kashmiri-red-chilli-powder',
    name: 'Kashmiri Red Chilli Powder',
    category: 'Chilli Powders',
    description:
      'Pure Kashmiri red chilli powder suited for rich red colour in Punjabi and festive gravies, tandoori marinades, pav bhaji, and mild curries.',
    images: [],
    packSizes: ['250g', '500g', '1kg', '5kg Bulk'],
    ingredients: ['100% Pure Kashmiri Red Chillies'],
    uses: [
      'Rich red colour in Punjabi & festive gravies',
      'Tandoori marinades',
      'Pav Bhaji & mild curries',
    ],
    storage: 'Store in a cool, dry place away from direct sunlight. Keep tightly sealed after every use.',
    featured: true,
  },

  // Ground Spices & Blends
  {
    slug: 'pure-salem-turmeric-powder',
    name: 'Pure Salem Turmeric Powder (Haldi)',
    category: 'Ground Spices & Blends',
    description:
      'Pure ground Salem turmeric (haldi) for everyday dal, shaak, khichdi, marinades, pickles, and warm turmeric milk.',
    images: [],
    packSizes: ['250g', '500g', '1kg', '5kg Bulk'],
    ingredients: ['100% Pure Salem Turmeric (Haldi)'],
    uses: ['Everyday dal, shaak & khichdi', 'Marinades & pickles', 'Warm turmeric milk'],
    storage: 'Store in a cool, dry place away from moisture and direct sunlight. Keep tightly sealed.',
    featured: true,
  },
  {
    slug: 'fresh-dhana-jeeru-powder',
    name: 'Fresh Dhana-Jeeru Powder',
    category: 'Ground Spices & Blends',
    description:
      'Freshly ground blend of coriander seeds (dhana) and cumin seeds (jeeru) for daily Gujarati shaak, dal, farsan, raita, and chaas.',
    images: [],
    packSizes: ['250g', '500g', '1kg', '5kg Bulk'],
    ingredients: ['Coriander Seeds (Dhana)', 'Cumin Seeds (Jeeru)'],
    uses: ['Daily Gujarati shaak & dal', 'Farsan & snacks seasoning', 'Raita & chaas'],
    storage: 'Store in a cool, dry, airtight container or sealed pouch to retain fresh aroma.',
    featured: true,
  },
  {
    slug: 'special-garam-masala',
    name: 'Special Garam Masala',
    category: 'Ground Spices & Blends',
    description:
      'JP Masala finishing spice blend for curries, gravies, pulao, biryani, stuffed vegetables, and festive Indian dishes.',
    images: [],
    packSizes: ['100g', '250g', '500g', '1kg', '5kg Bulk'],
    ingredients: [
      'Traditional blend of hand-selected whole spices (exact ingredient list printed on pack).',
    ],
    uses: [
      'Finishing spice for curries & gravies',
      'Pulao, biryani & stuffed vegetables',
      'Festive Indian dishes',
    ],
    storage: 'Store tightly sealed in a cool, dry place away from heat and moisture.',
    featured: true,
  },
  {
    slug: 'tea-masala',
    name: 'Tea Masala',
    category: 'Ground Spices & Blends',
    description:
      'JP Masala spice blend crafted for daily Indian masala chai as well as monsoon and winter kadak chai.',
    images: [],
    packSizes: ['100g', '250g', '500g', '1kg', '5kg Bulk'],
    ingredients: [
      'Traditional blend of hand-selected whole spices (exact ingredient list printed on pack).',
    ],
    uses: ['Daily Indian masala chai', 'Monsoon & winter kadak chai'],
    storage: 'Store tightly sealed in a cool, dry place away from moisture.',
    featured: false,
  },

  // Whole Spices
  {
    slug: 'akhu-jeeru-whole-cumin-seeds',
    name: 'Akhu Jeeru (Whole Cumin Seeds)',
    category: 'Whole Spices',
    description:
      'Whole cumin seeds for tadka (vaghar) in dal, kadhi, and sabzi, as well as jeera rice, pulao, and freshly roasted cumin powder for chaas.',
    images: [],
    packSizes: ['250g', '500g', '1kg', '5kg Bulk'],
    ingredients: ['100% Whole Cumin Seeds'],
    uses: [
      'Tadka (vaghar) for dal, kadhi & sabzi',
      'Jeera rice & pulao',
      'Roasted cumin powder for chaas',
    ],
    storage: 'Store in an airtight container or sealed pouch in a cool, dry place.',
    featured: false,
  },
  {
    slug: 'akha-dhana-whole-coriander-seeds',
    name: 'Akha Dhana (Whole Coriander Seeds)',
    category: 'Whole Spices',
    description:
      'Whole coriander seeds suited for home-ground spices and masalas, pickles, tempering, and slow-cooked gravies.',
    images: [],
    packSizes: ['250g', '500g', '1kg', '5kg Bulk'],
    ingredients: ['100% Whole Coriander Seeds'],
    uses: ['Home-ground spices & masalas', 'Pickles & tempering', 'Slow-cooked gravies'],
    storage: 'Store in an airtight container or sealed pouch in a cool, dry place.',
    featured: false,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getProductCategories(items: Product[] = PRODUCTS): string[] {
  const seen = new Set<string>();
  const categories: string[] = [];

  for (const item of items) {
    const trimmed = item.category.trim();
    if (trimmed && !seen.has(trimmed)) {
      seen.add(trimmed);
      categories.push(trimmed);
    }
  }

  return categories;
}

export function getRelatedProducts(currentSlug: string, limit = 3): Product[] {
  return PRODUCTS.filter((product) => product.slug !== currentSlug).slice(0, limit);
}

export function buildProductWhatsAppMessage(productName: string): string {
  return `Hello JP Masala, I want to enquire about ${productName}.`;
}
