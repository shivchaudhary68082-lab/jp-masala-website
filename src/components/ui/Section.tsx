import type { HTMLAttributes, ReactNode } from 'react';

export type SectionSurface = 'cream' | 'soft' | 'dark' | 'green';
export type SectionSpacing = 'compact' | 'default' | 'spacious';

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  surface?: SectionSurface;
  spacing?: SectionSpacing;
  bordered?: boolean;
  containerClassName?: string;
  children: ReactNode;
}

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  cream: 'bg-brand-cream text-brand-dark',
  soft: 'bg-brand-cream-soft text-brand-dark',
  dark: 'bg-brand-dark text-brand-cream',
  green: 'bg-brand-green text-brand-cream',
};

const SPACING_CLASSES: Record<SectionSpacing, string> = {
  compact: 'py-8 sm:py-12',
  default: 'py-12 sm:py-16 lg:py-24',
  spacious: 'py-16 sm:py-20 lg:py-28',
};

const BORDER_CLASSES: Record<SectionSurface, string> = {
  cream: 'border-b border-brand-border',
  soft: 'border-b border-brand-border',
  dark: 'border-b border-brand-border-dark',
  green: 'border-b border-brand-cream/15',
};

export function Section({
  surface = 'cream',
  spacing = 'default',
  bordered = false,
  className = '',
  containerClassName = '',
  children,
  ...rest
}: SectionProps) {
  return (
    <section
      className={[
        SURFACE_CLASSES[surface],
        SPACING_CLASSES[spacing],
        bordered ? BORDER_CLASSES[surface] : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      <div className={['mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8', containerClassName].filter(Boolean).join(' ')}>
        {children}
      </div>
    </section>
  );
}
