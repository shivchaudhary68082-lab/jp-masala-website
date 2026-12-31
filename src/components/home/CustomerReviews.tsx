import { BadgeCheck, ExternalLink, Quote } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../../data/reviews';
import { SITE_INFO } from '../../data/site';
import { Button } from '../ui';

export function CustomerReviews() {
  return (
    <div>
      <div className="scroll-heading flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-3xl">
          <p className="font-sans text-[13px] font-semibold tracking-[0.04em] text-brand-red">
            Verified Google Reviews
          </p>
          <h2
            id="customer-reviews-heading"
            className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.12] tracking-[-0.015em] text-brand-dark text-balance"
          >
            What Our Customers Say • <span lang="gu">ગ્રાહકોનો વિશ્વાસ</span>
          </h2>
          <p className="mt-4 max-w-[62ch] font-sans text-sm sm:text-base leading-[1.65] text-brand-ink-muted">
            Real feedback shared by home kitchens and wholesale buyers on our {SITE_INFO.brandName} Google Business Profile.
          </p>
        </div>
      </div>

      {/* Mobile: smooth horizontal swipe; Tablet: 2-col grid; Desktop: balanced 3 + 2 grid */}
      <div
        className="mt-10 flex gap-4 overflow-x-auto pb-3 -mx-4 px-4 snap-x snap-mandatory md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-2 lg:grid-cols-6 lg:gap-6"
        aria-label="Verified Google customer reviews"
      >
        {CUSTOMER_REVIEWS.map((review, index) => (
          <article
            key={review.id}
            className={[
              'flex w-[84vw] max-w-[300px] shrink-0 snap-center flex-col rounded-xl border border-brand-border bg-brand-cream-soft p-5 sm:p-6 md:w-auto md:max-w-none md:shrink',
              index < 3 ? 'lg:col-span-2' : 'lg:col-span-3',
            ].join(' ')}
          >
            <div className="flex items-start justify-between gap-3">
              <Quote className="h-5 w-5 text-brand-red/75 shrink-0" aria-hidden="true" />
              <span className="inline-flex items-center gap-1 font-sans text-[11px] font-semibold tracking-[0.02em] text-brand-green text-right">
                <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {review.source}
              </span>
            </div>

            <blockquote className="mt-4 flex-1 font-sans text-[15px] leading-[1.68] text-brand-dark">
              “{review.quote}”
            </blockquote>

            <div className="mt-5 border-t border-brand-border pt-4 space-y-1 font-sans">
              <p className="text-sm font-semibold text-brand-dark">{review.customerName}</p>
              <p className="text-xs text-brand-ink-muted">{review.productTried}</p>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-3 text-center font-sans text-xs text-brand-ink-muted md:hidden">
        Swipe left or right to read all {CUSTOMER_REVIEWS.length} reviews
      </p>

      <div className="mt-8 flex justify-center md:justify-start">
        <Button
          href={SITE_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          size="lg"
          className="w-full sm:w-auto"
        >
          See Verified Reviews on Google Maps
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
