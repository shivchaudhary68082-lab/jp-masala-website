import type { ReactNode } from 'react';

export type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4';
export type HeadingTone = 'dark' | 'light';

export interface HeadingProps {
  as?: HeadingLevel;
  size?: 'display' | 'h1' | 'h2' | 'h3' | 'h4';
  eyebrow?: string;
  subtitle?: ReactNode;
  tone?: HeadingTone;
  align?: 'left' | 'center';
  className?: string;
  children: ReactNode;
}

const SIZE_CLASSES: Record<NonNullable<HeadingProps['size']>, string> = {
  display: 'text-[2.15rem] leading-[1.12] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08] font-bold tracking-[-0.02em]',
  h1: 'text-[1.875rem] leading-[1.15] sm:text-4xl lg:text-5xl lg:leading-[1.1] font-bold tracking-[-0.015em]',
  h2: 'text-[1.5rem] leading-[1.2] sm:text-3xl lg:text-[2.25rem] lg:leading-[1.15] font-semibold tracking-[-0.01em]',
  h3: 'text-[1.25rem] leading-[1.25] sm:text-2xl font-semibold',
  h4: 'text-[1.125rem] leading-[1.3] sm:text-xl font-semibold',
};

export function Heading({
  as = 'h2',
  size,
  eyebrow,
  subtitle,
  tone = 'dark',
  align = 'left',
  className = '',
  children,
}: HeadingProps) {
  const Tag = as;
  const resolvedSize = size ?? (as === 'h1' ? 'h1' : as === 'h2' ? 'h2' : as === 'h3' ? 'h3' : 'h4');
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  const eyebrowClass = tone === 'light' ? 'text-brand-gold' : 'text-brand-red';
  const titleClass = tone === 'light' ? 'text-brand-cream' : 'text-brand-dark';
  const subtitleClass = tone === 'light' ? 'text-brand-cream-muted' : 'text-brand-ink-muted';

  return (
    <div className={['max-w-3xl', alignClass, className].filter(Boolean).join(' ')}>
      {eyebrow ? (
        <p className={['font-sans text-[13px] font-semibold tracking-[0.04em] mb-3', eyebrowClass].join(' ')}>
          {eyebrow}
        </p>
      ) : null}
      <Tag className={['font-serif text-balance', SIZE_CLASSES[resolvedSize], titleClass].join(' ')}>
        {children}
      </Tag>
      {subtitle ? (
        <p
          className={[
            'font-sans text-base sm:text-[1.0625rem] leading-[1.65] mt-4 max-w-[65ch]',
            align === 'center' ? 'mx-auto' : '',
            subtitleClass,
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
