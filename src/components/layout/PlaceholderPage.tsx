import { ArrowLeft, MessageCircle } from 'lucide-react';
import { buildWhatsAppEnquiryUrl, SITE_INFO } from '../../data/site';
import { Button, Heading, Section } from '../ui';

export interface PlaceholderField {
  label: string;
  value: string;
}

export interface PlaceholderPageProps {
  eyebrow: string;
  title: string;
  summary: string;
  routeLabel: string;
  fields: PlaceholderField[];
  secondaryAction?: {
    label: string;
    to: string;
  };
}

export function PlaceholderPage({
  eyebrow,
  title,
  summary,
  routeLabel,
  fields,
  secondaryAction,
}: PlaceholderPageProps) {
  const whatsappUrl = buildWhatsAppEnquiryUrl(
    `Hello ${SITE_INFO.brandName}, I want to enquire about your pure Indian spices.`
  );

  return (
    <>
      <Section surface="dark" spacing="compact" bordered>
        <div className="max-w-3xl">
          <Heading as="h1" tone="light" eyebrow={eyebrow} subtitle={summary}>
            {title}
          </Heading>
          <p className="mt-6 font-sans text-sm text-brand-cream-muted">
            Active route: <span className="font-mono text-brand-gold">{routeLabel}</span>
          </p>
        </div>
      </Section>

      <Section surface="cream" spacing="default">
        <div className="max-w-3xl">
          <h2 className="font-serif text-2xl font-semibold text-brand-dark">Content slots awaiting real data</h2>
          <p className="mt-2 font-sans text-base leading-relaxed text-brand-ink-muted">
            No invented facts, products, prices, certifications, or contact details appear here. Replace each marker below once verified information is ready.
          </p>

          <dl className="mt-8 divide-y divide-brand-border border-y border-brand-border">
            {fields.map((field) => (
              <div key={field.label} className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-6">
                <dt className="font-sans text-sm font-semibold text-brand-dark sm:col-span-4">{field.label}</dt>
                <dd className="font-sans text-sm leading-relaxed text-brand-ink-muted sm:col-span-8">{field.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button to="/" variant="outline">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Button>
            {secondaryAction ? (
              <Button to={secondaryAction.to} variant="primary">
                {secondaryAction.label}
              </Button>
            ) : whatsappUrl ? (
              <Button href={whatsappUrl} target="_blank" rel="noopener noreferrer" variant="whatsapp">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Contact on WhatsApp
              </Button>
            ) : (
              <Button to="/contact" variant="whatsapp">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Contact on WhatsApp
              </Button>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
