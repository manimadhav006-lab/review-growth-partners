import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, ImageOff } from 'lucide-react';
import { getProjectBySlug, PORTFOLIO_PROJECTS } from '../data/portfolio';
import { SERVICES } from '../data/services';
import { SEOHead } from '../components/SEOHead';
import { ProjectCard } from '../components/ProjectCard';
import { NotFoundPage } from './NotFoundPage';
import { useTheme } from '../context/ThemeContext';
import { getAccentTextColor } from '../utils/accent';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const { theme } = useTheme();
  const [imgFailed, setImgFailed] = useState(false);
  const project = getProjectBySlug(slug);

  if (!project) return <NotFoundPage />;

  const related = PORTFOLIO_PROJECTS.filter(
    (p) => p.slug !== project.slug && p.serviceSlug === project.serviceSlug
  ).concat(
    PORTFOLIO_PROJECTS.filter((p) => p.slug !== project.slug && p.serviceSlug !== project.serviceSlug)
  ).slice(0, 3);

  const relatedServices = SERVICES.filter((s) => project.relatedServiceSlugs.includes(s.slug));

  return (
    <>
      <SEOHead
        title={`${project.title} | Review Growth Partners`}
        description={project.overview}
        path={`/portfolio/${project.slug}`}
      />
      <article className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Link to="/portfolio" className="inline-flex items-center gap-2 text-sm text-rgp-subtle hover:text-rgp-primary transition">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to All Projects
        </Link>

        <div className="space-y-4 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2 text-sm text-rgp-subtle">
            <Link to={`/services/${project.serviceSlug}`} className="font-semibold text-rgp-teal-ink hover:underline underline-offset-4">
              {project.serviceName}
            </Link>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-rgp-primary leading-tight">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-rgp-subtle">{project.overview}</p>
        </div>

        {project.gallery && project.gallery.length > 1 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {project.gallery.map((item) => (
              <div
                key={item.src}
                className="rounded-3xl overflow-hidden border border-rgp-line bg-[#EEF4FF] p-3 sm:p-5 flex items-center justify-center"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-auto max-h-[640px] object-contain rounded-2xl"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl overflow-hidden border border-rgp-line bg-[#EEF4FF] p-3 sm:p-6">
            <div className="aspect-[4/3] max-h-[580px] mx-auto w-full flex items-center justify-center">
              {!imgFailed ? (
                <img
                  src={project.thumbnail}
                  alt={project.alt}
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-contain rounded-2xl"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-slate-600 bg-[#EFF6FF] rounded-2xl">
                  <ImageOff className="w-10 h-10 opacity-60" aria-hidden="true" />
                  <span className="text-sm">Preview image unavailable</span>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-rgp-elevated border border-rgp-line p-7 space-y-3 shadow-sm dark:shadow-none">
            <h2 className="font-hand text-3xl text-rgp-lime-ink">Business Challenge</h2>
            <p className="text-sm text-rgp-subtle leading-relaxed">{project.challenge}</p>
          </div>
          <div className="rounded-3xl bg-rgp-elevated border border-rgp-line p-7 space-y-3 shadow-sm dark:shadow-none">
            <h2 className="font-hand text-3xl text-rgp-teal-ink">Approach &amp; Structure</h2>
            <p className="text-sm text-rgp-subtle leading-relaxed">{project.strategy}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-3xl bg-rgp-card border border-rgp-line p-7 space-y-4 shadow-sm dark:shadow-none">
            <h3 className="font-display font-bold text-lg text-rgp-primary">Proposed Scope</h3>
            <ul className="space-y-2 text-sm text-rgp-secondary">
              {project.scope.map((s) => (
                <li key={s} className="flex items-start gap-2">
                  <Check className="w-4 h-4 mt-0.5 text-rgp-teal-ink shrink-0" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-rgp-card border border-rgp-line p-7 space-y-4 shadow-sm dark:shadow-none">
            <h3 className="font-display font-bold text-lg text-rgp-primary">Proposed Deliverables</h3>
            <ul className="space-y-2 text-sm text-rgp-secondary">
              {project.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2">
                  <Check className="w-4 h-4 mt-0.5 text-rgp-lime-ink shrink-0" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-rgp-card border border-rgp-line p-7 space-y-4 shadow-sm dark:shadow-none">
            <h3 className="font-display font-bold text-lg text-rgp-primary">Visual Direction</h3>
            <p className="text-sm text-rgp-subtle leading-relaxed">{project.designApproach}</p>
          </div>
        </div>

        {/* Return Links to Matching Services */}
        {relatedServices.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-display text-lg font-bold text-rgp-primary">Related RGP Services</h2>
            <div className="flex flex-wrap gap-3">
              {relatedServices.map((svc) => (
                <Link
                  key={svc.slug}
                  to={`/services/${svc.slug}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-rgp-elevated border border-rgp-line hover:border-rgp-teal-ink text-sm font-semibold text-rgp-primary transition"
                >
                  <span style={{ color: getAccentTextColor(svc.accent, theme) }}>{svc.number}.</span>
                  {svc.title}
                  <ArrowUpRight className="w-3.5 h-3.5 text-rgp-subtle" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="rounded-2xl bg-rgp-alt border border-rgp-line px-6 py-4 text-xs text-rgp-subtle">
          {project.note}
        </div>

        <div className="rounded-3xl bg-rgp-elevated border border-rgp-line p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm dark:shadow-none">
          <div>
            <h2 className="font-hand text-3xl sm:text-4xl text-rgp-primary">Want something like this for your business?</h2>
            <p className="text-sm text-rgp-subtle mt-1">Share your goals and we&apos;ll help scope a tailored plan.</p>
          </div>
          <Link
            to={`/quote?service=${encodeURIComponent(project.serviceSlug)}`}
            className="btn-rgp-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm shrink-0 transition"
          >
            Start a Project
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <section className="space-y-6 pt-6 border-t border-rgp-line">
          <h2 className="font-hand text-4xl text-rgp-primary uppercase">More Concept Examples</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
