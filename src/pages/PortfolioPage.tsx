import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { ProjectCard } from '../components/ProjectCard';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';

export function PortfolioPage() {

  return (
    <>
      <SEOHead
        title="Work We're Proud Of | Review Growth Partners"
        description="Explore original Concept Project and Demonstration examples from Review Growth Partners."
        path="/portfolio"
      />
      <section className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="space-y-3 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-rgp-teal-ink">
            Concept Project &amp; Demonstration Showcase
          </p>
          <h1 className="font-hand text-5xl sm:text-7xl text-rgp-primary uppercase leading-[0.92]">
            Work We&apos;re Proud Of
          </h1>
          <p className="text-base text-rgp-subtle leading-relaxed">
            Every entry below is an original <strong>Concept Project</strong> or <strong>Demonstration</strong> showing how Review Growth Partners structures digital marketing, social media, paid ads, branding, websites, CRM software, SEO, and video editing. No fabricated clients, testimonials, or results.
          </p>
        </div>

        {/* All Projects */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-rgp-line pb-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-rgp-primary">All Projects</h2>
              <p className="text-sm text-rgp-subtle mt-1">
                Showing all {PORTFOLIO_PROJECTS.length} Concept Project &amp; Demonstration examples.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PORTFOLIO_PROJECTS.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-rgp-elevated border border-rgp-line p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm dark:shadow-none">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold text-rgp-primary">Ready to build yours?</h2>
            <p className="text-sm text-rgp-subtle">Share your goals and we&apos;ll scope a tailored plan for your business.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/quote"
              className="btn-rgp-primary inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition"
            >
              Start a Project
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-rgp-line-strong text-rgp-primary font-semibold text-sm hover:border-rgp-teal-ink transition"
            >
              Talk to Our Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
