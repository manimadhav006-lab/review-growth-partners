import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';

export function NotFoundPage() {
  return (
    <>
      <SEOHead title="Page Not Found | Review Growth Partners" description="This page could not be found." />
      <section className="pt-36 pb-24 max-w-2xl mx-auto px-4 text-center space-y-6">
        <p className="font-hand text-8xl sm:text-9xl text-rgp-lime-ink leading-none">404</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-rgp-primary">
          Looks like this page wandered off.
        </h1>
        <p className="text-rgp-subtle">
          Head back to our homepage or explore our services, portfolio concepts, or contact page.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link
            to="/"
            className="btn-rgp-primary px-7 py-3 rounded-full font-bold text-sm transition"
          >
            Back Home
          </Link>
          <Link
            to="/services"
            className="px-6 py-3 rounded-full border border-rgp-line-strong text-rgp-primary font-semibold text-sm hover:border-rgp-teal-ink transition"
          >
            View Services
          </Link>
        </div>
      </section>
    </>
  );
}
