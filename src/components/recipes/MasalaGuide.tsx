import { type FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Search, Sparkles } from 'lucide-react';
import {
  matchDishToSpices,
  type MasalaGuideEntry,
  QUICK_SELECT_DISHES,
} from '../../data/masalaGuide';
import { getProductBySlug, type Product } from '../../data/products';
import { buildWhatsAppEnquiryUrl, SITE_INFO } from '../../data/site';
import { Button } from '../ui';

export function MasalaGuide() {
  const [query, setQuery] = useState('');
  const [submittedDish, setSubmittedDish] = useState('');
  const [result, setResult] = useState<MasalaGuideEntry | null>(null);

  const runRecommendation = (dishText: string) => {
    const trimmed = dishText.trim();
    if (!trimmed) {
      setResult(null);
      setSubmittedDish('');
      return;
    }
    setQuery(trimmed);
    setSubmittedDish(trimmed);
    setResult(matchDishToSpices(trimmed));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runRecommendation(query);
  };

  const recommendedProducts: Product[] = result
    ? result.productSlugs
        .map((slug) => getProductBySlug(slug))
        .filter((product): product is Product => Boolean(product))
    : [];

  const whatsappUrl = result
    ? buildWhatsAppEnquiryUrl(
        [
          `Hello ${SITE_INFO.brandName},`,
          '',
          `I am making ${submittedDish || result.dishName} and want to order these recommended pure spices:`,
          ...recommendedProducts.map((product) => `- ${product.name}`),
          '',
          "Please share today's retail / 5kg+ wholesale mill rate.",
        ].join('\n')
      )
    : null;

  return (
    <div className="mt-8 rounded-2xl border border-brand-gold/30 bg-[radial-gradient(ellipse_at_top_right,rgba(215,166,56,0.12)_0%,rgba(255,255,255,0.03)_42%,rgba(18,11,8,0.45)_100%)] p-5 sm:p-7 lg:p-8">
      <div className="max-w-3xl">
        <p className="inline-flex items-center gap-1.5 font-sans text-[12px] font-semibold tracking-[0.06em] text-brand-gold">
          <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          SMART MASALA GUIDE
        </p>
        <h2 className="mt-2 font-serif text-2xl sm:text-3xl lg:text-[2.15rem] font-bold leading-[1.15] text-brand-cream text-balance">
          Your Dish, The Right {SITE_INFO.brandName}
        </h2>
        <p className="mt-2.5 max-w-[62ch] font-sans text-sm sm:text-base leading-[1.6] text-brand-cream-muted">
          Type any Gujarati or Indian dish below to get instant spice recommendations from our 9 pure spices.
        </p>
      </div>

      {/* Interactive Dish Search Form */}
      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <label htmlFor="masala-guide-input" className="sr-only">
            Type a dish name
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-ink-muted"
            aria-hidden="true"
          />
          <input
            id="masala-guide-input"
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Type a dish name... (e.g., Khichdi, Dal, Chai, Pav Bhaji)"
            className="block min-h-[48px] w-full rounded-lg border border-brand-cream/25 bg-brand-cream pl-10 pr-4 py-2.5 font-sans text-base text-brand-dark placeholder:text-brand-ink-muted/80 focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/40"
          />
        </div>

        <Button
          type="submit"
          variant="gold"
          size="lg"
          className="w-full sm:w-auto shrink-0 whitespace-nowrap"
        >
          Get Spice Recommendation
        </Button>
      </form>

      {/* 6 Quick-Select Dish Pills */}
      <div className="mt-4">
        <p className="font-sans text-xs font-medium text-brand-cream-muted mb-2.5">
          Quick-select dishes:
        </p>
        <div
          role="group"
          aria-label="Quick-select popular dishes"
          className="flex flex-wrap gap-2"
        >
          {QUICK_SELECT_DISHES.map((dish) => {
            const isSelected = submittedDish.toLowerCase() === dish.toLowerCase();
            return (
              <button
                key={dish}
                type="button"
                aria-pressed={isSelected}
                onClick={() => runRecommendation(dish)}
                className={[
                  'inline-flex min-h-[40px] items-center justify-center rounded-full border px-4 py-1.5 font-sans text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98]',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold',
                  isSelected
                    ? 'bg-brand-gold text-brand-dark border-brand-gold'
                    : 'bg-white/[0.06] text-brand-cream border-brand-border-dark hover:border-brand-gold/70 hover:text-brand-gold',
                ].join(' ')}
              >
                {dish}
              </button>
            );
          })}
        </div>
      </div>

      {/* Instant Recommendation Card */}
      {result ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-xl border border-brand-gold/45 bg-brand-cream p-5 sm:p-6 text-brand-dark shadow-md"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="font-sans text-xs font-semibold tracking-[0.04em] text-brand-red">
                {result.isFallback ? 'Daily Gujarati Essentials' : 'Instant Recommendation'}
              </p>
              <h3 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-brand-dark">
                {result.isFallback
                  ? `Best ${SITE_INFO.brandName} staples for “${submittedDish}”`
                  : result.dishName}
              </h3>
              {result.isFallback ? (
                <p className="mt-1.5 font-sans text-sm text-brand-ink-muted">
                  We did not find an exact dish match for “{submittedDish}”, so here are our everyday essentials used across most Indian kitchens.
                </p>
              ) : null}
            </div>

            {whatsappUrl ? (
              <Button
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="md"
                className="w-full sm:w-auto shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Order These Spices on WhatsApp
              </Button>
            ) : null}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {recommendedProducts.map((product) => (
              <Link
                key={product.slug}
                to={`/products/${product.slug}`}
                className="group flex flex-col justify-between rounded-lg border border-brand-border bg-brand-cream-soft p-3.5 transition-[border-color,transform] duration-150 hover:border-brand-red hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
              >
                <div>
                  <p className="font-sans text-[11px] font-semibold text-brand-red">
                    {product.category}
                  </p>
                  <p className="mt-1 font-serif text-base font-semibold leading-snug text-brand-dark group-hover:text-brand-red transition-colors duration-150">
                    {product.name}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 font-sans text-xs font-semibold text-brand-dark group-hover:text-brand-red">
                  View spice
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <p className="mt-4 border-t border-brand-border pt-3.5 font-sans text-sm leading-relaxed text-brand-dark/90">
            <strong className="text-brand-dark">Cooking tip:</strong> {result.tip}
          </p>
        </div>
      ) : null}
    </div>
  );
}
