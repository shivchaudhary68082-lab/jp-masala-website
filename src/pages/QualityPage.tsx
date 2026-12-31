import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight } from 'lucide-react';
import { Button, Section } from '../components/ui';
import { PurityLab } from '../components/quality/PurityLab';
import { SITE_INFO } from '../data/site';
import { QUALITY_INTRO, QUALITY_STEPS } from '../data/story';
import { buildBreadcrumbSchema, setJsonLd, updatePageSeo } from '../utils/seo';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function QualityPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    updatePageSeo({
      title: `Quality & Process — ${SITE_INFO.brandName} | Jalotra`,
      description:
        'See our 5-step process in Jalotra, Banaskantha: personal sourcing, sun-drying, cleaning, weekly cyclone grinding, and zip-lock or bulk packing.',
      path: '/quality',
    });

    return setJsonLd(
      'breadcrumb',
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Quality', path: '/quality' },
      ])
    );
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
        gsap.from('.quality-hero-item', {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });

        const steps = gsap.utils.toArray<HTMLElement>('.quality-step-row');
        steps.forEach((row) => {
          gsap.from(row, {
            y: 22,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: row,
              start: 'top 86%',
              once: true,
            },
          });
        });
      });

      mm.add('(prefers-reduced-motion: no-preference) and (max-width: 767px)', () => {
        gsap.from('.quality-hero-item', {
          y: 10,
          opacity: 0,
          duration: 0.4,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });

        const steps = gsap.utils.toArray<HTMLElement>('.quality-step-row');
        steps.forEach((row) => {
          gsap.from(row, {
            y: 12,
            opacity: 0,
            duration: 0.45,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: row,
              start: 'top 90%',
              once: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef}>
      {/* Editorial Intro */}
      <Section surface="dark" spacing="spacious" bordered>
        <div className="max-w-3xl">
          <p className="quality-hero-item font-sans text-[13px] font-semibold tracking-[0.04em] text-brand-gold">
            {QUALITY_INTRO.eyebrow}
          </p>
          <h1 className="quality-hero-item mt-4 font-serif text-[2.15rem] leading-[1.12] font-bold tracking-[-0.02em] text-brand-cream sm:text-5xl text-balance">
            {QUALITY_INTRO.headline}
          </h1>
          <p className="quality-hero-item mt-5 max-w-[62ch] font-sans text-base leading-[1.7] text-brand-cream-muted sm:text-[1.0625rem]">
            {QUALITY_INTRO.subheading}
          </p>
        </div>
      </Section>

      {/* AEO Direct Answer: Quick Purity Facts */}
      <Section surface="soft" spacing="compact" bordered aria-labelledby="quick-purity-facts-heading">
        <aside className="max-w-3xl rounded-xl border border-brand-border bg-brand-cream p-5 sm:p-7">
          <p className="font-sans text-xs font-semibold tracking-[0.04em] text-brand-red">
            Quick Purity Facts
          </p>
          <h2 id="quick-purity-facts-heading" className="mt-1.5 font-serif text-xl sm:text-2xl font-semibold text-brand-dark">
            How does {SITE_INFO.brandName} ensure spice purity and freshness?
          </h2>
          <p className="mt-3 font-sans text-sm sm:text-base leading-[1.7] text-brand-dark/90">
            At {SITE_INFO.brandName} on NH58 in Jalotra, Banaskantha, our founder personally hand-selects Grade-A whole spices, naturally sun-dries and cleans each variety separately, and grinds small batches every week in a blower-assisted cyclone mill. With zero artificial colours or fillers, spices are sealed in transparent-window zip-lock pouches to lock in aroma.
          </p>
        </aside>
      </Section>

      {/* 5-Step Process */}
      <Section surface="cream" spacing="default" bordered aria-labelledby="process-steps-heading">
        <div className="sr-only">
          <h2 id="process-steps-heading">Five Real {SITE_INFO.brandName} Process Steps</h2>
        </div>

        <ol className="divide-y divide-brand-border">
          {QUALITY_STEPS.map((step, index) => {
            const reverseDesktop = index % 2 === 1;

            return (
              <li
                key={step.numeral}
                className="quality-step-row grid grid-cols-1 gap-8 py-10 first:pt-2 last:pb-2 sm:py-14 lg:grid-cols-12 lg:items-center lg:gap-12"
              >
                <div
                  className={[
                    'lg:col-span-7',
                    reverseDesktop ? 'lg:order-2' : 'lg:order-1',
                  ].join(' ')}
                >
                  <p className="font-serif text-4xl sm:text-5xl font-bold leading-none text-brand-red tabular-nums">
                    {step.numeral}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold leading-tight text-brand-dark text-balance">
                    {step.title}
                  </h3>
                  <p className="mt-2 font-sans text-sm font-semibold text-brand-ink-muted">
                    {step.summary}
                  </p>
                  <p className="mt-4 max-w-[60ch] font-sans text-base leading-[1.7] text-brand-dark/90">
                    {step.detail}
                  </p>
                </div>

                <div
                  className={[
                    'lg:col-span-5',
                    reverseDesktop ? 'lg:order-1' : 'lg:order-2',
                  ].join(' ')}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#C59B5F]/55 bg-brand-dark shadow-sm">
                    <img
                      src={step.photoSrc}
                      alt={step.photoAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover rounded-xl"
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </Section>

      {/* Interactive Purity Lab — Water Test */}
      <Section surface="dark" spacing="default" bordered aria-label="Interactive Purity Lab">
        <PurityLab />
      </Section>

      {/* Honest Transparency Note */}
      <Section surface="soft" spacing="default" bordered aria-labelledby="transparency-heading">
        <div className="max-w-3xl rounded-lg border border-brand-border bg-brand-cream p-6 sm:p-8">
          <p className="font-sans text-xs font-semibold tracking-[0.04em] text-brand-red">
            Transparency note
          </p>
          <h2 id="transparency-heading" className="mt-2 font-serif text-2xl font-semibold text-brand-dark">
            Pure Spices Only — Honest Standards
          </h2>
          <p className="mt-3 font-sans text-base leading-relaxed text-brand-ink-muted">
            {SITE_INFO.brandName} sells pure Indian spices only (ground powders, blends, and whole seeds — never dry fruits). We publish no unverified lab certificates, awards, or medicinal claims.
          </p>
          <dl
            className={[
              'mt-6 grid grid-cols-1 gap-4 border-t border-brand-border pt-5 font-sans text-sm',
              SITE_INFO.fssaiNumber ? 'sm:grid-cols-2' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {SITE_INFO.fssaiNumber ? (
              <div>
                <dt className="font-semibold text-brand-dark">FSSAI Registration</dt>
                <dd className="mt-1 font-mono text-xs text-brand-ink-muted">{SITE_INFO.fssaiNumber}</dd>
              </div>
            ) : null}
            <div>
              <dt className="font-semibold text-brand-dark">Facility Location</dt>
              <dd className="mt-1 text-brand-ink-muted">{SITE_INFO.locationShort} (NH58)</dd>
            </div>
          </dl>
        </div>
      </Section>

      {/* Closing CTA */}
      <Section surface="green" spacing="default" aria-labelledby="quality-cta-heading">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-sans text-[13px] font-semibold tracking-[0.04em] text-brand-gold">
              Weekly Fresh Batches
            </p>
            <h2
              id="quality-cta-heading"
              className="mt-3 font-serif text-3xl sm:text-4xl font-bold leading-[1.14] text-brand-cream text-balance"
            >
              Ready to Explore Retail Packs or Bulk Supply?
            </h2>
            <p className="mt-4 max-w-[58ch] font-sans text-base leading-[1.65] text-brand-cream/85">
              Browse all 9 real {SITE_INFO.brandName} spices or message us for hotel, catering, and kirana wholesale packing.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:min-w-[220px] shrink-0">
            <Button to="/products" variant="gold" size="lg" fullWidth>
              Browse Products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="/wholesale" variant="outlineLight" size="lg" fullWidth>
              Wholesale Enquiry
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
