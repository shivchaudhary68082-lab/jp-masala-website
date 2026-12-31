import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  buildProductWhatsAppMessage,
  getDefaultPackSize,
  type Product,
} from '../../data/products';
import {
  buildWhatsAppEnquiryUrl,
  DIRECT_MILL_RATE_LABEL,
  SITE_CONFIG,
} from '../../data/site';
import { ProductPhotoPlaceholder } from './ProductPhotoPlaceholder';

export interface ProductCardProps {
  product: Product;
  headingAs?: 'h2' | 'h3';
}

export function ProductCard({ product, headingAs = 'h2' }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);
  const [selectedPack, setSelectedPack] = useState<string>(() => getDefaultPackSize(product));
  const primaryImage = product.images[0];
  const showPhoto = Boolean(primaryImage?.src) && !imageError;
  const HeadingTag = headingAs;
  const packGridColsClass =
    product.packSizes.length === 2
      ? 'grid-cols-2'
      : product.packSizes.length === 3
        ? 'grid-cols-3'
        : 'grid-cols-2 min-[430px]:grid-cols-4';

  const whatsappOrderUrl = buildWhatsAppEnquiryUrl(
    buildProductWhatsAppMessage(product.name, selectedPack, {
      isPreBook: product.isPreBook,
    })
  );

  const buttonText = product.isPreBook
    ? 'Pre-Book on WhatsApp'
    : `WhatsApp Order (${selectedPack})`;

  const buttonAriaLabel = product.isPreBook
    ? `Pre-book ${selectedPack} of ${product.name} on WhatsApp`
    : `Order ${selectedPack} of ${product.name} on WhatsApp`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#C59B5F]/45 bg-[#F8F4EC] shadow-xs transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-[#C59B5F] hover:shadow-md">
      <Link
        to={`/products/${product.slug}`}
        className="relative block p-3 pb-0 focus-visible:outline-2 focus-visible:outline-[#522126] focus-visible:outline-offset-[-2px]"
      >
        <div className="relative w-full overflow-hidden rounded-lg border border-[#C59B5F]/30 bg-[#F8F4EC] aspect-square">
          {showPhoto && primaryImage ? (
            <img
              src={primaryImage.src}
              alt={primaryImage.alt || `${SITE_CONFIG.BRAND_NAME} ${product.name} — Jalotra, Palanpur`}
              loading="lazy"
              decoding="async"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <ProductPhotoPlaceholder
              productName={product.name}
              size="card"
              className="h-full !aspect-square rounded-lg"
            />
          )}

          {product.badge ? (
            <span className="absolute top-2.5 left-2.5 inline-flex items-center rounded-md border border-[#522126]/20 bg-[#C59B5F] px-2.5 py-1 font-sans text-[11px] font-bold leading-none text-[#241712] shadow-sm">
              {product.badge}
            </span>
          ) : null}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <Link
          to={`/products/${product.slug}`}
          className="block focus-visible:outline-2 focus-visible:outline-[#522126] focus-visible:outline-offset-2 rounded"
        >
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.06em] text-[#522126]/80">
            {product.category}
          </p>

          <HeadingTag className="mt-1.5 font-serif text-xl font-semibold leading-snug text-[#522126] group-hover:text-brand-red transition-colors duration-150">
            {product.name}
          </HeadingTag>

          <p className="mt-2 font-sans text-xs font-semibold text-[#23402B]">
            {product.isPreBook ? 'Upcoming Fresh Batch · Ask Rate on WhatsApp' : DIRECT_MILL_RATE_LABEL}
          </p>

          <p className="mt-2 font-sans text-sm leading-relaxed text-[#5a463c] line-clamp-2">
            {product.description}
          </p>
        </Link>

        <div className="mt-auto pt-4">
          <div className="border-t border-[#C59B5F]/35 pt-3.5">
            <div className="flex items-center justify-between gap-2">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.05em] text-[#522126]/85">
                Select Pack Size
              </p>
              {product.retailOnly ? (
                <span className="font-sans text-[11px] font-semibold text-[#522126]/75">
                  Retail Packs Only
                </span>
              ) : null}
            </div>

            <div
              role="group"
              aria-label={`Select pack size for ${product.name}`}
              className={['mt-2 grid gap-1.5', packGridColsClass].join(' ')}
            >
              {product.packSizes.map((size) => {
                const isSelected = selectedPack === size;
                return (
                  <button
                    key={size}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedPack(size)}
                    className={[
                      'inline-flex min-h-[38px] items-center justify-center rounded-md border px-2 py-1.5 font-sans text-[11px] font-semibold leading-none whitespace-nowrap cursor-pointer transition-colors duration-150 tabular-nums',
                      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#522126]',
                      isSelected
                        ? 'bg-[#522126] text-[#F8F4EC] border-[#522126] ring-1 ring-inset ring-[#C59B5F]/60'
                        : 'bg-white/75 text-[#522126] border-[#C59B5F]/50 hover:border-[#522126] hover:bg-white',
                    ].join(' ')}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-3.5 flex flex-col gap-2">
            {whatsappOrderUrl ? (
              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={buttonAriaLabel}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#23402B] px-3.5 py-2 font-sans text-xs sm:text-sm font-semibold text-[#F8F4EC] transition-colors duration-150 hover:bg-[#1a3120] focus-visible:outline-2 focus-visible:outline-[#C59B5F] focus-visible:outline-offset-2"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{buttonText}</span>
              </a>
            ) : null}

            <Link
              to={`/products/${product.slug}`}
              className="inline-flex min-h-[34px] items-center justify-center gap-1.5 font-sans text-xs font-semibold text-[#522126] hover:text-brand-red transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#522126] focus-visible:outline-offset-2 rounded"
            >
              Explore Details<span className="sr-only"> for {product.name}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
