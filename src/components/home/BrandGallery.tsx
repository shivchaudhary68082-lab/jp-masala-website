import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, ImageOff, X } from 'lucide-react';
import { BRAND_GALLERY_PHOTOS, type GalleryPhotoItem } from '../../data/gallery';
import { SITE_INFO } from '../../data/site';

export function BrandGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedIds, setFailedIds] = useState<Set<string>>(() => new Set());
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerIndexRef = useRef<number | null>(null);

  const activePhoto: GalleryPhotoItem | null =
    activeIndex !== null ? BRAND_GALLERY_PHOTOS[activeIndex] ?? null : null;

  const openLightbox = (index: number) => {
    lastTriggerIndexRef.current = index;
    setActiveIndex(index);
  };

  const closeLightbox = () => {
    const returnIndex = lastTriggerIndexRef.current;
    setActiveIndex(null);
    if (returnIndex !== null) {
      requestAnimationFrame(() => {
        triggerRefs.current[returnIndex]?.focus();
      });
    }
  };

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current - 1 + BRAND_GALLERY_PHOTOS.length) % BRAND_GALLERY_PHOTOS.length
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % BRAND_GALLERY_PHOTOS.length
    );
  };

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setActiveIndex((current) =>
          current === null
            ? null
            : (current - 1 + BRAND_GALLERY_PHOTOS.length) % BRAND_GALLERY_PHOTOS.length
        );
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setActiveIndex((current) =>
          current === null ? null : (current + 1) % BRAND_GALLERY_PHOTOS.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  const handleImageError = (id: string) => {
    setFailedIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  return (
    <div>
      <div className="scroll-heading max-w-3xl">
        <p className="font-sans text-[13px] font-semibold tracking-[0.04em] text-brand-gold">
          Visual Photo Gallery
        </p>
        <h2
          id="brand-gallery-heading"
          className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.12] tracking-[-0.015em] text-brand-cream text-balance"
        >
          Inside {SITE_INFO.brandName} • <span lang="gu">અમારી ગુણવત્તાની ઝલક</span>
        </h2>
        <p className="mt-4 max-w-[60ch] font-sans text-sm sm:text-base leading-[1.65] text-brand-cream-muted">
          Six real windows into our sourcing, natural sun-drying, weekly grinding, and packing in Jalotra. Click any slot to enlarge.
        </p>
      </div>

      {/* 6-Slot Responsive Grid: 2 columns on mobile, 3 on desktop */}
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {BRAND_GALLERY_PHOTOS.map((photo, index) => {
          const hasRealImage = Boolean(photo.src) && !failedIds.has(photo.id);

          return (
            <button
              key={photo.id}
              ref={(el) => {
                triggerRefs.current[index] = el;
              }}
              type="button"
              onClick={() => openLightbox(index)}
              aria-label={`Enlarge ${photo.title}`}
              className="group relative flex flex-col overflow-hidden rounded-lg border border-brand-border-dark bg-white/[0.03] text-left cursor-pointer transition-[border-color,transform] duration-200 hover:border-brand-gold/70 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#1a110d]">
                {hasRealImage && photo.src ? (
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    onError={() => handleImageError(photo.id)}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center p-3 sm:p-5 text-center select-none">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-2 sm:inset-3 rounded border border-brand-gold/25 transition-colors duration-200 group-hover:border-brand-gold/50"
                    />
                    <ImageOff
                      className="h-4 w-4 sm:h-5 sm:w-5 text-brand-gold/80 mb-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[10px] sm:text-[11px] leading-snug text-brand-cream/90 line-clamp-3">
                      {photo.placeholderLabel}
                    </span>
                  </div>
                )}

                <span
                  aria-hidden="true"
                  className="absolute top-2 right-2 inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-md bg-brand-dark/80 text-brand-gold border border-brand-cream/15 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-150"
                >
                  <Expand className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-0.5 border-t border-brand-border-dark px-3 py-2.5 sm:px-4 sm:py-3">
                <span className="font-serif text-sm sm:text-base font-semibold leading-snug text-brand-cream group-hover:text-brand-gold transition-colors duration-150">
                  {photo.title}
                </span>
                <span lang="gu" className="font-sans text-[11px] sm:text-xs text-brand-cream-muted">
                  {photo.titleGu}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Lightweight Accessible Lightbox Modal (Zero heavy libraries) */}
      {activePhoto && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-brand-border-dark bg-brand-dark text-brand-cream shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header bar */}
            <div className="flex items-start justify-between gap-4 border-b border-brand-border-dark px-4 py-3.5 sm:px-6">
              <div>
                <p className="font-sans text-xs font-semibold text-brand-gold tabular-nums">
                  {activeIndex + 1} / {BRAND_GALLERY_PHOTOS.length}
                </p>
                <h3
                  id="gallery-lightbox-title"
                  className="mt-0.5 font-serif text-lg sm:text-xl font-semibold text-brand-cream"
                >
                  {activePhoto.title} • <span lang="gu">{activePhoto.titleGu}</span>
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo preview"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-brand-border-dark text-brand-cream hover:border-brand-gold hover:text-brand-gold cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Main enlarged frame */}
            <div className="relative aspect-[4/3] w-full bg-[#1a110d]">
              {activePhoto.src && !failedIds.has(activePhoto.id) ? (
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  decoding="async"
                  onError={() => handleImageError(activePhoto.id)}
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center p-6 sm:p-10 text-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4 sm:inset-6 rounded-lg border border-brand-gold/30"
                  />
                  <ImageOff className="h-8 w-8 text-brand-gold/80 mb-3" aria-hidden="true" />
                  <p className="font-mono text-xs sm:text-sm leading-relaxed text-brand-cream max-w-md">
                    {activePhoto.placeholderLabel}
                  </p>
                  <p className="mt-3 font-sans text-xs text-brand-cream-muted">
                    {SITE_INFO.brandName} · {SITE_INFO.locationShort}
                  </p>
                </div>
              )}
            </div>

            {/* Prev / Next footer controls */}
            <div className="flex items-center justify-between gap-3 border-t border-brand-border-dark px-4 py-3 sm:px-6">
              <button
                type="button"
                onClick={showPrevious}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-brand-border-dark px-3.5 py-2 font-sans text-sm font-semibold text-brand-cream hover:border-brand-gold hover:text-brand-gold cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </button>

              <p className="hidden sm:block font-sans text-xs text-brand-cream-muted">
                Use arrow keys or Escape to close
              </p>

              <button
                type="button"
                onClick={showNext}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-brand-border-dark px-3.5 py-2 font-sans text-sm font-semibold text-brand-cream hover:border-brand-gold hover:text-brand-gold cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
