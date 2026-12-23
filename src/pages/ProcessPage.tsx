import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Rocket } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { PROCESS_STEPS } from '../data/company';
import { useTheme } from '../context/ThemeContext';
import { getAccentTextColor } from '../utils/accent';

export function ProcessPage() {
  const { theme } = useTheme();
  return (
    <>
      <SEOHead
        title="Our Process | Review Growth Partners"
        description="See how Review Growth Partners guides projects from Discovery and Strategy through Creation, Launch, Optimisation, and Growth."
        path="/process"
      />
      <section className="pt-32 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-3 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-rgp-teal-ink">Workflow</p>
          <h1 className="font-hand text-6xl sm:text-7xl text-rgp-primary uppercase leading-[0.9]">
            How The Magic Happens.
          </h1>
          <p className="text-base sm:text-lg text-rgp-subtle">
            Six clear milestones keep every website, brand identity, marketing campaign, and software build predictable and transparent. Specific schedules are confirmed during discovery.
          </p>
        </div>

        <div className="space-y-5">
          {PROCESS_STEPS.map((p) => {
            const accentText = getAccentTextColor(p.color, theme);
            return (
              <div
                key={p.step}
                className="rounded-3xl bg-rgp-elevated border border-rgp-line p-6 sm:p-8 space-y-6 shadow-sm dark:shadow-none"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-hand text-4xl" style={{ color: accentText }}>
                        {p.step}. {p.title.toUpperCase()}
                      </span>
                      <Rocket className="w-4 h-4 text-rgp-subtle" aria-hidden="true" />
                    </div>
                    <p className="text-sm font-medium text-rgp-primary">{p.short}</p>
                  </div>
                  <div className="md:col-span-5 text-sm text-rgp-subtle leading-relaxed">
                    {p.details}
                  </div>
                  <div className="md:col-span-3 space-y-1.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-rgp-subtle mb-1">Outputs</p>
                    {p.deliverables.map((d) => (
                      <p key={d} className="text-xs text-rgp-secondary flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 shrink-0" style={{ color: accentText }} aria-hidden="true" />
                        {d}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-rgp-line text-xs">
                  <div>
                    <p className="font-semibold text-rgp-primary mb-1">What You Supply</p>
                    <p className="text-rgp-subtle leading-relaxed">{p.clientSupplies}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-rgp-primary mb-1">Approval Gate</p>
                    <p className="text-rgp-subtle leading-relaxed">{p.approvalGate}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-rgp-primary mb-1">What Moves Forward</p>
                    <p className="text-rgp-subtle leading-relaxed">{p.movesForward}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-4">
          <Link
            to="/quote"
            className="btn-rgp-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm transition"
          >
            Start Step 01 — Discover
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
