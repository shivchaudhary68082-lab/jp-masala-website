export interface PhotoPlaceholderProps {
  label: string;
  caption?: string;
  tone?: 'dark' | 'light';
  aspectClass?: string;
  className?: string;
}

/**
 * Consistent JP Masala Jalotra editorial photo placeholder frame.
 * Used across Brand Story, Quality Process, and Recipes until real photos are uploaded.
 */
export function PhotoPlaceholder({
  label,
  caption,
  tone = 'dark',
  aspectClass = 'aspect-[4/3]',
  className = '',
}: PhotoPlaceholderProps) {
  const isLight = tone === 'light';

  return (
    <div
      role="img"
      aria-label={caption ? `${caption} — ${label}` : label}
      className={[
        'relative flex w-full flex-col items-center justify-center overflow-hidden rounded-lg p-6 text-center select-none',
        aspectClass,
        isLight
          ? 'bg-brand-cream-soft text-brand-dark border border-brand-border'
          : 'bg-brand-dark text-brand-cream border border-brand-border-dark',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div
        aria-hidden="true"
        className={[
          'pointer-events-none absolute inset-3 rounded-md border',
          isLight ? 'border-brand-dark/15' : 'border-brand-gold/25',
        ].join(' ')}
      />
      <div className="relative z-10 max-w-xs space-y-2">
        {caption ? (
          <p
            className={[
              'font-serif text-lg sm:text-xl font-semibold leading-snug text-balance',
              isLight ? 'text-brand-dark' : 'text-brand-cream',
            ].join(' ')}
          >
            {caption}
          </p>
        ) : null}
        <p
          className={[
            'font-mono text-[11px] leading-relaxed',
            isLight ? 'text-brand-ink-muted' : 'text-brand-gold/90',
          ].join(' ')}
        >
          {label}
        </p>
      </div>
    </div>
  );
}
