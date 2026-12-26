export interface ColorToken {
  name: string;
  token: string;
  hex: string;
  bgClass: string;
  textOnClass: string;
  role: string;
  contrastNote: string;
}

export const BRAND_COLOR_TOKENS: ColorToken[] = [
  {
    name: 'Brand Dark',
    token: '--color-brand-dark',
    hex: '#241712',
    bgClass: 'bg-brand-dark',
    textOnClass: 'text-brand-cream',
    role: 'Primary ink, deep editorial bands, footer canvas',
    contrastNote: 'Cream text on dark · High contrast',
  },
  {
    name: 'Brand Red',
    token: '--color-brand-red',
    hex: '#a62e24',
    bgClass: 'bg-brand-red',
    textOnClass: 'text-brand-cream',
    role: 'Primary call-to-action buttons, active focus accent',
    contrastNote: 'Cream text on red · Accessible AA',
  },
  {
    name: 'Brand Gold',
    token: '--color-brand-gold',
    hex: '#d7a638',
    bgClass: 'bg-brand-gold',
    textOnClass: 'text-brand-dark',
    role: 'Secondary CTA buttons, dark-band highlights',
    contrastNote: 'Dark text on gold · High contrast',
  },
  {
    name: 'Brand Cream',
    token: '--color-brand-cream',
    hex: '#f3ebdd',
    bgClass: 'bg-brand-cream',
    textOnClass: 'text-brand-dark',
    role: 'Dominant page canvas, text on dark surfaces',
    contrastNote: 'Dark ink on cream · High contrast',
  },
  {
    name: 'Brand Green',
    token: '--color-brand-green',
    hex: '#263d2c',
    bgClass: 'bg-brand-green',
    textOnClass: 'text-brand-cream',
    role: 'WhatsApp inquiry actions, botanical accents',
    contrastNote: 'Cream text on green · High contrast',
  },
];

export const TYPOGRAPHY_SPECIMENS = [
  {
    role: 'Display Serif',
    family: 'Playfair Display',
    weight: '700 Bold',
    usage: 'Hero statements and editorial page titles',
  },
  {
    role: 'Section Serif',
    family: 'Playfair Display',
    weight: '600 SemiBold',
    usage: 'Major section headings and card titles',
  },
  {
    role: 'Body Sans',
    family: 'Plus Jakarta Sans',
    weight: '400 Regular',
    usage: 'Readable descriptions, guides, and paragraphs',
  },
  {
    role: 'UI Sans',
    family: 'Plus Jakarta Sans',
    weight: '600 SemiBold',
    usage: 'Navigation, button labels, and form controls',
  },
] as const;
