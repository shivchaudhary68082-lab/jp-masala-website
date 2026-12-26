import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppEnquiryUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  SITE_INFO,
} from '../../data/site';
import { Button } from '../ui';
import desktopVideoSrc from '../../../hero-desktop.mp4.mp4';
import mobileVideoSrc from '../../../hero-mobile.mp4.mp4';
import desktopPosterSrc from '../../../poster.jpg.jpg';
import mobilePosterSrc from '../../../poster-mobile.jpg.jpg';

gsap.registerPlugin(useGSAP);

const DESKTOP_VIDEO_SRC = desktopVideoSrc;
const MOBILE_VIDEO_SRC = mobileVideoSrc;
const DESKTOP_POSTER_SRC = desktopPosterSrc;
const MOBILE_POSTER_SRC = mobilePosterSrc;
const PACK_IMAGE_SRC = '/images/hero/pack.png';

const PACK_REVEAL_TIME_SECONDS = 4.5;

function getInitialIsDesktop(): boolean {
  if (typeof window === 'undefined') {
    return true;
  }
  return window.matchMedia('(min-width: 768px)').matches;
}

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const packRef = useRef<HTMLDivElement>(null);

  const [isDesktop, setIsDesktop] = useState<boolean>(getInitialIsDesktop);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(getInitialReducedMotion);

  const [videoFailed, setVideoFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const [packFailed, setPackFailed] = useState(false);
  const [packRevealed, setPackRevealed] = useState<boolean>(getInitialReducedMotion);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleDesktopChange = (event: MediaQueryListEvent) => {
      setIsDesktop(event.matches);
      setVideoFailed(false);
      setPosterFailed(false);
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
      if (event.matches) {
        setPackRevealed(true);
      }
    };

    desktopQuery.addEventListener('change', handleDesktopChange);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      desktopQuery.removeEventListener('change', handleDesktopChange);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  // Ensure pack reveal triggers gracefully if video fails to load before 4.5s
  useEffect(() => {
    if (videoFailed || prefersReducedMotion) {
      setPackRevealed(true);
    }
  }, [videoFailed, prefersReducedMotion]);

  // Subtle mount fade-up on hero text block (independent of 4.5s pack reveal)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
        gsap.from('.hero-text-item', {
          y: 18,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      });

      mm.add('(prefers-reduced-motion: no-preference) and (max-width: 767px)', () => {
        gsap.from('.hero-text-item', {
          y: 10,
          opacity: 0,
          duration: 0.45,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  // Animate real pack reveal via GSAP when packRevealed flips true
  useGSAP(
    () => {
      if (!packRef.current || packFailed) {
        return;
      }

      if (prefersReducedMotion) {
        gsap.set(packRef.current, { opacity: 1, y: 0 });
        return;
      }

      if (packRevealed) {
        gsap.to(packRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
        });
      } else {
        gsap.set(packRef.current, { opacity: 0, y: 28 });
      }
    },
    { scope: heroRef, dependencies: [packRevealed, prefersReducedMotion, packFailed] }
  );

  const handleVideoTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || packRevealed) {
      return;
    }
    if (video.currentTime >= PACK_REVEAL_TIME_SECONDS) {
      setPackRevealed(true);
    }
  };

  const activeVideoSrc = isDesktop ? DESKTOP_VIDEO_SRC : MOBILE_VIDEO_SRC;
  const activePosterSrc = isDesktop ? DESKTOP_POSTER_SRC : MOBILE_POSTER_SRC;
  const whatsappUrl = buildWhatsAppEnquiryUrl(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <section
      ref={heroRef}
      aria-label="JP Masala Hero"
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-brand-dark text-brand-cream"
    >
      {/* Ambient Brand Dark layered fallback background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_74%,rgba(166,46,36,0.34)_0%,rgba(215,166,56,0.14)_34%,rgba(36,23,18,1)_72%)]"
      />

      {/* Subtle warm horizon shelf shading hinting at the stone platform zone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-black/45 via-brand-dark/20 to-transparent"
      />

      {/* Responsive Media Layer: Video (once, no loop) OR Poster (reduced motion / fallback) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {!prefersReducedMotion && !videoFailed ? (
          <video
            key={isDesktop ? 'hero-video-desktop' : 'hero-video-mobile'}
            ref={videoRef}
            src={activeVideoSrc}
            poster={!posterFailed ? activePosterSrc : undefined}
            muted
            autoPlay
            playsInline
            preload="auto"
            onTimeUpdate={handleVideoTimeUpdate}
            onEnded={() => setPackRevealed(true)}
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover scale-[1.04]"
          />
        ) : !posterFailed ? (
          <img
            key={isDesktop ? 'hero-poster-desktop' : 'hero-poster-mobile'}
            src={activePosterSrc}
            alt=""
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            onError={() => setPosterFailed(true)}
            className="h-full w-full object-cover scale-[1.04]"
          />
        ) : null}
      </div>

      {/* Measured contrast scrim keeping upper text crisp and lower-middle spices clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-dark/90 via-brand-dark/45 to-brand-dark/25 md:bg-[linear-gradient(115deg,rgba(36,23,18,0.88)_0%,rgba(36,23,18,0.58)_42%,rgba(36,23,18,0.18)_78%)]"
      />

      {/* Upper calm space text & CTAs — visible immediately on load */}
      <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pt-24 pb-44 sm:px-6 sm:pt-28 md:pt-32 md:pb-36 lg:px-8 lg:pt-36">
        <div className="max-w-xl lg:max-w-2xl">
          <p className="hero-text-item font-sans text-[13px] font-semibold tracking-[0.04em] text-brand-gold">
            {SITE_INFO.categoryLabel} · {SITE_INFO.locationShort}
          </p>

          <h1 className="hero-text-item mt-3 font-serif text-[2.35rem] leading-[1.08] font-bold tracking-[-0.02em] text-brand-cream sm:text-5xl lg:text-[4rem] text-balance">
            A Little Pinch. A Lot of Flavour.
          </h1>

          <p className="hero-text-item mt-4 max-w-[46ch] font-sans text-base leading-[1.6] text-brand-cream/90 sm:text-[1.0625rem]">
            Pure Indian spices prepared for retail kitchens and wholesale buyers on NH58 (Palanpur-Ambaji Highway), Jalotra.
          </p>

          <div className="hero-text-item mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button to="/products" variant="gold" size="lg" className="w-full sm:w-auto">
              Explore Products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            {whatsappUrl ? (
              <Button
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="lg"
                className="w-full sm:w-auto border border-brand-cream/25"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Us
              </Button>
            ) : (
              <Button
                to="/contact"
                variant="whatsapp"
                size="lg"
                className="w-full sm:w-auto border border-brand-cream/25"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Us
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Real Pack Reveal Slot (centre-lower stone platform, fades in at 4.5s) */}
      {!packFailed ? (
        <div
          ref={packRef}
          className={[
            'pointer-events-none absolute bottom-7 left-1/2 z-10 w-[180px] -translate-x-1/2 sm:bottom-9 sm:w-[220px] md:bottom-10 md:w-[240px] lg:bottom-12 lg:w-[260px]',
            prefersReducedMotion ? 'opacity-100' : 'opacity-0',
          ].join(' ')}
        >
          {/* Soft realistic ground shadow */}
          <div
            aria-hidden="true"
            className="absolute inset-x-5 -bottom-2 h-6 rounded-full bg-black/70 blur-xl"
          />
          <img
            src={PACK_IMAGE_SRC}
            alt="JP Masala spice pack"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setPackFailed(true)}
            className="relative mx-auto block h-auto w-full object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)]"
          />
        </div>
      ) : null}
    </section>
  );
}
