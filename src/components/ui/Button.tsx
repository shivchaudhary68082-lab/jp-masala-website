import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

export type ButtonVariant = 'primary' | 'gold' | 'outline' | 'outlineLight' | 'whatsapp';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-red text-brand-cream border border-brand-red hover:bg-brand-red-hover hover:border-brand-red-hover focus-visible:outline-brand-red',
  gold:
    'bg-brand-gold text-brand-dark border border-brand-gold hover:bg-brand-gold-hover hover:border-brand-gold-hover focus-visible:outline-brand-gold',
  outline:
    'bg-transparent text-brand-dark border border-brand-dark/70 hover:bg-brand-dark hover:text-brand-cream focus-visible:outline-brand-dark',
  outlineLight:
    'bg-transparent text-brand-cream border border-brand-cream/70 hover:bg-brand-cream hover:text-brand-dark focus-visible:outline-brand-gold',
  whatsapp:
    'bg-brand-green text-brand-cream border border-brand-green hover:bg-brand-green-hover hover:border-brand-green-hover focus-visible:outline-brand-gold',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] md:min-h-[38px] px-4 py-2 text-sm',
  md: 'min-h-[46px] px-6 py-2.5 text-sm sm:text-base',
  lg: 'min-h-[52px] px-8 py-3.5 text-base',
};

function getButtonClasses(
  variant: ButtonVariant,
  size: ButtonSize,
  fullWidth: boolean,
  className?: string
): string {
  return [
    'inline-flex items-center justify-center gap-2 rounded-md font-sans font-semibold leading-none tracking-[0.01em] whitespace-nowrap shrink-0 cursor-pointer select-none',
    'transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.98]',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth ? 'w-full' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');
}

export type ButtonAsButtonProps = ButtonStyleProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonStyleProps> & {
    to?: undefined;
    href?: undefined;
  };

export type ButtonAsLinkProps = ButtonStyleProps &
  Omit<LinkProps, keyof ButtonStyleProps> & {
    to: LinkProps['to'];
    href?: undefined;
  };

export type ButtonAsAnchorProps = ButtonStyleProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonStyleProps> & {
    href: string;
    to?: undefined;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps | ButtonAsAnchorProps;

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', fullWidth = false, className, children } = props;
  const classes = getButtonClasses(variant, size, fullWidth, className);

  if ('to' in props && props.to !== undefined) {
    const {
      variant: _variant,
      size: _size,
      fullWidth: _fullWidth,
      className: _className,
      children: _children,
      ...linkRest
    } = props;
    return (
      <Link className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const {
      variant: _variant,
      size: _size,
      fullWidth: _fullWidth,
      className: _className,
      children: _children,
      ...anchorRest
    } = props;
    return (
      <a className={classes} {...anchorRest}>
        {children}
      </a>
    );
  }

  const {
    variant: _variant,
    size: _size,
    fullWidth: _fullWidth,
    className: _className,
    children: _children,
    type = 'button',
    ...buttonRest
  } = props;

  return (
    <button type={type} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
