import { Link } from 'react-router-dom';
import {
  buildWhatsAppEnquiryUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  FOOTER_NAV_ROUTES,
  SITE_INFO,
} from '../../data/site';

export function Footer() {
  const whatsappUrl = buildWhatsAppEnquiryUrl(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <footer className="bg-brand-dark text-brand-cream border-t border-brand-border-dark">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-28 sm:px-6 sm:pb-20 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-serif text-2xl font-bold text-brand-cream">{SITE_INFO.brandName}</p>
            <p lang="gu" className="mt-1 font-sans text-xs font-medium text-brand-gold/90">
              {SITE_INFO.brandNameGu}
            </p>
            <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-brand-cream-muted">
              {SITE_INFO.categoryLabel}. {SITE_INFO.address}
            </p>
            <p
              lang="gu"
              className="mt-1.5 max-w-md font-sans text-xs leading-relaxed text-brand-cream-muted/85"
            >
              {SITE_INFO.addressGujarati}
            </p>

            <dl className="mt-6 space-y-2.5 font-sans text-sm text-brand-cream-muted">
              <div className="flex flex-col sm:flex-row sm:gap-2">
                <dt className="font-medium text-brand-cream shrink-0">Hours:</dt>
                <dd>{SITE_INFO.businessHours}</dd>
              </div>

              <div className="flex flex-col sm:flex-row sm:gap-2">
                <dt className="font-medium text-brand-cream shrink-0">Phone / WhatsApp:</dt>
                <dd className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {SITE_INFO.phoneHref ? (
                    <a
                      href={SITE_INFO.phoneHref}
                      className="text-brand-gold hover:underline underline-offset-4 transition-colors duration-150 tabular-nums"
                    >
                      {SITE_INFO.phoneNumber}
                    </a>
                  ) : (
                    <span className="tabular-nums">{SITE_INFO.phoneNumber}</span>
                  )}
                  {whatsappUrl ? (
                    <>
                      <span aria-hidden="true" className="text-brand-cream-muted/60">·</span>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-cream hover:text-brand-gold hover:underline underline-offset-4 transition-colors duration-150"
                      >
                        Chat on WhatsApp
                      </a>
                    </>
                  ) : null}
                </dd>
              </div>

              <div className="flex flex-col sm:flex-row sm:gap-2">
                <dt className="font-medium text-brand-cream shrink-0">Email:</dt>
                <dd>
                  <a
                    href={SITE_INFO.emailHref}
                    className="text-brand-cream hover:text-brand-gold hover:underline underline-offset-4 transition-colors duration-150 break-all"
                  >
                    {SITE_INFO.email}
                  </a>
                </dd>
              </div>

              {SITE_INFO.fssaiNumber ? (
                <div className="flex flex-col sm:flex-row sm:gap-2">
                  <dt className="font-medium text-brand-cream shrink-0">FSSAI:</dt>
                  <dd className="font-mono text-xs pt-0.5">{SITE_INFO.fssaiNumber}</dd>
                </div>
              ) : null}
            </dl>
          </div>

          <div className="md:col-span-6 md:pl-8">
            <p className="font-sans text-sm font-semibold text-brand-gold mb-4">Quick Links</p>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3">
              {FOOTER_NAV_ROUTES.map((route) => (
                <Link
                  key={route.path}
                  to={route.testPath}
                  className="inline-flex min-h-[44px] items-center font-sans text-sm text-brand-cream-muted hover:text-brand-gold transition-colors duration-150"
                >
                  {route.label}
                </Link>
              ))}
            </nav>

            <div className="mt-6">
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-brand-gold hover:underline underline-offset-4 transition-colors duration-150"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-brand-border-dark pt-6">
          <p className="font-sans text-xs font-semibold text-brand-gold">
            Areas We Serve • <span lang="gu">અમે સેવા આપીએ છીએ તે વિસ્તારો</span>
          </p>
          <p className="mt-2 font-sans text-xs leading-relaxed text-brand-cream-muted">
            Jalotra, Palanpur, Vadgam, Ambaji, Danta, Chhapi, Kheralu, Satlasana, Chitrasani, Gola, Malan, Vansol, Ghodiyal, Virampur &amp; nearby Banaskantha villages (NH58).
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-brand-border-dark pt-6 font-sans text-xs text-brand-cream-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_INFO.brandName} · {SITE_INFO.locationShort}</p>
          <p>
            <Link to="/privacy" className="hover:text-brand-gold underline underline-offset-4 transition-colors duration-150">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
