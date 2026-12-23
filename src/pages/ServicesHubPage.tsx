import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { ServiceCard } from '../components/ServiceCard';
import { HandUnderline } from '../components/HandDrawnEffects';
import { SERVICES } from '../data/services';

export function ServicesHubPage() {
  return (
    <>
      <SEOHead
        title="Services | Review Growth Partners"
        description="Explore all 8 digital marketing, social media, performance ads, branding, website development, software, SEO, and video editing services at Review Growth Partners."
        path="/services"
      />
      <section className="pt-32 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-rgp-teal-ink">Our Capabilities</p>
          <h1 className="font-hand text-6xl sm:text-7xl text-rgp-primary uppercase leading-[0.9]">
            Everything You Need To{' '}
            <span className="relative inline-block text-rgp-lime-ink">
              Grow Online.
              <HandUnderline className="absolute -bottom-2 left-0 w-full h-4 text-[#2563EB]" />
            </span>
          </h1>
          <p className="text-base sm:text-lg text-rgp-subtle leading-relaxed">
            Strategy, creative production, paid campaigns, websites, SEO, and custom software built under one roof so every digital touchpoint works together.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((svc) => (
            <ServiceCard key={svc.slug} service={svc} />
          ))}
        </div>

        <div className="rounded-3xl bg-rgp-elevated border border-rgp-line p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm dark:shadow-none">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-bold text-rgp-primary">Not sure which service fits first?</h2>
            <p className="text-sm text-rgp-subtle">Tell us your business goal and we&apos;ll help identify a practical starting scope.</p>
          </div>
          <Link
            to="/quote"
            className="btn-rgp-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm transition shrink-0"
          >
            Start a project
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
