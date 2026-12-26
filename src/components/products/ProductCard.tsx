import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { buildProductWhatsAppMessage, type Product } from '../../data/products';
import {
  buildWhatsAppEnquiryUrl,
  DIRECT_MILL_RATE_LABEL,
  SITE_INFO,
} from '../../data/site';
import { ProductPhotoPlaceholder } from './ProductPhotoPlaceholder';

export interface ProductCardProps {
  product: Product;
  headingAs?: 'h2' | 'h3';
}

export function ProductCard({ product, headingAs = 'h2' }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);
  const primaryImage = product.images[0];
  const showPhoto = Boolean(primaryImage?.src) && !imageError;
  const HeadingTag = headingAs;
  const whatsappUrl = buildWhatsAppEnquiryUrl(buildProductWhatsAppMessage(product.name));

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-brand-border bg-brand-cream-soft transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-dark/40 hover:shadow-md">
      <Link
        to={`/products/${product.slug}`}
        className="flex flex-1 flex-col focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-[-2px]"
      >
        <div className="aspect-[4/3] w-full overflow-hidden border-b border-brand-border bg-brand-dark">
          {showPhoto && primaryImage ? (
            <img
              src={primaryImage.src}
              alt={primaryImage.alt || `${SITE_INFO.brandName} Pure ${product.name} — Jalotra, Palanpur`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <ProductPhotoPlaceholder productName={product.name} size="card" className="h-full" />
          )}
        </div>

        <div className="flex flex-1 flex-col p-5 pb-3">
          <p className="font-sans text-xs font-semibold tracking-[0.04em] text-brand-red">
            {product.category}
          </p>

          <HeadingTag className="mt-2 font-serif text-xl font-semibold leading-snug text-brand-dark group-hover:text-brand-red transition-colors duration-150">
            {product.name}
          </HeadingTag>

          <p className="mt-3 font-sans text-sm font-semibold text-brand-green">
            {DIRECT_MILL_RATE_LABEL}
          </p>

          <p className="mt-2.5 font-sans text-sm leading-relaxed text-brand-ink-muted line-clamp-3">
            {product.description}
          </p>

          {product.packSizes.length > 0 ? (
            <p className="mt-auto pt-4 border-t border-brand-border font-sans text-xs text-brand-ink-muted tabular-nums leading-relaxed">
              <span className="font-semibold text-brand-dark">Packs: </span>
              {product.packSizes.join(' · ')}
            </p>
          ) : null}
        </div>
      </Link>

      <div className="mt-auto flex items-center justify-between gap-2 px-5 pb-5 pt-2">
        <Link
          to={`/products/${product.slug}`}
          className="inline-flex min-h-[40px] items-center gap-1.5 font-sans text-sm font-semibold text-brand-dark hover:text-brand-red transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2 rounded"
        >
          Explore<span className="sr-only"> {product.name}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>

        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ask today's price for ${product.name} on WhatsApp`}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-brand-green px-3 py-1.5 font-sans text-xs font-semibold text-brand-cream transition-colors duration-150 hover:bg-brand-green-hover focus-visible:outline-2 focus-visible:outline-brand-gold focus-visible:outline-offset-2"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Ask Rate</span>
          </a>
        ) : null}
      </div>
    </article>
  );
}
