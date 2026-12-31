import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { ProductCard } from '../components/products/ProductCard';
import { ProductPhotoPlaceholder } from '../components/products/ProductPhotoPlaceholder';
import { Button, Heading, Section } from '../components/ui';
import { getProductCategories, PRODUCTS } from '../data/products';
import { buildWhatsAppEnquiryUrl, SITE_INFO } from '../data/site';
import { buildBreadcrumbSchema, setJsonLd, updatePageSeo } from '../utils/seo';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ALL_CATEGORY = 'All';

export function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<string>(ALL_CATEGORY);
  const pageRef = useRef<HTMLDivElement>(null);

  const categories = useMemo(() => {
    return [ALL_CATEGORY, ...getProductCategories(PRODUCTS)];
  }, []);

  const filteredProducts = useMemo(() => {
    if (activeCategory === ALL_CATEGORY) {
      return PRODUCTS;
    }
    return PRODUCTS.filter((product) => product.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    updatePageSeo({
      title: `Pure Spices & Chilli Powder | ${SITE_INFO.brandName} Palanpur & Jalotra`,
      description:
        'Freshly ground chilli powder & pure spices in Palanpur & Jalotra: Guntur Reshampatti, Teja, Kashmiri, Selam turmeric (Selam Haldar), dhana-jeeru, cumin & blends.',
      path: '/products',
    });

    return setJsonLd(
      'breadcrumb',
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
      ])
    );
  }, []);

  // Page heading reveal (mount-safe, once)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
        gsap.from('.products-heading', {
          y: 18,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      });

      mm.add('(prefers-reduced-motion: no-preference) and (max-width: 767px)', () => {
        gsap.from('.products-heading', {
          y: 10,
          opacity: 0,
          duration: 0.4,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      });

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  // Filter-safe staggered product card entrance
  useGSAP(
    () => {
      if (filteredProducts.length === 0) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
        gsap.from('.product-grid-item', {
          y: 18,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          overwrite: 'auto',
        });
      });

      mm.add('(prefers-reduced-motion: no-preference) and (max-width: 767px)', () => {
        gsap.from('.product-grid-item', {
          y: 10,
          opacity: 0,
          duration: 0.35,
          stagger: 0.04,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          overwrite: 'auto',
        });
      });

      const rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      return () => {
        window.cancelAnimationFrame(rafId);
        mm.revert();
      };
    },
    { scope: pageRef, dependencies: [activeCategory, filteredProducts.length], revertOnUpdate: true }
  );

  const whatsappCatalogUrl = buildWhatsAppEnquiryUrl(
    `Hello ${SITE_INFO.brandName}, I want to enquire about your pure Indian spices.`
  );

  return (
    <div ref={pageRef}>
      <Section surface="dark" spacing="compact" bordered>
        <div className="products-heading max-w-3xl">
          <Heading
            as="h1"
            tone="light"
            eyebrow={SITE_INFO.categoryLabel}
            subtitle={`Freshly ground chilli powder manufacturer & pure spices in Palanpur & Jalotra (NH58) — Guntur Reshampatti, Teja, Kashmiri, Selam turmeric (Selam Haldar), dhana-jeeru, Unjha-region whole cumin, Garam Masala, and Tea Masala.`}
          >
            Our Spices
          </Heading>
        </div>
      </Section>

      <Section surface="cream" spacing="default">
        {/* Category filter bar */}
        <div className="flex flex-col gap-4 border-b border-brand-border pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter products by category"
            className="flex flex-wrap items-center gap-2.5"
          >
            {categories.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={[
                    'inline-flex min-h-[44px] md:min-h-[40px] items-center justify-center rounded-md border px-4 py-2 font-sans text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150',
                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold',
                    isActive
                      ? 'bg-brand-red text-brand-cream border-brand-red ring-1 ring-inset ring-brand-gold/60'
                      : 'bg-brand-cream-soft text-brand-dark border-brand-border hover:border-brand-red hover:text-brand-red',
                  ].join(' ')}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="font-sans text-sm text-brand-ink-muted tabular-nums whitespace-nowrap shrink-0">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </p>
        </div>

        {/* Catalog grid or honest empty placeholder */}
        <div className="mt-8 sm:mt-10">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {filteredProducts.map((product) => (
                <div key={product.slug} className="product-grid-item h-full">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-8">
              <div className="rounded-lg border border-brand-border bg-brand-cream-soft p-6 sm:p-8">
                <p className="font-sans text-xs font-semibold tracking-[0.04em] text-brand-red">
                  Catalog awaiting verified products
                </p>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-brand-dark">
                  [PLACEHOLDER: Real {SITE_INFO.brandName} Product List]
                </h2>
                <p className="mt-3 max-w-[65ch] font-sans text-base leading-relaxed text-brand-ink-muted">
                  No invented spices, prices, pack sizes, or dry fruits are shown here. Paste your verified {SITE_INFO.brandName} products inside{' '}
                  <span className="font-mono text-sm text-brand-dark">src/data/products.ts</span> and they will appear automatically in this responsive grid with dynamic category filters and detail pages.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  {whatsappCatalogUrl ? (
                    <Button
                      href={whatsappCatalogUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="whatsapp"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Enquire on WhatsApp
                    </Button>
                  ) : (
                    <Button to="/contact" variant="whatsapp">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Contact {SITE_INFO.brandName}
                    </Button>
                  )}

                  <Button to="/" variant="outline">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Back to Home
                  </Button>
                </div>
              </div>

              <div>
                <p className="font-sans text-xs font-semibold tracking-[0.04em] text-brand-ink-muted mb-4">
                  Card layout preview (not a real product)
                </p>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                  <div className="flex flex-col overflow-hidden rounded-lg border border-dashed border-brand-border bg-brand-cream-soft">
                    <ProductPhotoPlaceholder productName="[PLACEHOLDER: Product Name]" size="card" />
                    <div className="p-5">
                      <p className="font-sans text-xs font-semibold text-brand-red">
                        [PLACEHOLDER: Category]
                      </p>
                      <h3 className="mt-2 font-serif text-xl font-semibold text-brand-dark">
                        [PLACEHOLDER: Product Name]
                      </h3>
                      <p className="mt-2 font-sans text-sm leading-relaxed text-brand-ink-muted">
                        [PLACEHOLDER: Short verified product description]
                      </p>
                      <p className="mt-4 border-t border-brand-border pt-3 font-sans text-xs text-brand-ink-muted">
                        [PLACEHOLDER: Available pack sizes]
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </Section>
    </div>
  );
}
