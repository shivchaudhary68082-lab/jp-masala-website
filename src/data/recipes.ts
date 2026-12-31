import { SITE_CONFIG } from '../config/siteConfig';

export interface RecipeSpiceChip {
  label: string;
  productSlug?: string;
}

export interface Recipe {
  slug: string;
  title: string;
  subtitle: string;
  positioning: string;
  category: string;
  image: string;
  prepTime: string;
  cookTime: string;
  servings: string;
  difficulty: string;
  description: string;
  heroSpices: RecipeSpiceChip[];
  ingredients: string[];
  steps: string[];
  productSlugs: string[];
  whatsappComboLabel: string;
  tips: string;
}

export const SAMPLE_RECIPE_SLUG = 'kathiyawadi-sev-tameta-nu-shaak';

/**
 * 5 authentic Gujarati recipes prepared with real JP Masala Jalotra spices.
 * Every entry in `productSlugs` matches an exact `slug` in src/data/products.ts.
 */
export const RECIPES: Recipe[] = [
  {
    slug: 'kathiyawadi-sev-tameta-nu-shaak',
    title: 'Kathiyawadi Sev Tameta Nu Shaak',
    subtitle: 'Everyday tangy tomato sabzi finished with crisp sev and 100% natural spice colour.',
    positioning: 'Everyday family taste · 100% natural color',
    category: 'Everyday Meals',
    image: '/images/recipes/sev-tameta.jpg',
    prepTime: '10 mins',
    cookTime: '15 mins',
    servings: '4 servings',
    difficulty: 'Easy',
    description:
      'A beloved everyday Gujarati and Kathiyawadi family curry combining ripe tomatoes, sweet-tangy balance, and crisp besan sev—coloured naturally with Guntur Reshampatti Chilli Powder, JP Selam Haldar, and Fresh Dhana-Jeeru Powder.',
    heroSpices: [
      { label: 'Guntur Reshampatti Chilli Powder', productSlug: 'guntur-reshampatti-chilli-powder' },
      { label: 'Selam Turmeric Powder (Selam Haldar)', productSlug: 'pure-salem-turmeric-powder' },
      { label: 'Fresh Dhana-Jeeru', productSlug: 'fresh-dhana-jeeru-powder' },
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
    productSlugs: [
      'guntur-reshampatti-chilli-powder',
      'pure-salem-turmeric-powder',
      'fresh-dhana-jeeru-powder',
    ],
    whatsappComboLabel: 'Reshampatti Chilli + Selam Haldar + Fresh Dhana-Jeeru',
    tips: 'Add the crisp sev only right before serving so it softens lightly in the hot tomato gravy while keeping a pleasant bite.',
  },
  {
    slug: 'gujarati-shahi-undhiyu',
    title: 'Gujarati Shahi Undhiyu (Winter Special)',
    subtitle: 'Festive winter vegetable medley layered with Fresh Dhana-Jeeru and warm whole spices.',
    positioning: 'Winter special · Rich festive aroma',
    category: 'Winter Specials',
    image: '/images/recipes/undhiyu.jpg',
    prepTime: '25 mins',
    cookTime: '35 mins',
    servings: '6 servings',
    difficulty: 'Medium',
    description:
      'A classic Gujarati winter delicacy featuring tender surti papdi, baby brinjals, purple yam, sweet potato, and methi muthiyas—slow-cooked with aromatic Fresh Dhana-Jeeru Powder, Unjha Cumin (Jeeru), Whole Khada Masala, and JP Garam Masala.',
    heroSpices: [
      { label: 'Fresh Dhana-Jeeru Powder', productSlug: 'fresh-dhana-jeeru-powder' },
      { label: 'Unjha Cumin (Jeeru)', productSlug: 'akhu-jeeru-whole-cumin-seeds' },
      { label: 'Whole Khada Masala' },
      { label: 'JP Garam Masala', productSlug: 'special-garam-masala' },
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
    productSlugs: [
      'fresh-dhana-jeeru-powder',
      'akhu-jeeru-whole-cumin-seeds',
      'special-garam-masala',
    ],
    whatsappComboLabel: 'Fresh Dhana-Jeeru + Unjha Jeeru + Whole Khada Masala + JP Garam Masala',
    tips: 'Slow-cooking in layers with whole khada masala lets every winter vegetable soak up the sweet-savoury aroma evenly.',
  },
  {
    slug: 'nh58-dhaba-style-dal-tadka',
    title: 'NH58 Dhaba-Style Dal Tadka',
    subtitle: 'Smoky highway-style yellow dal crafted for home kitchens and 5kg+ hotel/dhaba supply.',
    positioning: 'Retail packs + 5kg+ hotel & dhaba bulk supply',
    category: 'Dhaba Specials',
    image: '/images/recipes/dal-tadka.jpg',
    prepTime: '10 mins',
    cookTime: '20 mins',
    servings: '4 servings',
    difficulty: 'Easy',
    description:
      'Rich, aromatic highway-style dal inspired by Banaskantha’s Palanpur–Ambaji NH58 dhabas—built on creamy toovar dal, JP Selam Haldar, Unjha Cumin (Jeeru), bold Guntur Teja Chilli Powder, and finishing JP Garam Masala. Available in retail packs and 5kg+ bulk supply for hotels and dhabas.',
    heroSpices: [
      { label: 'JP Garam Masala', productSlug: 'special-garam-masala' },
      { label: 'Teja Chilli Powder', productSlug: 'guntur-teja-spicy-chilli-powder' },
      { label: 'Unjha Cumin (Jeeru)', productSlug: 'akhu-jeeru-whole-cumin-seeds' },
      { label: 'Selam Turmeric Powder', productSlug: 'pure-salem-turmeric-powder' },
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
    productSlugs: [
      'special-garam-masala',
      'guntur-teja-spicy-chilli-powder',
      'akhu-jeeru-whole-cumin-seeds',
      'pure-salem-turmeric-powder',
    ],
    whatsappComboLabel: 'JP Garam Masala + Teja Chilli + Unjha Jeeru + Selam Haldar',
    tips: 'Hotels, dhabas, and caterers along NH58 can order these exact dal tadka spices in fresh weekly 5kg+ bulk packing on WhatsApp.',
  },
  {
    slug: 'rajwadi-kadak-masala-chai',
    title: 'Rajwadi Kadak Masala Chai',
    subtitle: 'Full-bodied Gujarati stovetop chai with weekly fresh-ground aroma in every cup.',
    positioning: 'Weekly fresh-ground aroma · Daily repeat freshness',
    category: 'Beverages',
    image: '/images/recipes/masala-chai.jpg',
    prepTime: '2 mins',
    cookTime: '8 mins',
    servings: '2 cups',
    difficulty: 'Easy',
    description:
      'A rich, slow-simmered Rajwadi-style kadak chai finished with JP Special Chai Masala—freshly ground every week so essential spice oils burst open with unmistakable warmth and daily repeat freshness.',
    heroSpices: [
      { label: 'JP Special Chai Masala', productSlug: 'tea-masala' },
    ],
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
    productSlugs: ['tea-masala'],
    whatsappComboLabel: 'JP Special Chai Masala',
    tips: 'Always add JP Special Chai Masala in the last 1–2 minutes of simmering—because our blend is ground fresh weekly, a tiny pinch delivers rich aroma.',
  },
  {
    slug: 'kathiyawadi-lasaniya-bateta-nu-shaak',
    title: 'Kathiyawadi Lasaniya Bateta Nu Shaak',
    subtitle: 'Bold garlic-potato curry with deep natural red colour and zero artificial dye.',
    positioning: 'Deep natural red color · Zero artificial dye',
    category: 'Main Course',
    image: '/images/recipes/lasaniya-bateta.jpg',
    prepTime: '10 mins',
    cookTime: '20 mins',
    servings: '4 servings',
    difficulty: 'Medium',
    description:
      'A classic Kathiyawadi favourite pairing tender baby potatoes with a fragrant garlic-chilli paste—blending Kashmiri Chilli Powder for deep natural red colour with Guntur Reshampatti Chilli Powder, JP Selam Haldar, and Fresh Dhana-Jeeru Powder, zero artificial dye.',
    heroSpices: [
      { label: 'Kashmiri Chilli Powder', productSlug: 'kashmiri-red-chilli-powder' },
      { label: 'Guntur Reshampatti Chilli Powder', productSlug: 'guntur-reshampatti-chilli-powder' },
      { label: 'Selam Turmeric Powder (Selam Haldar)', productSlug: 'pure-salem-turmeric-powder' },
      { label: 'Fresh Dhana-Jeeru', productSlug: 'fresh-dhana-jeeru-powder' },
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
    productSlugs: [
      'kashmiri-red-chilli-powder',
      'guntur-reshampatti-chilli-powder',
      'pure-salem-turmeric-powder',
      'fresh-dhana-jeeru-powder',
    ],
    whatsappComboLabel: 'Kashmiri Chilli + Reshampatti Chilli + Selam Haldar + Fresh Dhana-Jeeru',
    tips: 'Mixing Kashmiri and Reshampatti chilli powders with garlic and a splash of water before sautéing prevents scorching and unlocks deep natural red colour with zero artificial dye.',
  },
];

export function getRecipeBySlug(slug: string): Recipe | undefined {
  return RECIPES.find((recipe) => recipe.slug === slug);
}

export function getRecipeCategories(items: Recipe[] = RECIPES): string[] {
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

export function buildRecipeWhatsAppMessage(recipeTitle: string, comboLabel?: string): string {
  if (comboLabel) {
    return `Hi ${SITE_CONFIG.BRAND_NAME}, I want to order the spices for ${recipeTitle} (${comboLabel}).`;
  }
  return `Hi ${SITE_CONFIG.BRAND_NAME}, I want to order the spices for ${recipeTitle}.`;
}
