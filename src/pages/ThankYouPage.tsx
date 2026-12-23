import { lazy, Suspense } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';

const MascotScene = lazy(() =>
  import('../components/three/MascotScene').then((m) => ({ default: m.MascotScene }))
);

export function ThankYouPage() {
  const [params] = useSearchParams();
  const refId = params.get('ref');

  return (
    <>
      <SEOHead
        title="Thank You | Review Growth Partners"
        description="Your enquiry has been received by Review Growth Partners."
        path="/thank-you"
      />
      <section className="pt-28 pb-20 max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <div className="h-[300px] sm:h-[360px] max-w-lg mx-auto">
          <Suspense fallback={<div className="w-full h-full" />}>
            <MascotScene pose="celebrate" />
          </Suspense>
        </div>

        <div className="inline-flex items-center gap-2 text-rgp-lime-ink font-semibold text-sm">
          <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          Enquiry Received Successfully
        </div>

        <h1 className="font-hand text-5xl sm:text-7xl text-rgp-primary uppercase leading-none">
          You&apos;re Awesome!
        </h1>

        <p className="text-base text-rgp-subtle max-w-xl mx-auto leading-relaxed">
          Thank you for reaching out to Review Growth Partners. Your enquiry has been accepted by our email provider for delivery to our team, and we will follow up using your preferred contact method.
        </p>

        {refId && (
          <p className="text-xs font-mono font-semibold text-rgp-cyan-ink">Reference ID: {refId}</p>
        )}

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link
            to="/"
            className="btn-rgp-primary px-7 py-3 rounded-full font-bold text-sm transition"
          >
            Back to Home
          </Link>
          <Link
            to="/portfolio"
            className="px-6 py-3 rounded-full border border-rgp-line-strong text-rgp-primary font-semibold text-sm hover:border-rgp-teal-ink transition"
          >
            Explore Concepts
          </Link>
        </div>
      </section>
    </>
  );
}
