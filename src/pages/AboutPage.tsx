import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { COMPANY_CONFIG, WHY_CHOOSE_ITEMS } from '../data/company';
import { useTheme } from '../context/ThemeContext';
import { getAccentTextColor } from '../utils/accent';

const MascotScene = lazy(() =>
  import('../components/three/MascotScene').then((m) => ({ default: m.MascotScene }))
);

export function AboutPage() {
  const { theme } = useTheme();
  return (
    <>
      <SEOHead
        title="About Us | Review Growth Partners"
        description="Learn how Review Growth Partners blends creativity, digital marketing, web engineering, and custom software to help growing businesses."
        path="/about"
      />
      <section className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-rgp-teal-ink">About RGP</p>
            <h1 className="font-hand text-5xl sm:text-7xl text-rgp-primary uppercase leading-[0.9]">
              Creative Minds. Smart Technology. Real Growth.
            </h1>
            <p className="text-base sm:text-lg text-rgp-secondary leading-relaxed">
              {COMPANY_CONFIG.description}
            </p>
            <p className="text-base text-rgp-subtle leading-relaxed">
              Too many businesses end up juggling separate vendors for branding, ads, and their website. We bring brand design, social media, performance advertising, SEO, video production, and software engineering under one coordinated roof.
            </p>
            <Link
              to="/quote"
              className="btn-rgp-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm transition"
            >
              Start a Conversation
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-5 h-[360px] rounded-3xl bg-rgp-elevated border border-rgp-line overflow-hidden shadow-sm dark:shadow-none">
            <Suspense fallback={<div className="w-full h-full" />}>
              <MascotScene pose="about" />
            </Suspense>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="font-hand text-4xl sm:text-5xl text-rgp-primary uppercase">How We Work</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div key={item.number} className="rounded-3xl bg-rgp-card border border-rgp-line p-6 space-y-3 shadow-sm dark:shadow-none">
                <span className="font-hand text-3xl" style={{ color: getAccentTextColor(item.accent, theme) }}>{item.number}.</span>
                <h3 className="font-display font-bold text-lg text-rgp-primary">{item.title}</h3>
                <p className="text-sm text-rgp-subtle leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
