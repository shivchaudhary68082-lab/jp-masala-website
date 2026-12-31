export interface StoryChapter {
  numeral: string;
  label: string;
  title: string;
  subtitle: string;
  body: string;
  highlights: string[];
  photoSrc: string;
  photoAlt: string;
  surface: 'dark' | 'cream';
}

export interface QualityStep {
  numeral: string;
  title: string;
  summary: string;
  detail: string;
  photoSrc: string;
  photoAlt: string;
}

export const STORY_HERO = {
  eyebrow: 'Our Story • JP Masala Jalotra',
  headline: 'From the Heart of India to the Heart of Every Kitchen.',
  subheading:
    "Rooted in a farming family's eye for raw crops, started by our father in November 2024 on NH58 (Palanpur–Ambaji Highway), Jalotra, Gujarat — hand-selecting Grade-A whole spices and grinding them fresh in small weekly batches.",
} as const;

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    numeral: '01',
    label: 'The Origin',
    title: 'The Origin',
    subtitle: "Hand-Selected Grade-A Crops & Farmer's Authority",
    body: 'Started by our father in November 2024 in Jalotra (NH58). Coming from a farming family, he personally travels to inspect and hand-select Grade-A raw whole spices—Guntur Reshampatti and Teja chillies, Kashmiri red chillies, Selam turmeric (Selam Haldar), and whole cumin and coriander seeds—never relying on blind middlemen.',
    highlights: [
      'Started in November 2024 on NH58, Jalotra, Gujarat',
      'Direct inspection by a farming-family eye',
      'Grade-A whole chillies, turmeric, cumin, and coriander',
    ],
    photoSrc: '/images/story/story-origin.jpg',
    photoAlt: '01 — The Origin: Hand-selected Grade-A whole spices sourced for JP Masala Jalotra in Jalotra, NH58',
    surface: 'cream',
  },
  {
    numeral: '02',
    label: 'The Essence',
    title: 'The Essence',
    subtitle: 'Natural Sun-Drying & Weekly Small-Batch Freshness',
    body: 'Unlike big commercial spice packets that sit in warehouses and supply chains for months, our spices are naturally sun-dried, thoroughly cleaned, and freshly ground every week in small, variety-wise batches with zero artificial dyes or fillers. Retail packs are sealed in airtight transparent-window zip-lock pouches so customers see the true colour before opening and lock in aroma until the last spoon.',
    highlights: [
      'Naturally sun-dried and thoroughly cleaned',
      'Freshly ground weekly in variety-wise batches',
      'Transparent-window airtight zip-lock retail pouches',
    ],
    photoSrc: '/images/story/story-essence.jpg',
    photoAlt: '02 — The Essence: Natural sun-drying and weekly small-batch freshness at JP Masala Jalotra',
    surface: 'dark',
  },
  {
    numeral: '03',
    label: 'The Experience',
    title: 'The Experience',
    subtitle: 'Built on Repeat Trust in Every Kitchen',
    body: 'From daily Gujarati dal-shaak and kadak masala chai to hotels and catering kitchens, most families and bulk buyers who try our weekly-fresh spices return batch after batch—because once you taste real colour and aroma, going back to shelf-old factory packets is hard. Direct from Jalotra with fresh mill rates, bulk packing, and WhatsApp ordering.',
    highlights: [
      'Daily Gujarati kitchens, hotels, and catering buyers',
      'Direct mill-fresh retail and wholesale rates on WhatsApp',
      'Direct ordering on WhatsApp from Jalotra, NH58',
    ],
    photoSrc: '/images/story/story-experience.jpg',
    photoAlt: '03 — The Experience: Fresh JP Masala Jalotra spices trusted by families, hotels, and caterers',
    surface: 'cream',
  },
];

export const QUALITY_INTRO = {
  eyebrow: 'How We Work • JP Masala Jalotra',
  headline: 'Hand-Selected Grade-A Spices. Sun-Dried Naturally. Ground Fresh Every Week.',
  subheading:
    'Five straightforward steps we actually follow in Jalotra, Banaskantha—from inspecting raw whole crops to sealing retail zip-lock pouches and bulk packs.',
} as const;

export const QUALITY_STEPS: QualityStep[] = [
  {
    numeral: '01',
    title: 'Personal Grade-A Sourcing',
    summary: 'Inspected by hand before it enters the mill.',
    detail:
      'Our father personally travels to inspect and hand-pick Grade-A raw whole spices—Guntur Reshampatti & Teja chillies, Kashmiri chillies, Selam turmeric (Selam Haldar), and clean whole cumin and coriander seeds.',
    photoSrc: '/images/process/step-01-sourcing.jpg',
    photoAlt:
      'Hand-selected glossy Grade-A whole red chillies inspected before milling at JP Masala Jalotra',
  },
  {
    numeral: '02',
    title: 'Natural Sun-Drying',
    summary: 'Dried naturally in open sunlight.',
    detail:
      'Selected raw spices are dried naturally in sunlight to remove excess moisture cleanly without harsh chemical treatments or artificial dryers.',
    photoSrc: '/images/gallery/sun-drying.jpg',
    photoAlt: 'Whole spices drying naturally in open sunlight without artificial dryers',
  },
  {
    numeral: '03',
    title: 'Thorough Cleaning & Sorting',
    summary: 'Dust, stalks, and impurities removed by hand and screening.',
    detail:
      'After sun-drying, whole spices are carefully cleaned and sorted to remove dust, stalks, and impurities so only clean raw material enters the mill.',
    photoSrc: '/images/process/step-03-cleaning.jpg',
    photoAlt: 'Hand-cleaned and dust-free whole coriander seeds sorted before grinding',
  },
  {
    numeral: '04',
    title: 'Weekly Small-Batch Grinding (Blower-Assisted Cyclone Mill)',
    summary: 'Fresh weekly batches kept strictly separate by variety.',
    detail:
      'Instead of storing old ground stock for months, we grind in small batches every week using a blower-assisted pulverizer with cyclone dust-free collection—minimising heat build-up, preserving natural oils and deep colour, and keeping Teja, Reshampatti, and Kashmiri batches strictly separate.',
    photoSrc: '/images/process/step-04-grinding.jpg',
    photoAlt: 'Freshly ground vibrant red chilli powder straight from the weekly small-batch mill',
  },
  {
    numeral: '05',
    title: 'Airtight Zip-Lock & Bulk Packing',
    summary: 'Sealed to show real colour and protect aroma.',
    detail:
      'Retail spices are sealed in airtight transparent-window zip-lock pouches to showcase true spice colour and protect aroma after opening; dedicated bulk packing is prepared for wholesale, hotel, and catering kitchens.',
    photoSrc: '/images/gallery/retail-pouches.jpg',
    photoAlt: 'Airtight transparent-window zip-lock spice pouches packed fresh at JP Masala Jalotra',
  },
];
