import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Button, Heading, Section } from '../components/ui';
import {
  buildWhatsAppEnquiryUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  SITE_INFO,
} from '../data/site';
import { STORY_CHAPTERS, STORY_HERO } from '../data/story';
import { buildBreadcrumbSchema, setJsonLd, updatePageSeo } from '../utils/seo';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function OurStoryPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const whatsappUrl = buildWhatsAppEnquiryUrl(DEFAULT_WHATSAPP_MESSAGE);

  useEffect(() => {
    updatePageSeo({
      title: `Our Story — ${SITE_INFO.brandName} | Jalotra, Gujarat`,
      description:
        'Started by our father in November 2024 on NH58, Jalotra, Banaskantha. Hand-selected Grade-A whole spices ground fresh every week.',
      path: '/our-story',
    });

    return setJsonLd(
      'breadcrumb',
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Our Story', path: '/our-story' },
      ])
    );
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
        gsap.from('.story-hero-item', {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });

        const chapters = gsap.utils.toArray<HTMLElement>('.story-chapter');
        chapters.forEach((chapter) => {
          const targets = chapter.querySelectorAll('.story-reveal');
          gsap.from(targets, {
            y: 22,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: chapter,
              start: 'top 84%',
              once: true,
            },
          });
        });
      });

      mm.add('(prefers-reduced-motion: no-preference) and (max-width: 767px)', () => {
        gsap.from('.story-hero-item', {
          y: 10,
          opacity: 0,
          duration: 0.4,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });

        const chapters = gsap.utils.toArray<HTMLElement>('.story-chapter');
        chapters.forEach((chapter) => {
          const targets = chapter.querySelectorAll('.story-reveal');
          gsap.from(targets, {
            y: 12,
            opacity: 0,
            duration: 0.45,
            stagger: 0.05,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: chapter,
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
      {/* Hero Band */}
      <Section surface="dark" spacing="spacious" bordered>
        <div className="max-w-3xl">
          <p className="story-hero-item font-sans text-[13px] font-semibold tracking-[0.04em] text-brand-gold">
            {STORY_HERO.eyebrow}
          </p>
          <h1 className="story-hero-item mt-4 font-serif text-[2.15rem] leading-[1.1] font-bold tracking-[-0.02em] text-brand-cream sm:text-5xl lg:text-[3.5rem] text-balance">
            {STORY_HERO.headline}
          </h1>
          <p className="story-hero-item mt-5 max-w-[62ch] font-sans text-base leading-[1.7] text-brand-cream-muted sm:text-[1.0625rem]">
            {STORY_HERO.subheading}
          </p>

          <p className="story-hero-item mt-8 font-sans text-xs font-medium tracking-[0.04em] text-brand-gold/90 tabular-nums">
            01 The Origin
            <span aria-hidden="true" className="mx-2 text-brand-cream-muted/60">·</span>
            02 The Essence
            <span aria-hidden="true" className="mx-2 text-brand-cream-muted/60">·</span>
            03 The Experience
          </p>
        </div>
      </Section>

      {/* 3-Act Alternating Cinematic Timeline */}
      {STORY_CHAPTERS.map((chapter, index) => {
        const isDark = chapter.surface === 'dark';
        const isReversed = index % 2 === 1;

        return (
          <Section
            key={chapter.numeral}
            surface={chapter.surface}
            spacing="spacious"
            bordered
            className="story-chapter"
            aria-labelledby={`story-chapter-${chapter.numeral}`}
          >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div
                className={[
                  'lg:col-span-7',
                  isReversed ? 'lg:order-2' : 'lg:order-1',
                ].join(' ')}
              >
                <p
                  className={[
                    'story-reveal font-serif text-5xl sm:text-6xl font-bold leading-none tabular-nums',
                    isDark ? 'text-brand-gold' : 'text-brand-red',
                  ].join(' ')}
                >
                  {chapter.numeral}
                </p>

                <h2
                  id={`story-chapter-${chapter.numeral}`}
                  className={[
                    'story-reveal mt-3 font-serif text-3xl sm:text-4xl font-bold leading-[1.14]',
                    isDark ? 'text-brand-cream' : 'text-brand-dark',
                  ].join(' ')}
                >
                  {chapter.numeral} — {chapter.title}
                </h2>

                <p
                  className={[
                    'story-reveal mt-2 font-serif text-lg sm:text-xl italic',
                    isDark ? 'text-brand-gold/90' : 'text-brand-ink-muted',
                  ].join(' ')}
                >
                  {chapter.subtitle}
                </p>

                <p
                  className={[
                    'story-reveal mt-5 max-w-[60ch] font-sans text-base leading-[1.7]',
                    isDark ? 'text-brand-cream-muted' : 'text-brand-dark/90',
                  ].join(' ')}
                >
                  {chapter.body}
                </p>

                <ul
                  className={[
                    'story-reveal mt-6 divide-y border-y font-sans text-sm',
                    isDark
                      ? 'divide-brand-border-dark border-brand-border-dark text-brand-cream'
                      : 'divide-brand-border border-brand-border text-brand-dark',
                  ].join(' ')}
                >
                  {chapter.highlights.map((point) => (
                    <li key={point} className="py-3 leading-relaxed">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={[
                  'story-reveal lg:col-span-5',
                  isReversed ? 'lg:order-1' : 'lg:order-2',
                ].join(' ')}
              >
                <div
                  className={[
                    'overflow-hidden rounded-xl border bg-brand-dark aspect-[4/3]',
                    isDark ? 'border-brand-gold/35' : 'border-brand-border',
                  ].join(' ')}
                >
                  <img
                    src={chapter.photoSrc}
                    alt={chapter.photoAlt}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
              </div>
            </div>
          </Section>
        );
      })}

      {/* Closing CTA */}
      <Section surface="dark" spacing="default" aria-labelledby="story-cta-heading">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <Heading
            as="h2"
            tone="light"
            eyebrow="Direct From Jalotra, NH58"
            subtitle={`Explore all 9 pure ${SITE_INFO.brandName} spices, see our 5-step weekly-fresh process, or enquire directly on WhatsApp.`}
          >
            <span id="story-cta-heading">Taste Weekly-Fresh Spices</span>
          </Heading>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col lg:min-w-[230px] shrink-0">
            <Button to="/products" variant="gold" size="lg" fullWidth>
              Explore Products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="/quality" variant="outlineLight" size="lg" fullWidth>
              Our 5-Step Process
            </Button>
            {whatsappUrl ? (
              <Button
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="lg"
                fullWidth
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp
              </Button>
            ) : (
              <Button to="/contact" variant="whatsapp" size="lg" fullWidth>
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Contact Us
              </Button>
            )}
          </div>
        </div>
      </Section>
    </div>
  );
}
