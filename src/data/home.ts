import { QUALITY_STEPS, STORY_CHAPTERS } from './story';

export interface IngredientHighlight {
  id: string;
  index: string;
  title: string;
  spiceType: string;
  culinaryNote: string;
  to: string;
  accentClass: string;
}

/**
 * Factual culinary highlights for real spices sold by JP Masala Jalotra.
 * Strictly zero health claims, awards, or unverified sourcing dates.
 */
export const INGREDIENT_HIGHLIGHTS: IngredientHighlight[] = [
  {
    id: 'guntur-chillies',
    index: '01',
    title: 'Guntur Reshampatti & Teja Chillies',
    spiceType: 'Chilli Powders',
    culinaryNote:
      'Pure ground Guntur red chillies suited for everyday Gujarati shaak, dal tadka, Kathiyawadi gravies, pickles, and dry chutneys.',
    to: '/products/guntur-reshampatti-chilli-powder',
    accentClass: 'bg-brand-red',
  },
  {
    id: 'kashmiri-chillies',
    index: '02',
    title: 'Kashmiri Red Chillies',
    spiceType: 'Chilli Powders',
    culinaryNote:
      'Pure Kashmiri chilli powder prized in Indian kitchens for rich red colour in Punjabi gravies, tandoori marinades, and pav bhaji.',
    to: '/products/kashmiri-red-chilli-powder',
    accentClass: 'bg-brand-red/85',
  },
  {
    id: 'selam-turmeric',
    index: '03',
    title: 'JP Selam Haldar',
    spiceType: 'Ground Spices & Blends',
    culinaryNote:
      'Pure ground Selam turmeric powder (Selam Haldar) used daily across dal, shaak, khichdi, marinades, pickles, and warm turmeric milk.',
    to: '/products/pure-salem-turmeric-powder',
    accentClass: 'bg-brand-gold',
  },
  {
    id: 'whole-cumin-coriander',
    index: '04',
    title: 'Whole Cumin & Coriander',
    spiceType: 'Whole Spices',
    culinaryNote:
      'Whole akhu jeeru and akha dhana seeds for aromatic vaghar, jeera rice, pulao, chaas masala, and home-ground spice blends.',
    to: '/products/akhu-jeeru-whole-cumin-seeds',
    accentClass: 'bg-brand-green',
  },
];

export const HOME_STORY_ACTS = STORY_CHAPTERS.map((chapter) => ({
  numeral: chapter.numeral,
  title: chapter.title,
  subtitle: chapter.subtitle,
}));

export const HOME_QUALITY_STEPS = QUALITY_STEPS.map((step) => ({
  numeral: step.numeral,
  title: step.title,
  summary: step.summary,
}));
