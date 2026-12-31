import { type FormEvent, useEffect, useState } from 'react';
import { ArrowRight, Check, ExternalLink, MessageCircle } from 'lucide-react';
import { Button, Heading, Section } from '../components/ui';
import { SmartOrderPlanner } from '../components/wholesale/SmartOrderPlanner';
import { WHOLESALE_ADVANTAGES, WHOLESALE_QUANTITY_OPTIONS } from '../data/faq';
import { PRODUCTS } from '../data/products';
import { buildWhatsAppEnquiryUrl, SITE_INFO } from '../data/site';
import { buildBreadcrumbSchema, setJsonLd, updatePageSeo } from '../utils/seo';
import {
  isValidTenDigitPhone,
  normalizeTenDigitPhone,
  openWhatsAppUrl,
} from '../utils/whatsapp';

interface WholesaleFormValues {
  name: string;
  businessName: string;
  town: string;
  phone: string;
  selectedProducts: string[];
  quantity: string;
}

interface WholesaleFormErrors {
  name?: string;
  businessName?: string;
  town?: string;
  phone?: string;
  selectedProducts?: string;
  quantity?: string;
}

export function WholesalePage() {
  const [values, setValues] = useState<WholesaleFormValues>({
    name: '',
    businessName: '',
    town: '',
    phone: '',
    selectedProducts: [],
    quantity: '',
  });
  const [errors, setErrors] = useState<WholesaleFormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    updatePageSeo({
      title: `Wholesale Spices Supplier | ${SITE_INFO.brandName} Palanpur & Banaskantha`,
      description:
        'Wholesale spices supplier in Palanpur, Vadgam, Chhapi, Ambaji & Banaskantha. 5kg+ bulk packing for hotels, dhabas, caterers & kirana stores.',
      path: '/wholesale',
    });

    return setJsonLd(
      'breadcrumb',
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Wholesale', path: '/wholesale' },
      ])
    );
  }, []);

  const toggleProduct = (productName: string) => {
    setValues((prev) => {
      const exists = prev.selectedProducts.includes(productName);
      return {
        ...prev,
        selectedProducts: exists
          ? prev.selectedProducts.filter((name) => name !== productName)
          : [...prev.selectedProducts, productName],
      };
    });
    setErrors((prev) => ({ ...prev, selectedProducts: undefined }));
  };

  const validate = (): WholesaleFormErrors => {
    const nextErrors: WholesaleFormErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!values.businessName.trim()) {
      nextErrors.businessName = 'Please enter your shop or business name.';
    }
    if (!values.town.trim()) {
      nextErrors.town = 'Please enter your town or city.';
    }
    if (!isValidTenDigitPhone(values.phone)) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (values.selectedProducts.length === 0) {
      nextErrors.selectedProducts = 'Please select at least one spice product.';
    }
    if (!values.quantity.trim()) {
      nextErrors.quantity = 'Please select an approximate quantity.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const cleanPhone = normalizeTenDigitPhone(values.phone);
    const messageLines = [
      `Hello ${SITE_INFO.brandName}, I would like to request a wholesale quote.`,
      '',
      `Name: ${values.name.trim()}`,
      `Shop / Business: ${values.businessName.trim()}`,
      `Town / City: ${values.town.trim()}`,
      `Phone: ${cleanPhone}`,
      `Products Wanted: ${values.selectedProducts.join(', ')}`,
      `Approximate Quantity: ${values.quantity.trim()}`,
    ];

    const url = buildWhatsAppEnquiryUrl(messageLines.join('\n'));
    if (url) {
      setSubmittedUrl(url);
      openWhatsAppUrl(url);
    }
  };

  const directBulkUrl = buildWhatsAppEnquiryUrl(
    `Hello ${SITE_INFO.brandName}, I want to enquire about wholesale and bulk packing (5 kg+ options).`
  );

  return (
    <>
      {/* Hero Banner */}
      <Section surface="dark" spacing="spacious" bordered>
        <div className="max-w-3xl">
          <p className="font-sans text-[13px] font-semibold tracking-[0.04em] text-brand-gold">
            Wholesale & Bulk Supply · {SITE_INFO.locationShort}
          </p>
          <h1 className="mt-4 font-serif text-[2rem] leading-[1.12] font-bold tracking-[-0.02em] text-brand-cream sm:text-5xl text-balance">
            Direct From Our Mill on NH58 Jalotra — Weekly-Fresh Bulk Spice Supply for Palanpur, Vadgam, Ambaji & Banaskantha.
          </h1>
          <p className="mt-5 max-w-[62ch] font-sans text-base leading-[1.7] text-brand-cream-muted sm:text-[1.0625rem]">
            Wholesale spices supplier in Palanpur, Vadgam, Chhapi, Ambaji &amp; Banaskantha with practical 5kg+ bulk packing for hotels, dhabas, caterers, and kirana retailers. Pure Indian spices only, ground fresh every week in separate variety-wise batches.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button href="#wholesale-enquiry-form" variant="gold" size="lg" className="w-full sm:w-auto">
              Request Wholesale Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            {directBulkUrl ? (
              <Button
                href={directBulkUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlineLight"
                size="lg"
                className="w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </Button>
            ) : null}
          </div>
        </div>
      </Section>

      {/* AEO Direct Answer: Wholesale Supply Quick Facts */}
      <Section surface="cream" spacing="compact" bordered aria-labelledby="wholesale-quick-facts-heading">
        <aside className="max-w-3xl rounded-xl border border-brand-border bg-brand-cream-soft p-5 sm:p-7">
          <p className="font-sans text-xs font-semibold tracking-[0.04em] text-brand-red">
            Wholesale Supply Quick Facts
          </p>
          <h2 id="wholesale-quick-facts-heading" className="mt-1.5 font-serif text-xl sm:text-2xl font-semibold text-brand-dark">
            Who can order bulk spices from {SITE_INFO.brandName} in Banaskantha?
          </h2>
          <p className="mt-3 font-sans text-sm sm:text-base leading-[1.7] text-brand-dark/90">
            Hotels, roadside dhabas, caterers, and kirana retailers across Jalotra, Vadgam, Palanpur, Ambaji, Deesa, and nearby towns can order bulk spices directly from our NH58 mill. {SITE_INFO.brandName} supplies 5 kg+ bulk packing of weekly-fresh ground powders, blends, and whole seeds with rates confirmed on WhatsApp.
          </p>
        </aside>
      </Section>

      {/* Smart Order Planner (Family Baremas & Bulk Wholesale) */}
      <Section
        id="smart-order-planner"
        surface="dark"
        spacing="default"
        bordered
        aria-labelledby="smart-order-planner-heading"
      >
        <SmartOrderPlanner />
      </Section>

      {/* 3 B2B Advantages */}
      <Section surface="soft" spacing="default" bordered aria-labelledby="b2b-advantages-heading">
        <Heading
          as="h2"
          eyebrow="Trade Advantages"
          subtitle="Built around freshness, consistent batches, and direct mill supply from NH58, Jalotra."
        >
          <span id="b2b-advantages-heading">Why Businesses Buy From {SITE_INFO.brandName}</span>
        </Heading>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {WHOLESALE_ADVANTAGES.map((advantage) => (
            <article
              key={advantage.numeral}
              className="flex flex-col rounded-lg border border-brand-border bg-brand-cream p-6"
            >
              <span className="font-serif text-3xl font-bold leading-none text-brand-red tabular-nums">
                {advantage.numeral}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-brand-dark">
                {advantage.title}
              </h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-brand-ink-muted">
                {advantage.description}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* Wholesale Enquiry Form */}
      <Section
        id="wholesale-enquiry-form"
        surface="cream"
        spacing="default"
        className="pb-24 sm:pb-20"
        aria-labelledby="wholesale-form-heading"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Heading
              as="h2"
              eyebrow="Direct Enquiry"
              subtitle="Fill in your requirements and press send inside WhatsApp. No online payment or account is required."
            >
              <span id="wholesale-form-heading">Wholesale Enquiry Form</span>
            </Heading>

            <dl className="mt-8 divide-y divide-brand-border border-y border-brand-border font-sans text-sm">
              <div className="py-4">
                <dt className="font-semibold text-brand-dark">Phone / WhatsApp</dt>
                <dd className="mt-1 text-brand-ink-muted tabular-nums">{SITE_INFO.phoneNumber}</dd>
              </div>
              <div className="py-4">
                <dt className="font-semibold text-brand-dark">Business Hours</dt>
                <dd className="mt-1 text-brand-ink-muted">{SITE_INFO.businessHours}</dd>
              </div>
              <div className="py-4">
                <dt className="font-semibold text-brand-dark">Mill Address</dt>
                <dd className="mt-1 leading-relaxed text-brand-ink-muted">{SITE_INFO.address}</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-8">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6 rounded-lg border border-brand-border bg-brand-cream-soft p-5 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="ws-name" className="block font-sans text-sm font-semibold text-brand-dark">
                    Name <span className="text-brand-red" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="ws-name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, name: event.target.value }));
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'ws-name-error' : undefined}
                    placeholder="Your full name"
                    className="mt-2 block min-h-[46px] w-full rounded-md border border-brand-border bg-brand-cream px-3.5 py-2.5 font-sans text-base text-brand-dark placeholder:text-brand-ink-muted/70 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/25"
                  />
                  {errors.name ? (
                    <p id="ws-name-error" role="alert" className="mt-1.5 font-sans text-xs font-medium text-brand-red">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="ws-business" className="block font-sans text-sm font-semibold text-brand-dark">
                    Shop or Business Name <span className="text-brand-red" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="ws-business"
                    type="text"
                    required
                    value={values.businessName}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, businessName: event.target.value }));
                      setErrors((prev) => ({ ...prev, businessName: undefined }));
                    }}
                    aria-invalid={Boolean(errors.businessName)}
                    aria-describedby={errors.businessName ? 'ws-business-error' : undefined}
                    placeholder="Hotel, caterer, or kirana store"
                    className="mt-2 block min-h-[46px] w-full rounded-md border border-brand-border bg-brand-cream px-3.5 py-2.5 font-sans text-base text-brand-dark placeholder:text-brand-ink-muted/70 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/25"
                  />
                  {errors.businessName ? (
                    <p id="ws-business-error" role="alert" className="mt-1.5 font-sans text-xs font-medium text-brand-red">
                      {errors.businessName}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="ws-town" className="block font-sans text-sm font-semibold text-brand-dark">
                    Town / City <span className="text-brand-red" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="ws-town"
                    type="text"
                    required
                    value={values.town}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, town: event.target.value }));
                      setErrors((prev) => ({ ...prev, town: undefined }));
                    }}
                    aria-invalid={Boolean(errors.town)}
                    aria-describedby={errors.town ? 'ws-town-error' : undefined}
                    placeholder="e.g., Palanpur, Vadgam, Ambaji"
                    className="mt-2 block min-h-[46px] w-full rounded-md border border-brand-border bg-brand-cream px-3.5 py-2.5 font-sans text-base text-brand-dark placeholder:text-brand-ink-muted/70 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/25"
                  />
                  {errors.town ? (
                    <p id="ws-town-error" role="alert" className="mt-1.5 font-sans text-xs font-medium text-brand-red">
                      {errors.town}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="ws-phone" className="block font-sans text-sm font-semibold text-brand-dark">
                    Phone Number (10 digits) <span className="text-brand-red" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="ws-phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    value={values.phone}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, phone: event.target.value }));
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'ws-phone-error' : undefined}
                    placeholder="10-digit mobile number"
                    className="mt-2 block min-h-[46px] w-full rounded-md border border-brand-border bg-brand-cream px-3.5 py-2.5 font-sans text-base text-brand-dark tabular-nums placeholder:text-brand-ink-muted/70 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/25"
                  />
                  {errors.phone ? (
                    <p id="ws-phone-error" role="alert" className="mt-1.5 font-sans text-xs font-medium text-brand-red">
                      {errors.phone}
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Multi-select checkboxes pulling real spice names */}
              <fieldset aria-invalid={Boolean(errors.selectedProducts)} aria-describedby={errors.selectedProducts ? 'ws-products-error' : undefined}>
                <legend className="font-sans text-sm font-semibold text-brand-dark">
                  Products Wanted <span className="text-brand-red" aria-hidden="true">*</span>
                </legend>
                <p className="mt-1 font-sans text-xs text-brand-ink-muted">
                  Select one or more {SITE_INFO.brandName} spices.
                </p>

                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {PRODUCTS.map((product) => {
                    const isChecked = values.selectedProducts.includes(product.name);
                    return (
                      <label
                        key={product.slug}
                        className={[
                          'flex min-h-[48px] items-center gap-3 rounded-md border px-3.5 py-2.5 font-sans text-sm cursor-pointer transition-colors duration-150 focus-within:ring-2 focus-within:ring-brand-red focus-within:ring-offset-2',
                          isChecked
                            ? 'border-brand-dark bg-brand-dark text-brand-cream'
                            : 'border-brand-border bg-brand-cream text-brand-dark hover:border-brand-dark/50',
                        ].join(' ')}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleProduct(product.name)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={[
                            'inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border',
                            isChecked
                              ? 'border-brand-gold bg-brand-gold text-brand-dark'
                              : 'border-brand-dark/40 bg-brand-cream',
                          ].join(' ')}
                        >
                          {isChecked ? <Check className="h-3.5 w-3.5" /> : null}
                        </span>
                        <span className="leading-snug">{product.name}</span>
                      </label>
                    );
                  })}
                </div>

                {errors.selectedProducts ? (
                  <p id="ws-products-error" role="alert" className="mt-2 font-sans text-xs font-medium text-brand-red">
                    {errors.selectedProducts}
                  </p>
                ) : null}
              </fieldset>

              <div>
                <label htmlFor="ws-quantity" className="block font-sans text-sm font-semibold text-brand-dark">
                  Approximate Quantity <span className="text-brand-red" aria-hidden="true">*</span>
                </label>
                <select
                  id="ws-quantity"
                  required
                  value={values.quantity}
                  onChange={(event) => {
                    setValues((prev) => ({ ...prev, quantity: event.target.value }));
                    setErrors((prev) => ({ ...prev, quantity: undefined }));
                  }}
                  aria-invalid={Boolean(errors.quantity)}
                  aria-describedby={errors.quantity ? 'ws-quantity-error' : undefined}
                  className="mt-2 block min-h-[46px] w-full rounded-md border border-brand-border bg-brand-cream px-3.5 py-2.5 font-sans text-base text-brand-dark focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/25"
                >
                  <option value="">Select approximate quantity</option>
                  {WHOLESALE_QUANTITY_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.quantity ? (
                  <p id="ws-quantity-error" role="alert" className="mt-1.5 font-sans text-xs font-medium text-brand-red">
                    {errors.quantity}
                  </p>
                ) : null}
              </div>

              <div className="pt-2">
                <Button type="submit" variant="whatsapp" size="lg" fullWidth>
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Send Wholesale Enquiry on WhatsApp
                </Button>
                <p className="mt-2.5 font-sans text-xs text-brand-ink-muted">
                  No backend storage: submitting opens WhatsApp directly with your details pre-filled.
                </p>
              </div>

              {submittedUrl ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-lg border border-brand-green/40 bg-brand-cream p-5 text-brand-dark"
                >
                  <p className="font-sans text-sm font-semibold text-brand-green">
                    WhatsApp has been opened with your enquiry details. Please press &apos;Send&apos; in WhatsApp to complete your enquiry.
                  </p>
                  <div className="mt-4">
                    <Button
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline"
                      size="sm"
                    >
                      Open WhatsApp Again
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </Section>
    </>
  );
}
