import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { buildRecipeWhatsAppMessage, type Recipe } from '../../data/recipes';
import { buildWhatsAppEnquiryUrl, SITE_INFO } from '../../data/site';

export interface RecipeCardProps {
  recipe: Recipe;
  headingAs?: 'h2' | 'h3';
}

export function RecipeCard({ recipe, headingAs = 'h2' }: RecipeCardProps) {
  const HeadingTag = headingAs;
  const whatsappUrl = buildWhatsAppEnquiryUrl(
    buildRecipeWhatsAppMessage(recipe.title, recipe.whatsappComboLabel)
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-brand-border bg-brand-cream-soft transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-dark/40 hover:shadow-md">
      <Link
        to={`/recipes/${recipe.slug}`}
        className="block p-3 pb-0 focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-[-2px]"
      >
        <div className="w-full overflow-hidden rounded-xl bg-brand-dark aspect-[4/3]">
          <img
            src={recipe.image}
            alt={`${recipe.title} prepared with ${SITE_INFO.brandName} spices`}
            loading="lazy"
            decoding="async"
            className="w-full aspect-[4/3] object-cover rounded-xl transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-sans text-xs font-semibold tracking-[0.04em] text-brand-red">
            {recipe.category}
          </p>
          <p className="font-sans text-xs text-brand-ink-muted tabular-nums">
            <span>Cook {recipe.cookTime}</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span>{recipe.servings}</span>
          </p>
        </div>

        <Link
          to={`/recipes/${recipe.slug}`}
          className="mt-2 block focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2 rounded"
        >
          <HeadingTag className="font-serif text-xl font-semibold leading-snug text-brand-dark group-hover:text-brand-red transition-colors duration-150">
            {recipe.title}
          </HeadingTag>
        </Link>

        <p className="mt-2 font-sans text-sm leading-relaxed text-brand-ink-muted line-clamp-2">
          {recipe.subtitle}
        </p>

        <p className="mt-2 font-sans text-xs font-medium text-brand-dark/75">
          {recipe.positioning}
        </p>

        {/* Shop Spices Used in This Recipe */}
        <div className="mt-4 rounded-xl border border-brand-border bg-brand-cream p-3.5">
          <p className="font-sans text-[11px] font-semibold tracking-[0.05em] text-brand-red uppercase">
            Shop Spices Used in This Recipe
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {recipe.heroSpices.map((spice) => (
              <Link
                key={spice.label}
                to={spice.productSlug ? `/products/${spice.productSlug}` : '/products'}
                className="inline-flex items-center rounded-md border border-brand-border bg-brand-cream-soft px-2.5 py-1 font-sans text-[11px] font-semibold text-brand-dark transition-colors duration-150 hover:border-brand-red hover:text-brand-red focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2"
              >
                {spice.label}
              </Link>
            ))}
          </div>

          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg bg-brand-green px-3 py-2 font-sans text-xs font-semibold text-brand-cream transition-colors duration-150 hover:bg-brand-green-hover focus-visible:outline-2 focus-visible:outline-brand-gold focus-visible:outline-offset-2"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Order These Spices on WhatsApp</span>
            </a>
          ) : null}
        </div>

        <div className="mt-auto pt-4">
          <Link
            to={`/recipes/${recipe.slug}`}
            className="inline-flex min-h-[36px] items-center gap-1.5 font-sans text-sm font-semibold text-brand-dark hover:text-brand-red transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2 rounded"
          >
            View full recipe<span className="sr-only"> — {recipe.title}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
