export interface Recipe {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  prepTime: string;
  cookTime: string;
  servings: string;
  difficulty: string;
  description: string;
  ingredients: string[];
  steps: string[];
  productSlugs: string[];
  tips: string;
}

export const SAMPLE_RECIPE_SLUG = 'kadak-gujarati-masala-chai';

/**
 * Authentic Gujarati recipes prepared with real JP Masala spices.
 * Every entry in `productSlugs` must match an exact `slug` in src/data/products.ts.
 */
export const RECIPES: Recipe[] = [
  {
    slug: 'kadak-gujarati-masala-chai',
    title: 'Kadak Gujarati Masala Chai',
    subtitle: 'Strong, warming daily chai finished with aromatic Tea Masala.',
    category: 'Beverages',
    prepTime: '2 mins',
    cookTime: '8 mins',
    servings: '2 cups',
    difficulty: 'Easy',
    description:
      'A classic Gujarati stovetop chai simmered with milk and tea leaves, finished with JP Masala Tea Masala in the final 1–2 minutes so the spice aroma stays bright in the cup.',
    ingredients: [
      '1 cup water',
      '1 cup full-cream milk',
      '2 tsp loose Assam black tea leaves',
      '2 to 3 tsp sugar (adjust to taste)',
      '1/2 inch fresh ginger, lightly crushed (optional)',
      '1/4 to 1/2 tsp JP Masala Tea Masala',
    ],
    steps: [
      'Add water to a small saucepan and bring it to a brisk boil over medium-high heat. Add crushed ginger if using.',
      'Stir in the black tea leaves and sugar, then let the tea boil for 2 minutes until it turns deep amber.',
      'Pour in the milk and lower the flame slightly once it rises. Simmer gently for 3 to 4 minutes for a rich, kadak body.',
      'Add JP Masala Tea Masala in the final 1 to 2 minutes of simmering so the fresh spice aroma stays lively rather than boiling away.',
      'Turn off the heat, cover briefly for 30 seconds, strain into warm cups, and serve right away.',
    ],
    productSlugs: ['tea-masala'],
    tips: 'Always add Tea Masala during the last 1–2 minutes of simmering so its aroma opens cleanly without turning bitter.',
  },
  {
    slug: 'everyday-gujarati-dal-tadka',
    title: 'Everyday Gujarati Dal Tadka',
    subtitle: 'Comforting toovar dal finished with fragrant cumin and chilli vaghar.',
    category: 'Everyday Meals',
    prepTime: '10 mins',
    cookTime: '20 mins',
    servings: '4 servings',
    difficulty: 'Easy',
    description:
      'A simple, balanced Gujarati weekday dal made with soft-cooked toovar dal, Pure Salem Turmeric, Fresh Dhana-Jeeru Powder, and a hot tadka of Akhu Jeeru and Guntur Reshampatti Chilli Powder.',
    ingredients: [
      '1 cup toovar dal (split pigeon peas), rinsed well',
      '3 cups water for pressure cooking (plus warm water to adjust consistency)',
      '1/2 tsp JP Masala Pure Salem Turmeric Powder (Haldi)',
      '1.5 tsp JP Masala Fresh Dhana-Jeeru Powder',
      '1 tsp JP Masala Guntur Reshampatti Chilli Powder',
      '1 tsp JP Masala Akhu Jeeru (Whole Cumin Seeds)',
      '1 medium tomato, finely chopped',
      '1 small piece jaggery or 1 tsp sugar (optional, Gujarati style)',
      '1 tbsp lemon juice',
      '2 tbsp ghee or cooking oil',
      '1/2 tsp mustard seeds, a pinch of hing (asafoetida), and 6–8 curry leaves',
      'Salt to taste and chopped fresh coriander for garnish',
    ],
    steps: [
      'Pressure cook rinsed toovar dal with water, half of the Pure Salem Turmeric Powder, and chopped tomato for 3 to 4 whistles until soft.',
      'Whisk or mash the cooked dal smooth, add warm water to reach your preferred pouring thickness, and place on low heat.',
      'Stir in salt, remaining turmeric, Fresh Dhana-Jeeru Powder, jaggery (if using), and simmer gently for 5 to 6 minutes.',
      'In a small tadka pan, heat ghee or oil. Add mustard seeds and let them crackle, followed by JP Masala Akhu Jeeru, hing, and curry leaves.',
      'Turn off the flame so the spices do not scorch, stir in Guntur Reshampatti Chilli Powder, and immediately pour the hot tadka over the simmering dal.',
      'Finish with lemon juice and chopped coriander leaves. Serve hot with steamed rice or phulka rotis.',
    ],
    productSlugs: [
      'pure-salem-turmeric-powder',
      'guntur-reshampatti-chilli-powder',
      'fresh-dhana-jeeru-powder',
      'akhu-jeeru-whole-cumin-seeds',
    ],
    tips: 'Always switch off the flame before stirring Guntur Reshampatti Chilli Powder into hot ghee so the colour stays bright red and fragrant.',
  },
  {
    slug: 'kathiyawadi-lasaniya-bateta-nu-shaak',
    title: 'Kathiyawadi Lasaniya Bateta Nu Shaak',
    subtitle: 'Bold garlic-chilli potato curry with rich red colour and warmth.',
    category: 'Main Course',
    prepTime: '10 mins',
    cookTime: '20 mins',
    servings: '4 servings',
    difficulty: 'Medium',
    description:
      'A classic Kathiyawadi side dish pairing tender boiled potatoes with a vibrant garlic paste combining Guntur Teja heat and Kashmiri Red Chilli colour, rounded out with Dhana-Jeeru and Special Garam Masala.',
    ingredients: [
      '500 g baby potatoes or cubed boiled potatoes',
      '12 to 15 garlic cloves, pounded into a coarse paste',
      '1 tsp JP Masala Guntur Teja Spicy Chilli Powder (adjust heat to taste)',
      '1.5 tsp JP Masala Kashmiri Red Chilli Powder (for rich red colour)',
      '1/2 tsp JP Masala Pure Salem Turmeric Powder (Haldi)',
      '2 tsp JP Masala Fresh Dhana-Jeeru Powder',
      '1/2 tsp JP Masala Special Garam Masala',
      '1 tsp JP Masala Akhu Jeeru (Whole Cumin Seeds)',
      '2 tbsp finely chopped fresh tomato (optional, for light gravy body)',
      '3 tbsp cooking oil',
      '1/4 tsp hing (asafoetida)',
      '1/2 cup warm water',
      'Salt to taste and fresh chopped coriander leaves',
    ],
    steps: [
      'In a small bowl, mix the pounded garlic cloves with Guntur Teja Spicy Chilli Powder, Kashmiri Red Chilli Powder, Fresh Dhana-Jeeru Powder, turmeric, and 2 tbsp water to form a bright red masala paste.',
      'Heat oil in a heavy kadai over medium heat. Add Akhu Jeeru and hing; let the cumin seeds turn aromatic and golden.',
      'Add the prepared garlic-chilli masala paste and cook on low-medium heat for 3 to 4 minutes, stirring continuously until the oil begins to separate along the edges.',
      'Mix in finely chopped tomato (if using) and cook for 2 minutes until softened.',
      'Fold in the boiled potatoes and salt, coating every piece evenly in the glossy masala. Pour in warm water, cover, and simmer for 5 to 6 minutes so the flavours absorb.',
      'Sprinkle JP Masala Special Garam Masala and fresh coriander leaves in the final minute, stir once, and serve hot with bajra rotla or bhakri.',
    ],
    productSlugs: [
      'guntur-teja-spicy-chilli-powder',
      'kashmiri-red-chilli-powder',
      'pure-salem-turmeric-powder',
      'fresh-dhana-jeeru-powder',
      'special-garam-masala',
      'akhu-jeeru-whole-cumin-seeds',
    ],
    tips: 'Mixing the chilli powders with garlic and a splash of water before frying keeps the garlic fragrant and brings out deep red colour from the Kashmiri chilli.',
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

export function buildRecipeWhatsAppMessage(recipeTitle: string): string {
  return `Hello JP Masala, I want to order the spices used in ${recipeTitle}.`;
}
