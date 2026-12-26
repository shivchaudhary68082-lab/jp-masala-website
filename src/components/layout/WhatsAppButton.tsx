import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import {
  buildWhatsAppEnquiryUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  SITE_INFO,
} from '../../data/site';

export function WhatsAppButton() {
  const whatsappUrl = buildWhatsAppEnquiryUrl(DEFAULT_WHATSAPP_MESSAGE);

  const sharedClasses =
    'fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex h-12 min-w-[48px] items-center justify-center gap-2 rounded-full sm:rounded-md bg-brand-green px-3.5 sm:px-4 text-brand-cream border border-brand-cream/25 shadow-lg transition-[background-color,transform,box-shadow] duration-150 ease-out hover:bg-brand-green-hover hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold';

  if (whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Enquire with ${SITE_INFO.brandName} on WhatsApp`}
        className={sharedClasses}
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline font-sans text-sm font-semibold whitespace-nowrap">
          WhatsApp
        </span>
      </a>
    );
  }

  return (
    <Link
      to="/contact"
      aria-label={`Contact ${SITE_INFO.brandName}`}
      className={sharedClasses}
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline font-sans text-sm font-semibold whitespace-nowrap">
        Contact
      </span>
    </Link>
  );
}
