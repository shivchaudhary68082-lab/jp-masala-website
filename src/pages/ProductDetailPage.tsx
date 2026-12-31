import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { ProductCard } from '../components/products/ProductCard';
import { ProductImageGallery } from '../components/products/ProductImageGallery';
import { Button, Heading, Section } from '../components/ui';
import {
  buildProductWhatsAppMessage,
  getDefaultPackSize,
  getProductBySlug,
  getRelatedProducts,
} from '../data/products';
import {
  buildWhatsAppEnquiryUrl,
  DIRECT_MILL_RATE_LABEL,
  DIRECT_MILL_RATE_NOTE,
  SITE_INFO,
} from '../data/site';
import {
  buildBreadcrumbSchema,
  buildProductSchema,
  setJsonLdSchemas,
  updatePageSeo,
} from '../utils/seo';
import { NotFoundPage } from './NotFoundPage';

export function ProductDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const [selectedPackSize, setSelectedPackSize] = useState<string>('');

  useEffect(() => {
    if (!product) {
      updatePageSeo({
        title: `Product Not Found — ${SITE_INFO.brandName}`,
        description: `The requested product could not be found in the ${SITE_INFO.brandName} catalog.`,
        path: `/products/${slug}`,
      });
      return;
    }

    setSelectedPackSize(getDefaultPackSize(product));

    updatePageSeo({
      title: `${product.name} — ${SITE_INFO.brandName} | Jalotra`,
      description: product.description,
      path: `/products/${product.slug}`,
      image: product.images[0]?.src,
    });

    return setJsonLdSchemas([
      { id: 'product', schema: buildProductSchema(product) },
      {
        id: 'breadcrumb',
        schema: buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
          { name: product.name, path: `/products/${product.slug}` },
        ]),
      },
    ]);
  }, [product, slug]);

  if (!product) {
    return <NotFoundPage />;
  }

  const activePackSize = selectedPackSize || getDefaultPackSize(product);
  const enquiryMessage = buildProductWhatsAppMessage(product.name, activePackSize, {
    isPreBook: product.isPreBook,
  });
  const whatsappUrl = buildWhatsAppEnquiryUrl(enquiryMessage);
  const relatedProducts = getRelatedProducts(product.slug, 3);

  return (
    <>
      <Section surface="cream" spacing="compact" className="pb-12 sm:pb-16 lg:pb-20" bordered>
        <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8">
          <Link
            to="/products"
            className="inline-flex min-h-[44px] items-center gap-2 font-sans text-sm font-semibold text-brand-ink-muted hover:text-brand-red transition-colors duration-150"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Products
          </Link>
        </nav>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: Product image gallery */}
          <div className="lg:col-span-6">
            <ProductImageGallery productName={product.name} images={product.images} />
          </div>

          {/* Right: Core product information and WhatsApp enquiry */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="font-sans text-[13px] font-semibold tracking-[0.04em] text-brand-red">
                {product.category}
              </p>
              {product.badge ? (
                <span className="inline-flex items-center rounded-md border border-[#522126]/20 bg-[#C59B5F] px-2.5 py-1 font-sans text-[11px] font-bold leading-none text-[#241712]">
                  {product.badge}
                </span>
              ) : null}
            </div>

            <h1 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.12] text-brand-dark text-balance">
              {product.name}
            </h1>

            <div className="mt-5 rounded-lg border border-brand-border bg-brand-cream-soft px-4 py-3.5">
              <p className="font-sans text-lg sm:text-xl font-bold text-brand-green">
                {product.isPreBook
                  ? 'Upcoming Fresh Batch · Pre-Book on WhatsApp'
                  : DIRECT_MILL_RATE_LABEL}
              </p>
              <p className="mt-1 font-sans text-xs leading-relaxed text-brand-ink-muted">
                {product.isPreBook
                  ? `Reserve ${activePackSize} of our upcoming fresh Kashmiri Red Chilli Powder batch on WhatsApp — we confirm today's mill-fresh rate before dispatch.`
                  : DIRECT_MILL_RATE_NOTE}
              </p>
            </div>

            <p className="mt-5 max-w-[60ch] font-sans text-base leading-[1.65] text-brand-ink-muted">
              {product.description}
            </p>

            {/* AEO "At a Glance" Factual Spec Strip */}
            <div className="mt-6 rounded-lg border border-brand-border bg-brand-cream-soft p-4 sm:p-5">
              <h2 className="font-sans text-xs font-semibold tracking-[0.05em] text-brand-red">
                At a Glance
              </h2>
              <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 font-sans text-sm">
                <div>
                  <dt className="text-xs font-medium text-brand-ink-muted">Origin &amp; Mill</dt>
                  <dd className="mt-0.5 font-semibold text-brand-dark">NH58, Jalotra, Banaskantha</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-brand-ink-muted">Grinding Style</dt>
                  <dd className="mt-0.5 font-semibold text-brand-dark">Weekly Small-Batch</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-brand-ink-muted">Packaging</dt>
                  <dd className="mt-0.5 font-semibold text-brand-dark">
                    {product.retailOnly ? 'Retail Packs Only (100g & 250g)' : 'Zip-Lock Retail & 5 kg+ Bulk'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-brand-ink-muted">Additives</dt>
                  <dd className="mt-0.5 font-semibold text-brand-dark">None / 100% Pure</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-medium text-brand-ink-muted">Best For</dt>
                  <dd className="mt-0.5 font-medium text-brand-dark">
                    {product.uses.join(' · ')}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Pack sizes */}
            <div className="mt-7 border-t border-brand-border pt-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="font-sans text-sm font-semibold text-brand-dark">Available Pack Sizes</p>
                {product.retailOnly ? (
                  <span className="font-sans text-xs font-semibold text-[#522126]">
                    Retail Packs Only
                  </span>
                ) : null}
              </div>
              {product.packSizes.length > 0 ? (
                <div role="group" aria-label="Select pack size" className="flex flex-wrap gap-2.5">
                  {product.packSizes.map((packSize) => {
                    const isSelected = activePackSize === packSize;
                    return (
                      <button
                        key={packSize}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedPackSize(packSize)}
                        className={[
                          'inline-flex min-h-[44px] items-center justify-center rounded-md border px-4 py-2 font-sans text-sm font-semibold tabular-nums cursor-pointer transition-colors duration-150',
                          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold',
                          isSelected
                            ? 'bg-brand-dark text-brand-cream border-brand-dark'
                            : 'bg-brand-cream-soft text-brand-dark border-brand-border hover:border-brand-dark',
                        ].join(' ')}
                      >
                        {packSize}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="font-sans text-sm text-brand-ink-muted">[PLACEHOLDER: Pack sizes]</p>
              )}
            </div>

            {/* Primary WhatsApp Enquiry CTA */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {whatsappUrl ? (
                <Button
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                  size="lg"
                  fullWidth
                  className="sm:w-auto"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  {product.isPreBook
                    ? `Pre-Book on WhatsApp (${activePackSize})`
                    : `Enquire on WhatsApp (${activePackSize})`}
                </Button>
              ) : (
                <Button to="/contact" variant="whatsapp" size="lg" fullWidth className="sm:w-auto">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Enquire via Contact
                </Button>
              )}

              <Button to="/wholesale" variant="outline" size="lg" fullWidth className="sm:w-auto">
                Wholesale Enquiry
              </Button>
            </div>

            {!whatsappUrl ? (
              <p className="mt-3 font-sans text-xs text-brand-ink-muted">
                [PLACEHOLDER: Set VITE_WHATSAPP_NUMBER to open WhatsApp directly with “{enquiryMessage}”]
              </p>
            ) : null}

            {/* Structured specifications */}
            <dl className="mt-8 divide-y divide-brand-border border-y border-brand-border">
              <div className="py-4">
                <dt className="font-sans text-sm font-semibold text-brand-dark">Ingredients</dt>
                <dd className="mt-1.5 font-sans text-sm leading-relaxed text-brand-ink-muted">
                  {product.ingredients.length > 0 ? (
                    <ul className="list-disc pl-5 space-y-1">
                      {product.ingredients.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    '[PLACEHOLDER: Verified ingredients list]'
                  )}
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-sans text-sm font-semibold text-brand-dark">Suggested Dishes & Uses</dt>
                <dd className="mt-1.5 font-sans text-sm leading-relaxed text-brand-ink-muted">
                  {product.uses.length > 0 ? (
                    <ul className="list-disc pl-5 space-y-1">
                      {product.uses.map((use) => (
                        <li key={use}>{use}</li>
                      ))}
                    </ul>
                  ) : (
                    '[PLACEHOLDER: Verified culinary uses]'
                  )}
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-sans text-sm font-semibold text-brand-dark">Storage Instructions</dt>
                <dd className="mt-1.5 font-sans text-sm leading-relaxed text-brand-ink-muted">
                  {product.storage || '[PLACEHOLDER: Verified storage instructions]'}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>

      {/* Related products (up to 3 other real products) */}
      {relatedProducts.length > 0 ? (
        <Section surface="soft" spacing="default" aria-labelledby="related-products-heading">
          <Heading as="h2" eyebrow={`More from ${SITE_INFO.brandName}`}>
            <span id="related-products-heading">Related Products</span>
          </Heading>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {relatedProducts.map((related) => (
              <ProductCard key={related.slug} product={related} headingAs="h3" />
            ))}
          </div>
        </Section>
      ) : null}
    </>
  );
}
