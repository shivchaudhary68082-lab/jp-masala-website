import { useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { buildWhatsAppEnquiryUrl, DEFAULT_WHATSAPP_MESSAGE } from '../../data/site';
import { Button } from '../ui';
import desktopVideoSrc from '../../../hero-desktop.mp4.mp4';
import mobileVideoSrc from '../../../hero-mobile.mp4.mp4';

const DESKTOP_VIDEO_SRC = desktopVideoSrc;
const MOBILE_VIDEO_SRC = mobileVideoSrc;
const DESKTOP_POSTER_SRC = '/images/hero/poster.jpg';
const HERO_PACK_SCENE_SRC = '/images/hero/hero-pack-scene.jpg';
const HERO_PACK_ALT =
  'JP Masala Jalotra Salem Haldar pure turmeric powder zip-lock stand-up pouches on dark stone with whole Indian spices';

const PACK_REVEAL_TIME_SECONDS = 7;
const PACK_REVEAL_TAIL_SECONDS = 2;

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
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isDesktop, setIsDesktop] = useState<boolean>(getInitialIsDesktop);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(getInitialReducedMotion);
  const [videoFailed, setVideoFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const [packImageFailed, setPackImageFailed] = useState(false);
  const [showPack, setShowPack] = useState<boolean>(getInitialReducedMotion);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleDesktopChange = (event: MediaQueryListEvent) => {
      setIsDesktop(event.matches);
      setVideoFailed(false);
      setPosterFailed(false);
      if (!motionQuery.matches) {
        setShowPack(false);
      }
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
      if (event.matches) {
        setShowPack(true);
      }
    };

    desktopQuery.addEventListener('change', handleDesktopChange);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      desktopQuery.removeEventListener('change', handleDesktopChange);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  // Immediately reveal the pack if reduced motion is enabled or video cannot play
  useEffect(() => {
    if (prefersReducedMotion || videoFailed) {
      setShowPack(true);
    }
  }, [prefersReducedMotion, videoFailed]);

  // Attempt playback and reveal immediately if autoplay is blocked
  useEffect(() => {
    if (prefersReducedMotion || videoFailed) {
      return;
    }

    const video = videoRef.current;
    if (!video) {
      return;
    }

    let cancelled = false;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        if (!cancelled) {
          setVideoFailed(true);
          setShowPack(true);
        }
      });
    }

    return () => {
      cancelled = true;
    };
  }, [isDesktop, prefersReducedMotion, videoFailed]);

  const handleVideoTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || showPack) {
      return;
    }

    const reachedSevenSeconds = video.currentTime >= PACK_REVEAL_TIME_SECONDS;
    const nearVideoEnd =
      Number.isFinite(video.duration) &&
      video.duration > 0 &&
      video.duration - video.currentTime <= PACK_REVEAL_TAIL_SECONDS;

    if (reachedSevenSeconds || nearVideoEnd) {
      setShowPack(true);
    }
  };

  const handleVideoEnded = () => {
    setShowPack(true);
  };

  const handleVideoError = () => {
    setVideoFailed(true);
    setShowPack(true);
  };

  const activeVideoSrc = isDesktop ? DESKTOP_VIDEO_SRC : MOBILE_VIDEO_SRC;
  const activePosterSrc = isDesktop ? DESKTOP_POSTER_SRC : HERO_PACK_SCENE_SRC;
  const whatsappUrl = buildWhatsAppEnquiryUrl(DEFAULT_WHATSAPP_MESSAGE);
  const useStaticFallback = prefersReducedMotion || videoFailed;

  return (
    <section
      aria-label={`${SITE_CONFIG.BRAND_NAME} Hero`}
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#1B110D] text-[#F8F4EC]"
    >
      {/* Ambient warm dark-brown studio backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_68%_56%,rgba(197,155,95,0.12)_0%,rgba(82,33,38,0.16)_38%,rgba(27,17,13,1)_78%)]"
      />

      {/* Responsive Background Media Layer: video plays once and holds final frame */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {!useStaticFallback ? (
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
            onEnded={handleVideoEnded}
            onError={handleVideoError}
            className={[
              'h-full w-full object-cover',
              isDesktop ? 'object-center scale-[1.02]' : 'object-bottom',
            ].join(' ')}
          />
        ) : !posterFailed && isDesktop ? (
          <img
            key="hero-poster-desktop"
            src={DESKTOP_POSTER_SRC}
            alt=""
            decoding="async"
            fetchPriority="high"
            onError={() => setPosterFailed(true)}
            className="h-full w-full object-cover object-center opacity-75"
          />
        ) : null}
      </div>

      {/* Mobile Portrait (< 768px): cross-fade full 9:16 Salem Haldar dark-stone scene at reveal */}
      {!isDesktop && !packImageFailed ? (
        <div className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
          <img
            src={HERO_PACK_SCENE_SRC}
            alt={HERO_PACK_ALT}
            decoding="async"
            fetchPriority="high"
            onError={() => setPackImageFailed(true)}
            className={[
              'h-full w-full object-cover object-bottom will-change-[opacity,transform]',
              prefersReducedMotion
                ? 'opacity-100 scale-100'
                : 'transition-[opacity,transform] duration-1000 ease-out',
              showPack ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02]',
            ].join(' ')}
          />
        </div>
      ) : null}

      {/* Desktop backdrop dim when product scene reveals so the right-side showcase pops cleanly */}
      {isDesktop ? (
        <div
          aria-hidden="true"
          className={[
            'pointer-events-none absolute inset-0 z-[6] bg-[#1B110D]/45 will-change-[opacity]',
            prefersReducedMotion ? '' : 'transition-opacity duration-1000 ease-out',
            showPack ? 'opacity-100' : 'opacity-0',
          ].join(' ')}
        />
      ) : null}

      {/* Top (mobile) / Left (desktop) dark gradient scrim preserving crisp text & vivid pouches */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[44%] bg-gradient-to-b from-[#1B110D]/75 via-[#1B110D]/35 to-transparent md:inset-0 md:h-full md:bg-gradient-to-r md:from-[#1B110D]/75 md:via-[#1B110D]/35 md:to-transparent"
      />

      {/* Foreground Content: badge, headline, subtitle & CTAs visible immediately from second 0 */}
      <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pt-[74px] pb-6 sm:px-6 sm:pt-24 md:flex-row md:items-center md:justify-between md:gap-10 md:py-24 lg:gap-14 lg:px-8 lg:py-28">
        <div className="max-w-xl md:flex-1 lg:max-w-[34rem]">
          <p className="font-sans text-[12px] font-semibold tracking-[0.04em] text-[#C59B5F] sm:text-[13px]">
            {SITE_CONFIG.BRAND_NAME} · <span lang="gu">{SITE_CONFIG.BRAND_NAME_GU}</span>
          </p>
          <p className="mt-0.5 font-sans text-[11px] font-medium tracking-[0.03em] text-[#F8F4EC]/85 sm:mt-1 sm:text-xs">
            {SITE_CONFIG.CATEGORY_LABEL} · {SITE_CONFIG.LOCATION_SHORT}
          </p>

          <h1 className="mt-2 font-serif text-[1.85rem] leading-[1.06] font-bold tracking-[-0.02em] text-[#F8F4EC] text-balance sm:mt-3 sm:text-5xl lg:text-[3.85rem]">
            A Little Pinch. A Lot of Flavour.
          </h1>

          <p className="mt-2 max-w-[44ch] font-sans text-[0.8125rem] leading-[1.45] text-[#F8F4EC]/90 sm:mt-4 sm:text-base sm:leading-[1.6] lg:text-[1.0625rem]">
            Pure Indian spices prepared for retail kitchens and wholesale buyers on NH58 (Palanpur-Ambaji Highway), Jalotra.
          </p>

          <div className="mt-3.5 grid grid-cols-2 gap-2 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
            <Button
              to="/products"
              variant="gold"
              size="lg"
              className="w-full min-h-[42px] px-2.5 py-2 text-[12px] min-[390px]:px-3 min-[390px]:text-[13px] bg-[#C59B5F] border-[#C59B5F] text-[#1B110D] hover:bg-[#b58a4d] hover:border-[#b58a4d] sm:w-auto sm:min-h-[52px] sm:px-8 sm:py-3.5 sm:text-base"
            >
              Explore Products
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </Button>

            {whatsappUrl ? (
              <Button
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="lg"
                className="w-full min-h-[42px] px-2.5 py-2 text-[12px] min-[390px]:px-3 min-[390px]:text-[13px] bg-[#23402B] border-[#F8F4EC]/25 text-[#F8F4EC] hover:bg-[#1B3322] hover:border-[#F8F4EC]/35 sm:w-auto sm:min-h-[52px] sm:px-8 sm:py-3.5 sm:text-base"
              >
                <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                WhatsApp Us
              </Button>
            ) : (
              <Button
                to="/contact"
                variant="whatsapp"
                size="lg"
                className="w-full min-h-[42px] px-2.5 py-2 text-[12px] min-[390px]:px-3 min-[390px]:text-[13px] bg-[#23402B] border-[#F8F4EC]/25 text-[#F8F4EC] hover:bg-[#1B3322] hover:border-[#F8F4EC]/35 sm:w-auto sm:min-h-[52px] sm:px-8 sm:py-3.5 sm:text-base"
              >
                <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                WhatsApp Us
              </Button>
            )}
          </div>
        </div>

        {/* Desktop (>= 768px): crisp uncropped 9:16 right-side showcase reveal */}
        {isDesktop && !packImageFailed ? (
          <div className="pointer-events-none relative flex shrink-0 items-center justify-center md:w-[270px] lg:w-[325px] xl:w-[360px]">
            <div
              className={[
                'relative w-full will-change-[opacity,transform]',
                prefersReducedMotion
                  ? 'opacity-100 translate-y-0'
                  : 'transition-[opacity,transform] duration-1000 ease-out',
                showPack ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
              ].join(' ')}
            >
              {/* Soft ambient warm glow grounding the vertical studio scene */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-[radial-gradient(ellipse_at_50%_58%,rgba(197,155,95,0.22)_0%,rgba(27,17,13,0)_72%)] blur-2xl"
              />
              <img
                src={HERO_PACK_SCENE_SRC}
                alt={HERO_PACK_ALT}
                decoding="async"
                fetchPriority="high"
                onError={() => setPackImageFailed(true)}
                className="relative block h-auto max-h-[min(78svh,660px)] w-full rounded-2xl object-contain object-center drop-shadow-[0_24px_48px_rgba(0,0,0,0.7)] [mask-image:radial-gradient(ellipse_88%_92%_at_50%_52%,black_68%,transparent_100%)]"
              />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
