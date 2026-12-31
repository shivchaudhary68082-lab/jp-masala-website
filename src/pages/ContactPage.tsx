import { type FormEvent, useEffect, useState } from 'react';
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FaqAccordion } from '../components/contact/FaqAccordion';
import { Button, Heading, Section } from '../components/ui';
import { CONTACT_FAQS } from '../data/faq';
import { buildWhatsAppEnquiryUrl, SITE_INFO } from '../data/site';
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildLocalBusinessSchema,
  setJsonLdSchemas,
  updatePageSeo,
} from '../utils/seo';
import {
  isValidTenDigitPhone,
  normalizeTenDigitPhone,
  openWhatsAppUrl,
} from '../utils/whatsapp';

type QueryCategoryId = 'order' | 'rate' | 'wholesale' | 'other';

interface QueryCategoryOption {
  id: QueryCategoryId;
  labelEn: string;
  labelGu: string;
}

const QUERY_CATEGORIES: QueryCategoryOption[] = [
  { id: 'order', labelEn: 'Order', labelGu: 'ઓર્ડર' },
  { id: 'rate', labelEn: 'Rate Enquiry', labelGu: 'ભાવ પૂછપરછ' },
  { id: 'wholesale', labelEn: 'Wholesale', labelGu: 'હોલસેલ' },
  { id: 'other', labelEn: 'Other Query', labelGu: 'અન્ય પ્રશ્ન' },
];

interface ContactFormValues {
  name: string;
  phone: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  phone?: string;
  message?: string;
}

export function ContactPage() {
  const [selectedCategory, setSelectedCategory] = useState<QueryCategoryId>('order');
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const activeCategory =
    QUERY_CATEGORIES.find((cat) => cat.id === selectedCategory) ?? QUERY_CATEGORIES[0];

  useEffect(() => {
    updatePageSeo({
      title: `Contact ${SITE_INFO.brandName} — NH58 Jalotra, Palanpur, Banaskantha`,
      description: `Visit ${SITE_INFO.brandName} beside Sawan Hotel, NH58, Jalotra, Palanpur. ${SITE_INFO.businessHours}. Call or WhatsApp ${SITE_INFO.phoneNumber}.`,
      path: '/contact',
    });

    return setJsonLdSchemas([
      { id: 'local-business', schema: buildLocalBusinessSchema() },
      { id: 'faq-page', schema: buildFaqPageSchema(CONTACT_FAQS) },
      {
        id: 'breadcrumb',
        schema: buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]),
      },
    ]);
  }, []);

  const validate = (): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name (આપનું નામ લખો).';
    }
    if (!isValidTenDigitPhone(values.phone)) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number (10 અંકનો મોબાઈલ નંબર લખો).';
    }
    if (!values.message.trim()) {
      nextErrors.message = 'Please enter your order or query (આપનો ઓર્ડર કે પ્રશ્ન લખો).';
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
    const messageText = [
      `Hello ${SITE_INFO.brandName},`,
      '',
      `Category: ${activeCategory.labelEn} (${activeCategory.labelGu})`,
      `Name: ${values.name.trim()}`,
      `Mobile: ${cleanPhone}`,
      `Message: ${values.message.trim()}`,
    ].join('\n');

    const url = buildWhatsAppEnquiryUrl(messageText);
    if (url) {
      setSubmittedUrl(url);
      openWhatsAppUrl(url);
    }
  };

  return (
    <>
      <Section surface="dark" spacing="compact" bordered>
        <div className="max-w-3xl">
          <Heading
            as="h1"
            tone="light"
            eyebrow="Get in touch"
            subtitle={`Visit our store and mill on NH58 in Jalotra or message ${SITE_INFO.brandName} directly on WhatsApp.`}
          >
            Contact {SITE_INFO.brandName}
          </Heading>
        </div>
      </Section>

      {/* 2-Column Contact Details + Live Map & 4-Pill Quick Order/Query Form */}
      <Section surface="cream" spacing="default" bordered className="pb-28 sm:pb-28 lg:pb-32">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 lg:pr-28 xl:pr-24">
          {/* Left / Top: Verified Business Details & Live Embedded Google Map */}
          <div className="lg:col-span-6 space-y-6">
            <dl className="divide-y divide-brand-border border-y border-brand-border font-sans text-sm">
              <div className="flex gap-3.5 py-4">
                <MapPin className="h-5 w-5 shrink-0 text-brand-red mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-brand-dark">Address</dt>
                  <dd className="mt-1 leading-relaxed text-brand-dark">{SITE_INFO.address}</dd>
                  <dd lang="gu" className="mt-1.5 text-xs leading-relaxed text-brand-ink-muted">
                    {SITE_INFO.addressGujarati}
                  </dd>
                </div>
              </div>

              <div className="flex gap-3.5 py-4">
                <Clock className="h-5 w-5 shrink-0 text-brand-red mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-brand-dark">Business Hours</dt>
                  <dd className="mt-1 text-brand-ink-muted">{SITE_INFO.businessHours}</dd>
                </div>
              </div>

              <div className="flex gap-3.5 py-4">
                <Phone className="h-5 w-5 shrink-0 text-brand-red mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-brand-dark">Phone / WhatsApp</dt>
                  <dd className="mt-1">
                    {SITE_INFO.phoneHref ? (
                      <a
                        href={SITE_INFO.phoneHref}
                        className="font-semibold text-brand-dark hover:text-brand-red underline underline-offset-4 transition-colors duration-150 tabular-nums"
                      >
                        {SITE_INFO.phoneNumber}
                      </a>
                    ) : (
                      <span className="tabular-nums">{SITE_INFO.phoneNumber}</span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex gap-3.5 py-4">
                <Mail className="h-5 w-5 shrink-0 text-brand-red mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-brand-dark">Email</dt>
                  <dd className="mt-1">
                    <a
                      href={SITE_INFO.emailHref}
                      className="font-semibold text-brand-dark hover:text-brand-red underline underline-offset-4 transition-colors duration-150 break-all"
                    >
                      {SITE_INFO.email}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            {/* Live Rounded Lazy-Loaded Google Map */}
            <div className="relative overflow-hidden rounded-xl border border-brand-border bg-brand-dark/5 shadow-sm">
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-3 left-3 z-10 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-brand-border bg-brand-cream px-3 py-2 font-sans text-xs font-semibold text-brand-dark shadow-md transition-colors duration-150 hover:bg-brand-dark hover:text-brand-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
              >
                <MapPin className="h-3.5 w-3.5 text-brand-red shrink-0" aria-hidden="true" />
                <span>
                  Open in Maps • <span lang="gu">Mapsમાં ખોલો</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
              </a>

              <iframe
                title={`${SITE_INFO.brandName} Location Map — ${SITE_INFO.address}`}
                src={SITE_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block h-[300px] sm:h-[360px] w-full border-0"
              />
            </div>
          </div>

          {/* Right / Bottom: Upgraded 4-Pill Quick Order & Query Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 rounded-xl border border-brand-border bg-brand-cream-soft p-5 sm:p-8"
            >
              <div>
                <p className="font-sans text-[12px] font-semibold tracking-[0.06em] text-brand-red">
                  ORDER &amp; QUERY FORM
                </p>
                <h2
                  lang="gu"
                  className="mt-1 font-serif text-2xl sm:text-[1.75rem] font-semibold text-brand-dark"
                >
                  ઓર્ડર કે પ્રશ્ન મોકલો
                </h2>
                <p className="mt-1.5 font-sans text-sm text-brand-ink-muted">
                  Choose a category below — submitting opens WhatsApp with your details ready to send to {SITE_INFO.phoneNumber}.
                </p>
              </div>

              {/* 4 Quick-Select Category Pills */}
              <div>
                <p className="mb-2.5 font-sans text-sm font-semibold text-brand-dark">
                  Select Category
                </p>
                <div
                  role="group"
                  aria-label="Choose enquiry category"
                  className="grid grid-cols-2 gap-2.5"
                >
                  {QUERY_CATEGORIES.map((category) => {
                    const isSelected = category.id === selectedCategory;
                    return (
                      <button
                        key={category.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedCategory(category.id)}
                        className={[
                          'flex min-h-[46px] flex-col items-center justify-center rounded-lg border px-3 py-2 text-center font-sans cursor-pointer transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98]',
                          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red',
                          isSelected
                            ? 'bg-brand-dark text-brand-cream border-brand-dark shadow-xs'
                            : 'bg-brand-cream text-brand-dark border-brand-border hover:border-brand-dark/60',
                        ].join(' ')}
                      >
                        <span className="text-xs sm:text-sm font-semibold leading-tight">
                          {category.labelEn}
                        </span>
                        <span
                          lang="gu"
                          className={[
                            'mt-0.5 text-[11px] leading-tight',
                            isSelected ? 'text-brand-gold' : 'text-brand-ink-muted',
                          ].join(' ')}
                        >
                          {category.labelGu}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-sans text-sm font-semibold text-brand-dark"
                >
                  Name (<span lang="gu">આપનું નામ</span>){' '}
                  <span className="text-brand-red" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={values.name}
                  onChange={(event) => {
                    setValues((prev) => ({ ...prev, name: event.target.value }));
                    setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  placeholder="આપનું નામ"
                  className="mt-2 block min-h-[46px] w-full rounded-md border border-brand-border bg-brand-cream px-3.5 py-2.5 font-sans text-base text-brand-dark placeholder:text-brand-ink-muted/70 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/25"
                />
                {errors.name ? (
                  <p
                    id="contact-name-error"
                    role="alert"
                    className="mt-1.5 font-sans text-xs font-medium text-brand-red"
                  >
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block font-sans text-sm font-semibold text-brand-dark"
                >
                  Mobile Number (<span lang="gu">મોબાઈલ નંબર</span>){' '}
                  <span className="text-brand-red" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  inputMode="numeric"
                  required
                  value={values.phone}
                  onChange={(event) => {
                    setValues((prev) => ({ ...prev, phone: event.target.value }));
                    setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                  placeholder="10-digit mobile number"
                  className="mt-2 block min-h-[46px] w-full rounded-md border border-brand-border bg-brand-cream px-3.5 py-2.5 font-sans text-base text-brand-dark tabular-nums placeholder:text-brand-ink-muted/70 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/25"
                />
                {errors.phone ? (
                  <p
                    id="contact-phone-error"
                    role="alert"
                    className="mt-1.5 font-sans text-xs font-medium text-brand-red"
                  >
                    {errors.phone}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-sans text-sm font-semibold text-brand-dark"
                >
                  Message (<span lang="gu">સંદેશ</span>){' '}
                  <span className="text-brand-red" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(event) => {
                    setValues((prev) => ({ ...prev, message: event.target.value }));
                    setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="કયો મસાલો, કેટલો જથ્થો કે આપનો પ્રશ્ન લખો..."
                  className="mt-2 block w-full rounded-md border border-brand-border bg-brand-cream px-3.5 py-2.5 font-sans text-base text-brand-dark placeholder:text-brand-ink-muted/70 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/25"
                />
                {errors.message ? (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 font-sans text-xs font-medium text-brand-red"
                  >
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="pt-1 pb-1">
                <Button type="submit" variant="whatsapp" size="lg" fullWidth>
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Send {activeCategory.labelEn} on WhatsApp
                </Button>
              </div>

              {submittedUrl ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-lg border border-brand-green/40 bg-brand-cream p-5 text-brand-dark"
                >
                  <p className="font-sans text-sm font-semibold text-brand-green">
                    WhatsApp has been opened with your message. Please press <strong>Send</strong> in WhatsApp to complete your enquiry.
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

      {/* 8-Question FAQ Accordion */}
      <Section surface="soft" spacing="default" className="pb-24 sm:pb-20" aria-labelledby="faq-heading">
        <div className="max-w-3xl">
          <Heading
            as="h2"
            eyebrow="FAQ"
            subtitle="Straightforward answers about our pure spices, weekly freshness, packaging, and visiting us on NH58."
          >
            <span id="faq-heading">Questions We Often Hear</span>
          </Heading>

          <div className="mt-8">
            <FaqAccordion items={CONTACT_FAQS} />
          </div>
        </div>
      </Section>
    </>
  );
}
