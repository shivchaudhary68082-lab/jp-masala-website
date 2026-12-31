import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { MasalaGuide } from '../components/recipes/MasalaGuide';
import { RecipeCard } from '../components/recipes/RecipeCard';
import { Heading, Section } from '../components/ui';
import { getRecipeCategories, RECIPES } from '../data/recipes';
import { SITE_INFO } from '../data/site';
import {
  buildBreadcrumbSchema,
  buildRecipesGraphSchema,
  setJsonLdSchemas,
  updatePageSeo,
} from '../utils/seo';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ALL_CATEGORY = 'All';

export function RecipesPage() {
  const [activeCategory, setActiveCategory] = useState<string>(ALL_CATEGORY);
  const pageRef = useRef<HTMLDivElement>(null);

  const categories = useMemo(() => {
    return [ALL_CATEGORY, ...getRecipeCategories(RECIPES)];
  }, []);

  const filteredRecipes = useMemo(() => {
    if (activeCategory === ALL_CATEGORY) {
      return RECIPES;
    }
    return RECIPES.filter((recipe) => recipe.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    updatePageSeo({
      title: `Gujarati Recipes — ${SITE_INFO.brandName} | Jalotra`,
      description: `Cook Kathiyawadi Sev Tameta, Gujarati Shahi Undhiyu, NH58 Dhaba-Style Dal Tadka, Rajwadi Kadak Masala Chai, and Lasaniya Bateta with pure ${SITE_INFO.brandName} spices.`,
      path: '/recipes',
    });

    return setJsonLdSchemas([
      { id: 'recipes-graph', schema: buildRecipesGraphSchema(RECIPES) },
      {
        id: 'breadcrumb',
        schema: buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Recipes', path: '/recipes' },
        ]),
      },
    ]);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
        gsap.from('.recipes-heading', {
          y: 18,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      });

      mm.add('(prefers-reduced-motion: no-preference) and (max-width: 767px)', () => {
        gsap.from('.recipes-heading', {
          y: 10,
          opacity: 0,
          duration: 0.4,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      });

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  useGSAP(
    () => {
      if (filteredRecipes.length === 0) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
        gsap.from('.recipe-grid-item', {
          y: 18,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          overwrite: 'auto',
        });
      });

      mm.add('(prefers-reduced-motion: no-preference) and (max-width: 767px)', () => {
        gsap.from('.recipe-grid-item', {
          y: 10,
          opacity: 0,
          duration: 0.35,
          stagger: 0.04,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          overwrite: 'auto',
        });
      });

      const rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      return () => {
        window.cancelAnimationFrame(rafId);
        mm.revert();
      };
    },
    { scope: pageRef, dependencies: [activeCategory, filteredRecipes.length], revertOnUpdate: true }
  );

  return (
    <div ref={pageRef}>
      <Section surface="dark" spacing="compact" bordered>
        <div className="recipes-heading max-w-3xl">
          <Heading
            as="h1"
            tone="light"
            eyebrow="Kitchen Journal"
            subtitle={`Five authentic Gujarati dishes prepared with pure ${SITE_INFO.brandName} spices—from Kathiyawadi classics and winter Undhiyu to NH58 dhaba dal tadka and Rajwadi kadak chai.`}
          >
            Recipes
          </Heading>
        </div>

        <MasalaGuide />
      </Section>

      <Section surface="cream" spacing="default">
        <div className="flex flex-col gap-4 border-b border-brand-border pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter recipes by category"
            className="flex flex-wrap items-center gap-2.5"
          >
            {categories.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={[
                    'inline-flex min-h-[44px] md:min-h-[40px] items-center justify-center rounded-md border px-4 py-2 font-sans text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150',
                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold',
                    isActive
                      ? 'bg-brand-red text-brand-cream border-brand-red ring-1 ring-inset ring-brand-gold/60'
                      : 'bg-brand-cream-soft text-brand-dark border-brand-border hover:border-brand-red hover:text-brand-red',
                  ].join(' ')}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="font-sans text-sm text-brand-ink-muted tabular-nums whitespace-nowrap shrink-0">
            {filteredRecipes.length} {filteredRecipes.length === 1 ? 'recipe' : 'recipes'}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filteredRecipes.map((recipe) => (
            <div key={recipe.slug} className="recipe-grid-item h-full">
              <RecipeCard recipe={recipe} />
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
