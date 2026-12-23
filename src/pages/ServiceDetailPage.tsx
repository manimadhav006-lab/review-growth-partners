import { lazy, Suspense } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { getServiceBySlug, SERVICES } from '../data/services';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';
import { SEOHead } from '../components/SEOHead';
import { ServiceInteractiveDemo } from '../components/ServiceInteractiveDemo';
import { ProjectCard } from '../components/ProjectCard';
import { FAQAccordion } from '../components/FAQAccordion';
import { NotFoundPage } from './NotFoundPage';
import { useTheme } from '../context/ThemeContext';
import { getAccentTextColor } from '../utils/accent';

const ServiceObjectScene = lazy(() =>
  import('../components/three/ServiceObjectScene').then((m) => ({ default: m.ServiceObjectScene }))
);

export function ServiceDetailPage() {
  const { slug } = useParams();
  const { theme } = useTheme();
  const service = getServiceBySlug(slug);

  if (!service) return <NotFoundPage />;

  const accentText = getAccentTextColor(service.accent, theme);
  const relatedProjects = PORTFOLIO_PROJECTS.filter((p) =>
    service.relatedPortfolioSlugs.includes(p.slug)
  );
  const relatedServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <SEOHead
        title={`${service.title} | Review Growth Partners`}
        description={service.summary}
        path={`/services/${service.slug}`}
      />

      <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-sm text-rgp-subtle hover:text-rgp-primary transition"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          All Services
        </Link>

        {/* Hero with Dedicated 3D Object */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="font-hand text-3xl" style={{ color: accentText }}>
              {service.number}. {service.title}
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-rgp-primary leading-[1.06] text-balance">
              {service.heroHeadline}
            </h1>
            <p className="text-base sm:text-lg text-rgp-subtle leading-relaxed max-w-2xl">
              {service.intro}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to={`/quote?service=${encodeURIComponent(service.slug)}`}
                className="btn-rgp-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm transition"
              >
                Request a Quotation
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-rgp-line-strong text-rgp-primary font-semibold text-sm hover:border-rgp-teal-ink transition"
              >
                Talk to Our Team
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 h-[280px] sm:h-[360px] rounded-3xl bg-rgp-elevated border border-rgp-line overflow-hidden shadow-sm dark:shadow-none">
            <Suspense fallback={<div className="w-full h-full" />}>
              <ServiceObjectScene demoType={service.demoType} accent={service.accent} />
            </Suspense>
          </div>
        </section>

        {/* Problem & Deliverables */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 rounded-3xl bg-rgp-elevated border border-rgp-line p-7 sm:p-8 space-y-4 shadow-sm dark:shadow-none">
            <h2 className="font-hand text-3xl text-rgp-lime-ink">The Challenge</h2>
            <p className="text-rgp-subtle leading-relaxed">{service.problem}</p>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-rgp-card border border-rgp-line p-7 sm:p-8 space-y-5 shadow-sm dark:shadow-none">
            <h2 className="font-display text-2xl font-bold text-rgp-primary">What&apos;s Included</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.deliverables.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-rgp-secondary">
                  <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: accentText }} aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Visual Demonstration */}
        <section className="space-y-4">
          <h2 className="font-hand text-4xl text-rgp-primary uppercase">Try The Interactive Preview</h2>
          <ServiceInteractiveDemo service={service} />
        </section>

        {/* Benefits & Process */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-rgp-primary">Key Benefits</h2>
            <div className="space-y-3">
              {service.benefits.map((b) => (
                <div key={b.title} className="rounded-2xl bg-rgp-elevated border border-rgp-line p-5 shadow-sm dark:shadow-none">
                  <h3 className="font-display font-semibold text-base text-rgp-primary">{b.title}</h3>
                  <p className="text-sm text-rgp-subtle mt-1">{b.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-rgp-primary">How We Deliver It</h2>
            <div className="space-y-3">
              {service.process.map((p, idx) => (
                <div key={p.step} className="rounded-2xl bg-rgp-card border border-rgp-line p-5 flex gap-4 shadow-sm dark:shadow-none">
                  <span className="font-hand text-2xl shrink-0" style={{ color: accentText }}>
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-base text-rgp-primary">{p.step}</h3>
                    <p className="text-sm text-rgp-subtle mt-1">{p.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Portfolio */}
        {relatedProjects.length > 0 && (
          <section className="space-y-6">
            <h2 className="font-hand text-4xl text-rgp-primary uppercase">Related Concept Projects</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedProjects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </section>
        )}

        {/* Service FAQs */}
        <section className="max-w-3xl space-y-5">
          <h2 className="font-display text-2xl font-bold text-rgp-primary">Common Questions</h2>
          <FAQAccordion items={service.faqs} />
        </section>

        {/* Related Services */}
        <section className="space-y-5 pt-6 border-t border-rgp-line">
          <h2 className="font-display text-xl font-bold text-rgp-primary">Explore Other Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedServices.map((rs) => (
              <Link
                key={rs.slug}
                to={`/services/${rs.slug}`}
                className="rounded-2xl bg-rgp-elevated border border-rgp-line hover:border-rgp-lime-ink p-5 transition shadow-sm dark:shadow-none"
              >
                <span className="font-hand text-xl" style={{ color: getAccentTextColor(rs.accent, theme) }}>{rs.number}.</span>
                <p className="font-display font-semibold text-rgp-primary mt-1">{rs.title}</p>
                <p className="text-xs text-rgp-subtle mt-1">{rs.tagline}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
