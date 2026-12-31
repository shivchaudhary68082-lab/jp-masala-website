import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';
import type { ProductImage } from '../../data/products';
import { SITE_INFO } from '../../data/site';
import { ProductPhotoPlaceholder } from './ProductPhotoPlaceholder';

export interface ProductImageGalleryProps {
  productName: string;
  images: ProductImage[];
}

const DEFAULT_GALLERY_SLOTS = [
  'Studio Pouch',
  'Ground Powder Close-Up',
  'Whole Raw Spice',
] as const;

interface NormalizedGallerySlot {
  id: string;
  label: string;
  src?: string;
  alt: string;
}

export function ProductImageGallery({ productName, images }: ProductImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [failedIndices, setFailedIndices] = useState<Set<number>>(() => new Set());

  useEffect(() => {
    setSelectedIndex(0);
    setFailedIndices(new Set());
  }, [productName, images]);

  // Always expose 3 consistent clickable gallery slots with fixed 4:3 dimensions for zero CLS
  const slotCount = Math.max(DEFAULT_GALLERY_SLOTS.length, images.length);
  const slots: NormalizedGallerySlot[] = Array.from({ length: slotCount }, (_, index) => {
    const image = images[index];
    const label = image?.label || DEFAULT_GALLERY_SLOTS[index] || `Photo ${index + 1}`;
    return {
      id: `${label}-${index}`,
      label,
      src: image?.src,
      alt: image?.alt || `${SITE_INFO.brandName} Pure ${productName} (${label}) — Jalotra, Palanpur`,
    };
  });

  const activeSlot = slots[selectedIndex] ?? slots[0];
  const hasActivePhoto = Boolean(activeSlot?.src) && !failedIndices.has(selectedIndex);

  const handleImageError = (index: number) => {
    setFailedIndices((prev) => {
      const next = new Set(prev);
      next.add(index);
      return next;
    });
  };

  return (
    <div className="space-y-4">
      {/* Main fixed-aspect photo stage (zero layout shift) */}
      <div className="relative overflow-hidden rounded-lg border border-brand-border bg-brand-dark aspect-[4/3]">
        {hasActivePhoto && activeSlot?.src ? (
          <img
            src={activeSlot.src}
            alt={activeSlot.alt}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => handleImageError(selectedIndex)}
            className="h-full w-full object-cover"
          />
        ) : (
          <ProductPhotoPlaceholder
            productName={productName}
            size="detail"
            slotLabel={activeSlot?.label}
            className="h-full w-full"
          />
        )}
      </div>

      {/* 3 Clickable Thumbnail Slots: Studio Pouch, Ground Powder Close-Up, Whole Raw Spice */}
      <div
        className="grid grid-cols-3 gap-2.5 sm:gap-3"
        role="group"
        aria-label={`${productName} photo gallery thumbnails`}
      >
        {slots.map((slot, index) => {
          const isSelected = index === selectedIndex;
          const hasThumbPhoto = Boolean(slot.src) && !failedIndices.has(index);

          return (
            <button
              key={slot.id}
              type="button"
              aria-pressed={isSelected}
              aria-label={`Show ${slot.label} for ${productName}`}
              onClick={() => setSelectedIndex(index)}
              className={[
                'group relative flex flex-col overflow-hidden rounded-md border-2 bg-brand-dark aspect-[4/3] cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2',
                isSelected
                  ? 'border-brand-red ring-1 ring-inset ring-brand-gold/40'
                  : 'border-brand-border hover:border-brand-dark/70',
              ].join(' ')}
            >
              {hasThumbPhoto && slot.src ? (
                <img
                  src={slot.src}
                  alt={slot.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => handleImageError(index)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="flex h-full w-full flex-col items-center justify-center gap-1 p-1.5 sm:p-2 text-center">
                  <ImageOff
                    className={[
                      'h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 transition-colors duration-150',
                      isSelected ? 'text-brand-gold' : 'text-brand-gold/65 group-hover:text-brand-gold',
                    ].join(' ')}
                    aria-hidden="true"
                  />
                  <span className="font-sans text-[10px] sm:text-[11px] font-semibold leading-tight text-brand-cream line-clamp-2">
                    {slot.label}
                  </span>
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
