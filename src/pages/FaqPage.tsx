import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { FAQAccordion } from '../components/FAQAccordion';
import { HOMEPAGE_FAQS } from '../data/company';
import { SERVICES } from '../data/services';
import { useTheme } from '../context/ThemeContext';
import { getAccentTextColor } from '../utils/accent';

type FaqCategory = 'All' | 'general' | string;

export function FaqPage() {
  const { theme } = useTheme();
  const [selected, setSelected] = useState<FaqCategory>('All');

  const groups = [
    {
      id: 'general',
      title: 'General Questions',
      subtitle: 'Services, scope, websites, packages, and requesting a quotation.',
      accent: '#2563EB',
      items: HOMEPAGE_FAQS,
    },
    ...SERVICES.map((svc) => ({
      id: svc.slug,
      title: svc.title,
      subtitle: svc.tagline,
      accent: svc.accent,
      serviceSlug: svc.slug,
      items: svc.faqs,
    })),
  ];

  const visibleGroups =
    selected === 'All' ? groups : groups.filter((g) => g.id === selected);

  return (
    <>
      <SEOHead
        title="Frequently Asked Questions | Review Growth Partners"
        description="Find clear answers to common questions about Review Growth Partners services, websites, digital marketing, social media, ads, branding, SEO, software, and video editing."
        path="/faq"
      />

      <section className="pt-32 pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-rgp-teal-ink">
            Help &amp; Answers
          </p>
          <h1 className="font-hand text-5xl sm:text-7xl text-rgp-primary uppercase leading-[0.92]">
            Frequently Asked Questions
          </h1>
          <p className="text-base sm:text-lg text-rgp-subtle leading-relaxed">
            Straightforward answers drawn directly from our general and service-specific guidance. Still have a question? Reach out and our team will be glad to help.
          </p>
        </div>

        {/* Category Jump Controls */}
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter questions by category"
        >
          <button
            type="button"
            aria-pressed={selected === 'All'}
            onClick={() => setSelected('All')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
              selected === 'All'
                ? 'bg-[#2563EB] text-white'
                : 'bg-rgp-card text-rgp-secondary border border-rgp-line hover:border-rgp-line-strong hover:text-rgp-primary'
            }`}
          >
            All Categories
          </button>
          {groups.map((g) => (
            <button
              key={g.id}
              type="button"
              aria-pressed={selected === g.id}
              onClick={() => setSelected(g.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                selected === g.id
                  ? 'bg-[#2563EB] text-white'
                  : 'bg-rgp-card text-rgp-secondary border border-rgp-line hover:border-rgp-line-strong hover:text-rgp-primary'
              }`}
            >
              {g.title}
            </button>
          ))}
        </div>

        {/* Grouped Accessible Accordions */}
        <div className="space-y-10">
          {visibleGroups.map((group) => {
            const headingColor = getAccentTextColor(group.accent, theme);
            return (
              <section key={group.id} aria-labelledby={`faq-group-${group.id}`} className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <h2
                      id={`faq-group-${group.id}`}
                      className="font-display text-2xl font-bold"
                      style={{ color: headingColor }}
                    >
                      {group.title}
                    </h2>
                    <p className="text-sm text-rgp-subtle mt-1">{group.subtitle}</p>
                  </div>
                  {'serviceSlug' in group && group.serviceSlug && (
                    <Link
                      to={`/services/${group.serviceSlug}`}
                      className="text-xs font-semibold text-rgp-teal-ink hover:underline underline-offset-4 whitespace-nowrap"
                    >
                      View Service →
                    </Link>
                  )}
                </div>
                <FAQAccordion items={group.items} defaultOpenIndex={group.id === 'general' ? 0 : null} />
              </section>
            );
          })}
        </div>

        {/* Contact Us CTA */}
        <div className="rounded-3xl bg-rgp-elevated border border-rgp-line p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm dark:shadow-none">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl font-bold text-rgp-primary">
              Still curious about something?
            </h2>
            <p className="text-sm text-rgp-subtle">
              Send us your question directly and we&apos;ll reply with clear, practical answers.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/contact"
              className="btn-rgp-primary inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition"
            >
              Contact Us
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-rgp-line-strong text-rgp-primary font-semibold text-sm hover:border-rgp-teal-ink transition"
            >
              Start a Project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
