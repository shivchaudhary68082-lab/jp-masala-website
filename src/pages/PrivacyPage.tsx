import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button, Heading, Section } from '../components/ui';
import { SITE_INFO } from '../data/site';
import { updatePageSeo } from '../utils/seo';

export function PrivacyPage() {
  useEffect(() => {
    updatePageSeo({
      title: `Privacy Policy — ${SITE_INFO.brandName} | Jalotra`,
      description: `Plain-English privacy policy for ${SITE_INFO.brandName} in Jalotra, Banaskantha. No backend database and no server storage of website form submissions.`,
      path: '/privacy',
    });
  }, []);

  return (
    <>
      <Section surface="dark" spacing="compact" bordered>
        <div className="max-w-3xl">
          <Heading
            as="h1"
            tone="light"
            eyebrow="Privacy Policy"
            subtitle={`Plain-English notice explaining how ${SITE_INFO.brandName} handles enquiries from this website.`}
          >
            Your Privacy Matters
          </Heading>
        </div>
      </Section>

      <Section surface="cream" spacing="default" className="pb-24 sm:pb-20">
        <div className="max-w-3xl space-y-8 font-sans text-base leading-[1.7] text-brand-dark/90">
          <section aria-labelledby="no-backend-heading" className="border-b border-brand-border pb-8">
            <h2 id="no-backend-heading" className="font-serif text-2xl font-semibold text-brand-dark">
              No Backend Database or Server Form Storage
            </h2>
            <p className="mt-3">
              The {SITE_INFO.brandName} website is a static information and product catalog site with <strong>no backend database</strong>. When you fill out the Wholesale Enquiry Form or Contact Form, your name, phone number, business details, and message are <strong>not</strong> sent to or stored on any {SITE_INFO.brandName} web server.
            </p>
          </section>

          <section aria-labelledby="whatsapp-handoff-heading" className="border-b border-brand-border pb-8">
            <h2 id="whatsapp-handoff-heading" className="font-serif text-2xl font-semibold text-brand-dark">
              How Enquiry Forms Work (WhatsApp Handoff)
            </h2>
            <p className="mt-3">
              Submitting a form simply formats your message and opens WhatsApp (<span className="tabular-nums font-medium">{SITE_INFO.phoneNumber}</span>) so you can review and press <strong>&apos;Send&apos;</strong> yourself. Nothing is shared with us until you choose to send that message inside WhatsApp.
            </p>
          </section>

          <section aria-labelledby="data-use-heading" className="border-b border-brand-border pb-8">
            <h2 id="data-use-heading" className="font-serif text-2xl font-semibold text-brand-dark">
              How We Use Your Contact Details
            </h2>
            <p className="mt-3">
              Any information you voluntarily share with us over WhatsApp, phone, or email (
              <a
                href={SITE_INFO.emailHref}
                className="font-semibold text-brand-red underline underline-offset-4 break-all"
              >
                {SITE_INFO.email}
              </a>
              ) is used strictly to confirm current spice rates, arrange retail or wholesale orders, answer product questions, and coordinate dispatch. We do not sell or rent customer contact details to third parties.
            </p>
          </section>

          <section aria-labelledby="third-party-heading" className="border-b border-brand-border pb-8">
            <h2 id="third-party-heading" className="font-serif text-2xl font-semibold text-brand-dark">
              External Links & Services
            </h2>
            <p className="mt-3">
              Clicking external links on this site—such as WhatsApp or Google Maps directions—opens those third-party services under their own privacy policies and terms.
            </p>
          </section>

          <section aria-labelledby="privacy-contact-heading">
            <h2 id="privacy-contact-heading" className="font-serif text-2xl font-semibold text-brand-dark">
              Contact for Privacy Questions
            </h2>
            <dl className="mt-4 space-y-2 text-sm text-brand-ink-muted">
              <div>
                <dt className="inline font-semibold text-brand-dark">Business: </dt>
                <dd className="inline">{SITE_INFO.brandName}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-brand-dark">Address: </dt>
                <dd className="inline">{SITE_INFO.address}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-brand-dark">Email: </dt>
                <dd className="inline">
                  <a href={SITE_INFO.emailHref} className="text-brand-red underline underline-offset-4 break-all">
                    {SITE_INFO.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-brand-dark">Phone / WhatsApp: </dt>
                <dd className="inline tabular-nums">{SITE_INFO.phoneNumber}</dd>
              </div>
            </dl>
          </section>

          <div className="pt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button to="/" variant="outline">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Button>
            <Button to="/contact" variant="primary">
              Contact {SITE_INFO.brandName}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
