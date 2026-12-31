import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, MessageCircle } from 'lucide-react';
import { ProductCard } from '../components/products/ProductCard';
import { Button, Heading, Section } from '../components/ui';
import { getProductBySlug, type Product } from '../data/products';
import { buildRecipeWhatsAppMessage, getRecipeBySlug } from '../data/recipes';
import { buildWhatsAppEnquiryUrl, SITE_INFO } from '../data/site';
import {
  buildBreadcrumbSchema,
  buildRecipeSchema,
  setJsonLdSchemas,
  updatePageSeo,
} from '../utils/seo';
import { NotFoundPage } from './NotFoundPage';

export function RecipeDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const recipe = slug ? getRecipeBySlug(slug) : undefined;
  const [checkedItems, setCheckedItems] = useState<Set<number>>(() => new Set());

  useEffect(() => {
    setCheckedItems(new Set());

    if (!recipe) {
      updatePageSeo({
        title: `Recipe Not Found — ${SITE_INFO.brandName}`,
        description: `The requested recipe could not be found on ${SITE_INFO.brandName}.`,
        path: `/recipes/${slug}`,
      });
      return;
    }

    updatePageSeo({
      title: `${recipe.title} — ${SITE_INFO.brandName} Recipes`,
      description: recipe.description,
      path: `/recipes/${recipe.slug}`,
      type: 'article',
      image: recipe.image,
    });

    return setJsonLdSchemas([
      { id: 'recipe', schema: buildRecipeSchema(recipe) },
      {
        id: 'breadcrumb',
        schema: buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Recipes', path: '/recipes' },
          { name: recipe.title, path: `/recipes/${recipe.slug}` },
        ]),
      },
    ]);
  }, [recipe, slug]);

  if (!recipe) {
    return <NotFoundPage />;
  }

  const resolvedSpices: Product[] = recipe.productSlugs
    .map((productSlug) => getProductBySlug(productSlug))
    .filter((product): product is Product => Boolean(product));

  const whatsappUrl = buildWhatsAppEnquiryUrl(
    buildRecipeWhatsAppMessage(recipe.title, recipe.whatsappComboLabel)
  );

  const toggleIngredient = (index: number) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <>
      {/* Recipe Overview Band */}
      <Section surface="cream" spacing="compact" className="pb-12 sm:pb-16" bordered>
        <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8">
          <Link
            to="/recipes"
            className="inline-flex min-h-[44px] items-center gap-2 font-sans text-sm font-semibold text-brand-ink-muted hover:text-brand-red transition-colors duration-150"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Recipes
          </Link>
        </nav>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <div className="w-full overflow-hidden rounded-xl border border-brand-border bg-brand-dark aspect-[4/3]">
              <img
                src={recipe.image}
                alt={`${recipe.title} prepared with ${SITE_INFO.brandName} spices`}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover rounded-xl"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="font-sans text-[13px] font-semibold tracking-[0.04em] text-brand-red">
              {recipe.category}
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.12] text-brand-dark text-balance">
              {recipe.title}
            </h1>
            <p className="mt-2 font-sans text-xs font-semibold tracking-[0.03em] text-brand-green">
              {recipe.positioning}
            </p>
            <p className="mt-4 max-w-[58ch] font-sans text-base leading-[1.65] text-brand-ink-muted">
              {recipe.description}
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-brand-border py-5 sm:grid-cols-4 font-sans text-sm tabular-nums">
              <div>
                <dt className="text-xs font-medium text-brand-ink-muted">Prep</dt>
                <dd className="mt-1 font-semibold text-brand-dark">{recipe.prepTime}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-brand-ink-muted">Cook</dt>
                <dd className="mt-1 font-semibold text-brand-dark">{recipe.cookTime}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-brand-ink-muted">Servings</dt>
                <dd className="mt-1 font-semibold text-brand-dark">{recipe.servings}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-brand-ink-muted">Level</dt>
                <dd className="mt-1 font-semibold text-brand-dark">{recipe.difficulty}</dd>
              </div>
            </dl>

            {/* Shop Spices Used in This Recipe */}
            <div className="mt-6 rounded-xl border border-brand-border bg-brand-cream-soft p-4 sm:p-5">
              <p className="font-sans text-xs font-semibold tracking-[0.05em] text-brand-red uppercase">
                Shop Spices Used in This Recipe
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {recipe.heroSpices.map((spice) => (
                  <Link
                    key={spice.label}
                    to={spice.productSlug ? `/products/${spice.productSlug}` : '/products'}
                    className="inline-flex items-center rounded-md border border-brand-border bg-brand-cream px-3 py-1.5 font-sans text-xs font-semibold text-brand-dark transition-colors duration-150 hover:border-brand-red hover:text-brand-red focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2"
                  >
                    {spice.label}
                  </Link>
                ))}
              </div>

              <div className="mt-4">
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
                    Order These Spices on WhatsApp
                  </Button>
                ) : (
                  <Button to="/contact" variant="whatsapp" size="lg" fullWidth className="sm:w-auto">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    Enquire About These Spices
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Ingredients Checklist & Method */}
      <Section surface="soft" spacing="default" bordered>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Ingredients Checklist */}
          <div className="lg:col-span-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-brand-dark">
              Ingredients
            </h2>
            <p className="mt-2 font-sans text-xs text-brand-ink-muted">
              Tap an ingredient to check it off while cooking.
            </p>

            <ul className="mt-6 divide-y divide-brand-border border-y border-brand-border">
              {recipe.ingredients.map((item, index) => {
                const isChecked = checkedItems.has(index);
                return (
                  <li key={`${item}-${index}`}>
                    <button
                      type="button"
                      aria-pressed={isChecked}
                      onClick={() => toggleIngredient(index)}
                      className="flex min-h-[48px] w-full items-start gap-3 py-3 text-left font-sans text-sm leading-relaxed cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-[-2px]"
                    >
                      <span
                        aria-hidden="true"
                        className={[
                          'mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors duration-150',
                          isChecked
                            ? 'bg-brand-green border-brand-green text-brand-cream'
                            : 'bg-brand-cream border-brand-dark/35',
                        ].join(' ')}
                      >
                        {isChecked ? <Check className="h-3.5 w-3.5" /> : null}
                      </span>
                      <span className={isChecked ? 'line-through text-brand-ink-muted' : 'text-brand-dark'}>
                        {item}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Numbered Cooking Steps */}
          <div className="lg:col-span-7">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-brand-dark">
              Cooking Steps
            </h2>

            <ol className="mt-6 space-y-6">
              {recipe.steps.map((step, index) => (
                <li
                  key={index}
                  className="flex gap-4 border-b border-brand-border pb-6 last:border-b-0 last:pb-0"
                >
                  <span className="font-serif text-2xl font-bold leading-none text-brand-red tabular-nums shrink-0 w-8">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="font-sans text-base leading-[1.7] text-brand-dark/90">
                    {step}
                  </p>
                </li>
              ))}
            </ol>

            {/* Cooking Tip */}
            <div className="mt-8 rounded-lg border border-brand-border bg-brand-cream p-5 sm:p-6">
              <p className="font-sans text-xs font-semibold tracking-[0.04em] text-brand-red">
                Cooking tip
              </p>
              <p className="mt-2 font-sans text-sm leading-relaxed text-brand-dark">
                {recipe.tips}
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* JP Masala Jalotra Spices Used in This Dish */}
      <Section surface="cream" spacing="default" aria-labelledby="spices-used-heading">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Heading
            as="h2"
            eyebrow={`Direct from ${SITE_INFO.brandName}`}
            subtitle="Pure spices referenced in this recipe, linked straight to their detail pages and fresh mill rates."
          >
            <span id="spices-used-heading">{SITE_INFO.brandName} Spices Used in This Dish</span>
          </Heading>

          {whatsappUrl ? (
            <Button
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              className="w-full sm:w-auto shrink-0"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Order These Spices on WhatsApp
            </Button>
          ) : (
            <Button to="/contact" variant="whatsapp" className="w-full sm:w-auto shrink-0">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Order All Spices
            </Button>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {resolvedSpices.map((product) => (
            <ProductCard key={product.slug} product={product} headingAs="h3" />
          ))}
        </div>
      </Section>
    </>
  );
}
