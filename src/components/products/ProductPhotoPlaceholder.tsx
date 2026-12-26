import { ImageOff } from 'lucide-react';
import { SITE_INFO } from '../../data/site';

export interface ProductPhotoPlaceholderProps {
  productName: string;
  size?: 'card' | 'detail';
  slotLabel?: string;
  className?: string;
}

export function ProductPhotoPlaceholder({
  productName,
  size = 'card',
  slotLabel,
  className = '',
}: ProductPhotoPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`${SITE_INFO.brandName} Pure ${productName}${slotLabel ? ` (${slotLabel})` : ''} — Jalotra, Palanpur`}
      className={[
        'relative flex w-full flex-col items-center justify-center overflow-hidden bg-brand-dark text-center text-brand-cream select-none',
        size === 'detail' ? 'aspect-[4/3] p-6 sm:p-8' : 'aspect-[4/3] p-6',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-md border border-brand-gold/30"
      />
      <div className="relative z-10 flex max-w-xs flex-col items-center">
        <ImageOff
          className={size === 'detail' ? 'h-7 w-7 text-brand-gold/80 mb-3' : 'h-5 w-5 text-brand-gold/80 mb-2.5'}
          aria-hidden="true"
        />
        <p className="font-serif text-lg sm:text-xl font-semibold leading-snug text-brand-cream text-balance">
          {productName}
        </p>
        <p className="mt-2 font-sans text-xs font-medium tracking-[0.04em] text-brand-gold">
          {SITE_INFO.brandName}
        </p>
        <p className="mt-3 font-mono text-[11px] leading-relaxed text-brand-cream-muted">
          {slotLabel ? `[REAL PHOTO: ${slotLabel}]` : '[REAL PACK PHOTO PLACEHOLDER]'}
        </p>
      </div>
    </div>
  );
}
