/**
 * Single source of truth for JP Masala Jalotra brand identity, contact details,
 * verified hosting URL, location metadata, and structured-data constants.
 *
 * Every component, WhatsApp link, SEO helper, and JSON-LD schema imports from here.
 */
export const SITE_CONFIG = {
  BRAND_NAME: 'JP Masala Jalotra',
  BRAND_NAME_GU: 'જે.પી. મસાલા જલોત્રા',
  SITE_URL: 'https://jp-masala.web.app',
  PHONE_DISPLAY: '+91 95129 73027',
  TELEPHONE_SCHEMA: '+91-95129-73027',
  WHATSAPP_NUMBER: '919512973027',
  EMAIL: 'jpmasalajalotra@gmail.com',
  ADDRESS:
    'Beside Sawan Hotel, Abu-Ambaji Highway (NH58), Jalotra, Vadgam, Banaskantha, Gujarat 385001',
  ADDRESS_GU:
    'સાવન હોટેલની બાજુમાં, અબુ–અંબાજી હાઇવે (NH58), જલોતરા, વડગામ, બનાસકાંઠા, ગુજરાત 385001',
  LOCATION_SHORT: 'Jalotra, Banaskantha, Gujarat',
  CATEGORY_LABEL: 'Pure Indian Spices',
  FOUNDED: 'November 2024',
  FOUNDING_DATE_ISO: '2024-11',
  HOURS: 'Daily 8:00 AM - 8:00 PM (Open Sunday)',
  MAPS_URL: 'https://maps.google.com/maps?cid=1319801615048783260',
  GOOGLE_MAPS_EMBED_URL:
    'https://maps.google.com/maps?q=JP+Masala+Jalotra,+Beside+Sawan+Hotel,+NH58,+Jalotra,+Vadgam,+Banaskantha,+Gujarat+385001&t=&z=15&ie=UTF8&iwloc=&output=embed',
  GEO: {
    latitude: 24.141467,
    longitude: 72.5812497,
  },
  ALTERNATE_NAMES: [
    'JP Masala (NH58 Jalotra, Palanpur)',
    'JP Masala Jalotra Banaskantha',
  ] as readonly string[],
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
  ] as readonly string[],
} as const;
