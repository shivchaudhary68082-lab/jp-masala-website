import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { Button, Heading, Section } from '../components/ui';
import { SITE_INFO } from '../data/site';
import { updatePageSeo } from '../utils/seo';

export function NotFoundPage() {
  const { pathname } = useLocation();

  useEffect(() => {
    updatePageSeo({
      title: `404 Not Found — ${SITE_INFO.brandName}`,
      description: `The requested page could not be found on ${SITE_INFO.brandName}.`,
    });
  }, []);

  return (
    <Section surface="cream" spacing="spacious">
      <div className="max-w-2xl">
        <Heading
          as="h1"
          size="display"
          eyebrow="Page not found"
          subtitle={
            <>
              No {SITE_INFO.brandName} page exists at <span className="font-mono text-sm text-brand-dark">{pathname}</span>. Check the address or return home to continue exploring.
            </>
          }
        >
          404 — Route Not Found
        </Heading>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button to="/" variant="primary" size="lg">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to Home
          </Button>
          <Button to="/products" variant="outline" size="lg">
            Browse Products
          </Button>
        </div>
      </div>
    </Section>
  );
}
