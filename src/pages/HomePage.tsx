import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import { BrandGallery } from '../components/home/BrandGallery';
import { CustomerReviews } from '../components/home/CustomerReviews';
import { HeroSection } from '../components/home/HeroSection';
import { ProductCard } from '../components/products/ProductCard';
import { RecipeCard } from '../components/recipes/RecipeCard';
import { Button, Heading, Section } from '../components/ui';
import {
  HOME_QUALITY_STEPS,
  HOME_STORY_ACTS,
  INGREDIENT_HIGHLIGHTS,
} from '../data/home';
import { PRODUCTS } from '../data/products';
import { RECIPES } from '../data/recipes';
import { buildWhatsAppEnquiryUrl, SITE_INFO } from '../data/site';
import { STORY_HERO } from '../data/story';
import { buildLocalBusinessSchema, setJsonLd, updatePageSeo } from '../utils/seo';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const featuredProducts = PRODUCTS.filter((product) => product.featured);
  const wholesaleWhatsAppUrl = buildWhatsAppEnquiryUrl(
    `Hello ${SITE_INFO.brandName}, I want to enquire about wholesale and bulk packing.`
  );

  useEffect(() => {
    updatePageSeo({
      title: `${SITE_INFO.brandName} | Pure Spices & Masala Shop, Jalotra Palanpur`,
      description:
        'Pure spices & masala shop in Jalotra, Palanpur (NH58). Freshly ground chillies, turmeric & blends. Open daily including Sundays, 8 AM – 8 PM.',
      path: '/',
    });

    return setJsonLd('local-business', buildLocalBusinessSchema());
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop (>= 768px): clean upward reveals + restrained vertical parallax on ingredient cards
      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
        const headings = gsap.utils.toArray<HTMLElement>('.scroll-heading');
        headings.forEach((heading) => {
          gsap.from(heading, {
            y: 20,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: heading,
              start: 'top 88%',
              once: true,
            },
          });
        });

        const featuredCards = gsap.utils.toArray<HTMLElement>('.featured-product-card');
        if (featuredCards.length > 0) {
          gsap.from(featuredCards, {
            y: 22,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.featured-products-grid',
              start: 'top 85%',
              once: true,
            },
          });
        }

        const ingredientCards = gsap.utils.toArray<HTMLElement>('.ingredient-parallax-card');
        ingredientCards.forEach((card, index) => {
          const offset = index % 2 === 0 ? -12 : 12;
          gsap.fromTo(
            card,
            { y: offset },
            {
              y: -offset,
              ease: 'none',
              scrollTrigger: {
                trigger: '.ingredients-grid',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        });
      });

      // Mobile (< 768px): lighter transitions and NO parallax for smooth 60fps Android scrolling
      mm.add('(prefers-reduced-motion: no-preference) and (max-width: 767px)', () => {
        const headings = gsap.utils.toArray<HTMLElement>('.scroll-heading');
        headings.forEach((heading) => {
          gsap.from(heading, {
            y: 10,
            opacity: 0,
            duration: 0.4,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: heading,
              start: 'top 92%',
              once: true,
            },
          });
        });

        const featuredCards = gsap.utils.toArray<HTMLElement>('.featured-product-card');
        if (featuredCards.length > 0) {
          gsap.from(featuredCards, {
            y: 12,
            opacity: 0,
            duration: 0.4,
            stagger: 0.05,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.featured-products-grid',
              start: 'top 90%',
              once: true,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef}>
      {/* 1. Full-Screen Responsive 7-Second Video Hero */}
      <HeroSection />

      {/* 2. Featured Products (Brand Cream) */}
      <Section surface="cream" spacing="default" bordered aria-labelledby="featured-products-heading">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="scroll-heading">
            <Heading
              as="h2"
              eyebrow="Pure Indian spices"
              subtitle="Explore our core range of chilli powders, turmeric, fresh dhana-jeeru, and spice blends."
            >
              <span id="featured-products-heading">Featured Spices</span>
            </Heading>
          </div>

          <Button to="/products" variant="outline" className="w-full sm:w-auto shrink-0">
            Explore All {PRODUCTS.length} Spices
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="featured-products-grid mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {featuredProducts.map((product) => (
            <div key={product.slug} className="featured-product-card h-full">
              <ProductCard product={product} headingAs="h3" />
            </div>
          ))}
        </div>

        <div className="mt-10 text-center sm:hidden">
          <Button to="/products" variant="primary" size="lg" fullWidth>
            Explore All {PRODUCTS.length} Spices
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Section>

      {/* 3. Brand Story Teaser (Brand Dark) */}
      <Section surface="dark" spacing="default" bordered aria-labelledby="brand-story-heading">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7">
            <div className="scroll-heading">
              <Heading
                as="h2"
                tone="light"
                eyebrow={STORY_HERO.eyebrow}
                subtitle="Started by our father in November 2024 on NH58 (Palanpur–Ambaji Highway), Jalotra, Gujarat—hand-selecting Grade-A whole spices and grinding them fresh every week."
              >
                <span id="brand-story-heading">{STORY_HERO.headline}</span>
              </Heading>
            </div>

            <div className="mt-8">
              <Button to="/our-story" variant="gold" size="lg" className="w-full sm:w-auto">
                Read Our Story
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ol className="divide-y divide-brand-border-dark border-y border-brand-border-dark">
              {HOME_STORY_ACTS.map((act) => (
                <li key={act.numeral} className="flex items-start gap-4 py-4">
                  <span className="font-serif text-xl font-bold leading-none text-brand-gold tabular-nums shrink-0 mt-0.5">
                    {act.numeral}
                  </span>
                  <div>
                    <p className="font-serif text-lg font-semibold leading-snug text-brand-cream">
                      {act.title}
                    </p>
                    <p className="mt-1 font-sans text-sm text-brand-cream-muted">
                      {act.subtitle}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 inline-flex items-center gap-1.5 font-sans text-xs text-brand-cream-muted">
              <MapPin className="h-3.5 w-3.5 text-brand-gold shrink-0" aria-hidden="true" />
              <span>NH58 (Palanpur–Ambaji Highway), {SITE_INFO.locationShort} · Since {SITE_INFO.foundingYear}</span>
            </p>
          </div>
        </div>
      </Section>

      {/* 4. Ingredient Highlights (Brand Cream) */}
      <Section surface="cream" spacing="default" bordered aria-labelledby="ingredients-heading">
        <div className="scroll-heading">
          <Heading
            as="h2"
            eyebrow="Core Spices"
            subtitle={`A closer look at the pure chillies, turmeric, and whole seeds inside the ${SITE_INFO.brandName} range.`}
          >
            <span id="ingredients-heading">Ingredient Highlights</span>
          </Heading>
        </div>

        <div className="ingredients-grid mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INGREDIENT_HIGHLIGHTS.map((item) => (
            <div key={item.id} className="ingredient-parallax-card h-full will-change-transform">
              <Link
                to={item.to}
                className="group flex h-full flex-col rounded-lg border border-brand-border bg-brand-cream-soft p-6 transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-dark/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-sans text-xs font-semibold text-brand-ink-muted tabular-nums">
                    {item.index}
                  </span>
                  <span className="font-sans text-xs font-medium text-brand-red">
                    {item.spiceType}
                  </span>
                </div>

                <div className={['mt-4 h-1 w-10 rounded-full', item.accentClass].join(' ')} aria-hidden="true" />

                <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-brand-dark group-hover:text-brand-red transition-colors duration-150">
                  {item.title}
                </h3>

                <p className="mt-3 font-sans text-sm leading-relaxed text-brand-ink-muted">
                  {item.culinaryNote}
                </p>

                <span className="mt-auto pt-5 inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-brand-dark group-hover:text-brand-red transition-colors duration-150">
                  Explore Pure {item.title}
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 shrink-0" aria-hidden="true" />
                </span>
              </Link>
            </div>
          ))}
        </div>
      </Section>

      {/* 5. Quality Teaser (Brand Dark) */}
      <Section surface="dark" spacing="default" bordered aria-labelledby="quality-heading">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-5">
            <div className="scroll-heading">
              <Heading
                as="h2"
                tone="light"
                eyebrow="5-Step Weekly-Fresh Process"
                subtitle="Hand-selected Grade-A spices, naturally sun-dried, thoroughly cleaned, ground weekly in our blower-assisted cyclone mill, and sealed fresh."
              >
                <span id="quality-heading">Pure Spices, Packed with Care</span>
              </Heading>
            </div>

            <div className="mt-8">
              <Button to="/quality" variant="outlineLight" size="lg" className="w-full sm:w-auto">
                See Our 5-Step Process
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="divide-y divide-brand-border-dark border-y border-brand-border-dark">
              {HOME_QUALITY_STEPS.map((step) => (
                <li key={step.numeral} className="flex items-start gap-4 py-4">
                  <span className="font-serif text-lg font-bold leading-none text-brand-gold tabular-nums shrink-0 mt-1">
                    {step.numeral}
                  </span>
                  <div>
                    <p className="font-serif text-lg font-semibold leading-snug text-brand-cream">
                      {step.title}
                    </p>
                    <p className="mt-1 font-sans text-sm text-brand-cream-muted">
                      {step.summary}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* 6. Recipes Teaser (Brand Cream) */}
      <Section surface="cream" spacing="default" bordered aria-labelledby="recipes-heading">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="scroll-heading">
            <Heading
              as="h2"
              eyebrow="Kitchen Journal"
              subtitle={`Cook authentic Gujarati favourites using pure ${SITE_INFO.brandName} spices—linked straight to the spices used in each dish.`}
            >
              <span id="recipes-heading">Gujarati Recipes</span>
            </Heading>
          </div>

          <Button to="/recipes" variant="outline" className="w-full sm:w-auto shrink-0">
            Explore All {RECIPES.length} Recipes
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {RECIPES.map((recipe) => (
            <RecipeCard key={recipe.slug} recipe={recipe} headingAs="h3" />
          ))}
        </div>
      </Section>

      {/* 7. Visual Brand & Product Photo Gallery (Brand Dark) */}
      <Section surface="dark" spacing="default" bordered aria-labelledby="brand-gallery-heading">
        <BrandGallery />
      </Section>

      {/* 8. 5-Review Customer Trust Section (Brand Cream) */}
      <Section surface="cream" spacing="default" bordered aria-labelledby="customer-reviews-heading">
        <CustomerReviews />
      </Section>

      {/* 9. Wholesale Call to Action (Brand Green) */}
      <Section surface="green" spacing="default" aria-labelledby="wholesale-heading">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="scroll-heading max-w-2xl">
            <p className="font-sans text-[13px] font-semibold tracking-[0.04em] text-brand-gold">
              Fresh Stock · Bulk Packing Available
            </p>
            <h2
              id="wholesale-heading"
              className="mt-3 font-serif text-3xl sm:text-4xl font-bold leading-[1.14] text-brand-cream text-balance"
            >
              Supplying Hotels, Caterers & Kirana Retailers
            </h2>
            <p className="mt-4 max-w-[58ch] font-sans text-base leading-[1.65] text-brand-cream/85">
              Reach out directly to {SITE_INFO.brandName} for bulk packs, current spice market rates, and recurring wholesale orders from Jalotra, Banaskantha.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:min-w-[240px] shrink-0">
            <Button to="/wholesale" variant="gold" size="lg" fullWidth>
              Wholesale Enquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            {wholesaleWhatsAppUrl ? (
              <Button
                href={wholesaleWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlineLight"
                size="lg"
                fullWidth
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Bulk WhatsApp Enquiry
              </Button>
            ) : (
              <Button to="/contact" variant="outlineLight" size="lg" fullWidth>
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Bulk WhatsApp Enquiry
              </Button>
            )}
          </div>
        </div>
      </Section>
    </div>
  );
}
