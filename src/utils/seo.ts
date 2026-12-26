import defaultOgPoster from '../../poster.jpg.jpg';
import type { Product } from '../data/products';
import type { Recipe } from '../data/recipes';
import { SITE_INFO } from '../data/site';

export interface PageSeoOptions {
  title: string;
  description: string;
  path?: string;
  type?: 'website' | 'article';
  image?: string;
}

const DEFAULT_SITE_URL = 'https://jpmasala.in';
const DEFAULT_DESCRIPTION =
  'Pure spices & masala shop in Jalotra, Palanpur (NH58). Freshly ground chillies, turmeric & blends. Open daily including Sundays, 8 AM – 8 PM.';

export function getSiteBaseUrl(): string {
  const envUrl = (import.meta.env.VITE_SITE_URL ?? '').toString().trim();
  if (envUrl) {
    return envUrl.replace(/\/+$/, '');
  }
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin.replace(/\/+$/, '');
  }
  return DEFAULT_SITE_URL;
}

export function buildCanonicalUrl(path?: string): string {
  const baseUrl = getSiteBaseUrl();
  const rawPath = path ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const normalizedPath = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  if (normalizedPath === '/') {
    return `${baseUrl}/`;
  }
  return `${baseUrl}${normalizedPath.replace(/\/+$/, '')}`;
}

export function resolveAbsoluteUrl(assetUrl: string): string {
  if (/^https?:\/\//i.test(assetUrl)) {
    return assetUrl;
  }
  const baseUrl = getSiteBaseUrl();
  const normalized = assetUrl.startsWith('/') ? assetUrl : `/${assetUrl}`;
  return `${baseUrl}${normalized}`;
}

function setMetaTag(
  selector: string,
  attributeName: 'name' | 'property',
  key: string,
  content: string
): void {
  let meta = document.head.querySelector<HTMLMetaElement>(selector);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attributeName, key);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

function setCanonicalLink(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/**
 * Updates document title, meta description, canonical URL, Open Graph, and Twitter Card tags.
 */
export function updatePageSeo({
  title,
  description,
  path,
  type = 'website',
  image,
}: PageSeoOptions): void {
  if (typeof document === 'undefined') {
    return;
  }

  const safeDescription = description.trim() || DEFAULT_DESCRIPTION;
  const canonicalUrl = buildCanonicalUrl(path);
  // Uses existing bundled hero poster as runtime fallback OG image; add /public/og-image.jpg for static crawlers if desired.
  const ogImageUrl = resolveAbsoluteUrl(image || defaultOgPoster);

  document.title = title;
  setCanonicalLink(canonicalUrl);

  setMetaTag('meta[name="description"]', 'name', 'description', safeDescription);

  setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_INFO.brandName);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', safeDescription);
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMetaTag('meta[property="og:type"]', 'property', 'og:type', type);
  setMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);

  setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', safeDescription);
  setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);
}

/**
 * Injects or replaces a keyed JSON-LD <script> block in <head>.
 * Returns a cleanup callback so route changes never leave duplicate schemas behind.
 */
export function setJsonLd(
  id: string,
  schema: Record<string, unknown> | Record<string, unknown>[]
): () => void {
  if (typeof document === 'undefined') {
    return () => {};
  }

  const selector = `script[type="application/ld+json"][data-seo-schema="${id}"]`;
  let script = document.head.querySelector<HTMLScriptElement>(selector);

  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo-schema', id);
    document.head.appendChild(script);
  }

  script.textContent = JSON.stringify(schema);

  return () => {
    const existing = document.head.querySelector<HTMLScriptElement>(selector);
    if (existing) {
      existing.remove();
    }
  };
}

export interface JsonLdEntry {
  id: string;
  schema: Record<string, unknown> | Record<string, unknown>[];
}

/**
 * Injects multiple keyed JSON-LD <script> blocks cleanly and removes all of them on unmount/route change.
 */
export function setJsonLdSchemas(entries: JsonLdEntry[]): () => void {
  const cleanups = entries.map((entry) => setJsonLd(entry.id, entry.schema));
  return () => {
    cleanups.forEach((cleanup) => cleanup());
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

/**
 * BreadcrumbList JSON-LD matching route hierarchy cleanly.
 */
export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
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

/**
 * FAQPage JSON-LD matching visible FAQ Q&A items exactly.
 */
export function buildFaqPageSchema(items: FaqSchemaItem[]): Record<string, unknown> {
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

function toIsoDuration(label: string): string | undefined {
  const minutesMatch = label.match(/(\d+)\s*(?:min|mins|minute|minutes)/i);
  if (minutesMatch) {
    return `PT${minutesMatch[1]}M`;
  }
  const hoursMatch = label.match(/(\d+)\s*(?:hr|hrs|hour|hours)/i);
  if (hoursMatch) {
    return `PT${hoursMatch[1]}H`;
  }
  return undefined;
}

/**
 * Organization & LocalBusiness JSON-LD using strictly verified JP Masala details.
 * Zero invented ratings or reviews.
 */
export function buildLocalBusinessSchema(): Record<string, unknown> {
  const baseUrl = getSiteBaseUrl();

  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    name: SITE_INFO.brandName,
    url: `${baseUrl}/`,
    image: resolveAbsoluteUrl(defaultOgPoster),
    description:
      'Pure Indian spices brand on NH58 (Palanpur–Ambaji Highway), Jalotra, Banaskantha, Gujarat. Hand-selected Grade-A whole spices ground fresh every week.',
    telephone: '+91-95129-73027',
    email: SITE_INFO.email,
    hasMap: SITE_INFO.googleMapsUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Beside Sawan Hotel, Abu–Ambaji Highway (NH58), Jalotra, Vadgam',
      addressLocality: 'Jalotra',
      addressRegion: 'Gujarat',
      postalCode: '385001',
      addressCountry: 'IN',
    },
    areaServed: [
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

/**
 * Product JSON-LD using real JP Masala catalog data.
 * Omits fake ratings, reviews, price, priceCurrency, and offers (rates follow current Guntur & Unjha mandi prices).
 */
export function buildProductSchema(product: Product): Record<string, unknown> {
  const canonicalUrl = buildCanonicalUrl(`/products/${product.slug}`);
  const primaryImage = product.images[0]?.src
    ? resolveAbsoluteUrl(product.images[0].src)
    : resolveAbsoluteUrl(defaultOgPoster);

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    category: product.category,
    brand: {
      '@type': 'Brand',
      name: SITE_INFO.brandName,
    },
    url: canonicalUrl,
    image: primaryImage,
  };
}

/**
 * Recipe JSON-LD using real Gujarati recipe instructions from JP Masala.
 */
export function buildRecipeSchema(recipe: Recipe): Record<string, unknown> {
  const canonicalUrl = buildCanonicalUrl(`/recipes/${recipe.slug}`);
  const prepTime = toIsoDuration(recipe.prepTime);
  const cookTime = toIsoDuration(recipe.cookTime);

  return {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: recipe.title,
    description: recipe.description,
    recipeCategory: recipe.category,
    recipeCuisine: 'Gujarati',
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
      name: SITE_INFO.brandName,
    },
    url: canonicalUrl,
    image: resolveAbsoluteUrl(defaultOgPoster),
  };
}
