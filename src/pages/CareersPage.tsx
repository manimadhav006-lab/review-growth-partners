import { ArrowUpRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { COLLABORATION_AREAS, COMPANY_CONFIG } from '../data/company';

export function CareersPage() {
  return (
    <>
      <SEOHead
        title="Careers | Review Growth Partners"
        description="Explore disciplines Review Growth Partners collaborates with across design, video editing, marketing, and web development."
        path="/careers"
      />
      <section className="pt-32 pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-3 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-rgp-teal-ink">Collaborate With Us</p>
          <h1 className="font-hand text-6xl sm:text-7xl text-rgp-primary uppercase leading-[0.9]">
            Areas We Collaborate In.
          </h1>
          <p className="text-base sm:text-lg text-rgp-subtle leading-relaxed">
            Active vacancy status is currently pending owner confirmation. Below are the creative and technical disciplines we work with — feel free to introduce your portfolio if you&apos;d like to connect for future opportunities.
          </p>
        </div>

        <div className="rounded-2xl bg-rgp-elevated border border-rgp-line px-5 py-3.5 text-xs text-rgp-secondary">
          Note: These listings represent talent disciplines, not confirmed open full-time vacancies.
        </div>

        <div className="space-y-4">
          {COLLABORATION_AREAS.map((area) => (
            <div
              key={area.title}
              className="rounded-3xl bg-rgp-card border border-rgp-line p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-sm dark:shadow-none"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="text-xs text-rgp-subtle">
                  <span className="font-semibold text-rgp-teal-ink">{area.type}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{area.location}</span>
                </div>
                <h2 className="font-display text-xl font-bold text-rgp-primary">{area.title}</h2>
                <p className="text-sm text-rgp-subtle leading-relaxed">{area.summary}</p>
              </div>
              <a
                href={`mailto:${COMPANY_CONFIG.email}?subject=${encodeURIComponent(`Portfolio Introduction: ${area.title}`)}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-rgp-elevated border border-rgp-line-strong text-rgp-primary hover:border-rgp-lime-ink font-semibold text-sm shrink-0 transition"
              >
                Introduce Portfolio
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
