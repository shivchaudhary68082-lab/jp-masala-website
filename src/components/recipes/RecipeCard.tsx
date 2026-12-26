import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Recipe } from '../../data/recipes';
import { PhotoPlaceholder } from '../ui';

export interface RecipeCardProps {
  recipe: Recipe;
  headingAs?: 'h2' | 'h3';
}

export function RecipeCard({ recipe, headingAs = 'h2' }: RecipeCardProps) {
  const spiceCount = recipe.productSlugs.length;
  const HeadingTag = headingAs;

  return (
    <Link
      to={`/recipes/${recipe.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-brand-border bg-brand-cream-soft transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-dark/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2"
    >
      <div className="border-b border-brand-border bg-brand-dark">
        <PhotoPlaceholder
          label="[REAL DISH PHOTO PLACEHOLDER]"
          caption={recipe.title}
          tone="dark"
          aspectClass="aspect-[4/3]"
          className="rounded-none border-0"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-sans text-xs font-semibold tracking-[0.04em] text-brand-red">
          {recipe.category}
        </p>

        <HeadingTag className="mt-2 font-serif text-xl font-semibold leading-snug text-brand-dark group-hover:text-brand-red transition-colors duration-150">
          {recipe.title}
        </HeadingTag>

        <p className="mt-2 font-sans text-sm leading-relaxed text-brand-ink-muted line-clamp-3">
          {recipe.subtitle}
        </p>

        <div className="mt-auto pt-5">
          <p className="border-t border-brand-border pt-3 font-sans text-xs text-brand-ink-muted tabular-nums">
            <span>Cook {recipe.cookTime}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>{recipe.servings}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>
              {spiceCount} {spiceCount === 1 ? 'spice' : 'spices'}
            </span>
          </p>

          <span className="mt-3 inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-brand-dark group-hover:text-brand-red transition-colors duration-150">
            Cook recipe<span className="sr-only"> — {recipe.title}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
