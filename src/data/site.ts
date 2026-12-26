export interface RouteDefinition {
  path: string;
  label: string;
  testPath: string;
  description: string;
  showInHeader?: boolean;
  showInFooter?: boolean;
}

const DEFAULT_WHATSAPP_NUMBER = '919512973027';
const rawWhatsAppNumber = (import.meta.env.VITE_WHATSAPP_NUMBER ?? '').toString().trim();
const normalizedWhatsAppDigits = (rawWhatsAppNumber || DEFAULT_WHATSAPP_NUMBER).replace(/\D/g, '');

export const WHATSAPP_NUMBER = normalizedWhatsAppDigits;
export const DEFAULT_WHATSAPP_MESSAGE = 'Hello JP Masala, I want to know about your products.';

export function formatWhatsAppDisplay(digits: string): string {
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return digits ? `+${digits}` : '[PLACEHOLDER: WhatsApp number]';
}

export function buildWhatsAppEnquiryUrl(message: string): string | null {
  if (!WHATSAPP_NUMBER) {
    return null;
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const DIRECT_MILL_RATE_LABEL = 'Direct Mill Rate · Ask on WhatsApp';
export const DIRECT_MILL_RATE_NOTE =
  "Direct mill-fresh rates based on current Guntur & Unjha mandi prices — message on WhatsApp for today's retail & 5kg+ wholesale rate list.";

export const SITE_INFO = {
  brandName: 'JP Masala',
  categoryLabel: 'Pure Indian Spices',
  locationShort: 'Jalotra, Banaskantha, Gujarat',
  address:
    'Beside Sawan Hotel, Abu–Ambaji Highway (NH58), Jalotra, Vadgam, Banaskantha, Gujarat 385001',
  addressGujarati:
    'સાવન હોટેલની બાજુમાં, અબુ–અંબાજી હાઇવે (NH58), જલોતરા, વડગામ, બનાસકાંઠા, ગુજરાત 385001',
  whatsappNumber: formatWhatsAppDisplay(WHATSAPP_NUMBER),
  phoneNumber: formatWhatsAppDisplay(WHATSAPP_NUMBER),
  phoneHref: WHATSAPP_NUMBER ? `tel:+${WHATSAPP_NUMBER}` : null,
  email: 'jpmasalajalotra@gmail.com',
  emailHref: 'mailto:jpmasalajalotra@gmail.com',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=JP+Masala+Beside+Sawan+Hotel+NH58+Jalotra+Banaskantha+Gujarat+385001',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=JP+Masala,+Beside+Sawan+Hotel,+NH58,+Jalotra,+Vadgam,+Banaskantha,+Gujarat+385001&t=&z=15&ie=UTF8&iwloc=&output=embed',
  // Add FSSAI registration number here once received
  fssaiNumber: '',
  businessHours: 'Open Daily (Including Sundays) · 8:00 AM – 8:00 PM',
  foundingYear: 'November 2024',
} as const;

export const SITE_ROUTES: RouteDefinition[] = [
  {
    path: '/',
    label: 'Home',
    testPath: '/',
    description: 'JP Masala home page with responsive video hero and featured spices.',
    showInHeader: true,
    showInFooter: true,
  },
  {
    path: '/products',
    label: 'Products',
    testPath: '/products',
    description: 'Catalog of 9 pure Indian spices with dynamic category filters.',
    showInHeader: true,
    showInFooter: true,
  },
  {
    path: '/products/:slug',
    label: 'Product Detail',
    testPath: '/products/guntur-reshampatti-chilli-powder',
    description: 'Dynamic product detail page (renders 404 for unknown slugs).',
    showInHeader: false,
    showInFooter: false,
  },
  {
    path: '/our-story',
    label: 'Our Story',
    testPath: '/our-story',
    description: '3-act brand story starting November 2024 on NH58, Jalotra.',
    showInHeader: true,
    showInFooter: true,
  },
  {
    path: '/quality',
    label: 'Quality',
    testPath: '/quality',
    description: 'Real 5-step sourcing, drying, cleaning, weekly grinding, and packing process.',
    showInHeader: true,
    showInFooter: true,
  },
  {
    path: '/recipes',
    label: 'Recipes',
    testPath: '/recipes',
    description: 'Three authentic Gujarati recipes featuring JP Masala spices.',
    showInHeader: true,
    showInFooter: true,
  },
  {
    path: '/recipes/:slug',
    label: 'Recipe Detail',
    testPath: '/recipes/kadak-gujarati-masala-chai',
    description: 'Dynamic recipe detail page linking to matching JP Masala products.',
    showInHeader: false,
    showInFooter: false,
  },
  {
    path: '/wholesale',
    label: 'Wholesale',
    testPath: '/wholesale',
    description: 'Direct NH58 mill supply and WhatsApp bulk enquiry form.',
    showInHeader: true,
    showInFooter: true,
  },
  {
    path: '/contact',
    label: 'Contact',
    testPath: '/contact',
    description: 'Jalotra NH58 address, hours, contact form, and FAQ.',
    showInHeader: true,
    showInFooter: true,
  },
  {
    path: '/privacy',
    label: 'Privacy',
    testPath: '/privacy',
    description: 'Plain-English privacy policy with zero backend data storage.',
    showInHeader: false,
    showInFooter: true,
  },
  {
    path: '*',
    label: '404 Not Found',
    testPath: '/route-not-found-preview',
    description: 'Fallback error page with keyboard-accessible link back to Home.',
    showInHeader: false,
    showInFooter: false,
  },
];

export const HEADER_NAV_ROUTES = SITE_ROUTES.filter((route) => route.showInHeader);
export const FOOTER_NAV_ROUTES = SITE_ROUTES.filter((route) => route.showInFooter);
