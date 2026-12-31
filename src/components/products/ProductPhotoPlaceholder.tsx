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
        'relative flex w-full flex-col items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#2d1c15] via-brand-dark to-[#190f0b] text-center text-brand-cream select-none',
        size === 'detail' ? 'aspect-[4/3] p-6 sm:p-8' : 'aspect-[4/3] p-5',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-lg border border-brand-gold/30"
      />
      <div className="relative z-10 flex max-w-xs flex-col items-center">
        <p className="font-sans text-[11px] font-semibold tracking-[0.08em] text-brand-gold uppercase">
          {SITE_INFO.brandName}
        </p>
        <p className="mt-2 font-serif text-lg sm:text-xl font-semibold leading-snug text-brand-cream text-balance">
          {productName}
        </p>
        <p className="mt-2 font-sans text-xs text-brand-cream-muted">
          {slotLabel || 'Fresh Weekly Batch · Pure Spices'}
        </p>
      </div>
    </div>
  );
}
