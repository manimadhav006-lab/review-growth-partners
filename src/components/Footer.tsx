import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe, Mail, Rocket } from 'lucide-react';
import { COMPANY_CONFIG } from '../data/company';
import { SERVICES } from '../data/services';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="bg-rgp-alt border-t border-rgp-line text-rgp-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-rgp-line">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex rounded-xl bg-white px-3.5 py-2 shadow-sm border border-black/5">
              <img
                src={COMPANY_CONFIG.logoUrl}
                alt="Review Growth Partners"
                className="h-11 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </Link>
            <p className="font-hand text-2xl text-rgp-lime-ink">{COMPANY_CONFIG.tagline}</p>
            <p className="text-sm text-rgp-subtle leading-relaxed max-w-sm">
              Creative marketing, memorable brand identities, responsive websites, and custom business software built to help growing teams connect and scale.
            </p>
            <div className="space-y-2 text-sm">
              <a
                href={`mailto:${COMPANY_CONFIG.email}`}
                className="flex items-center gap-2.5 text-rgp-primary hover:text-rgp-lime-ink transition break-all"
              >
                <Mail className="w-4 h-4 text-rgp-teal-ink shrink-0" aria-hidden="true" />
                {COMPANY_CONFIG.email}
              </a>
              <a
                href={COMPANY_CONFIG.website}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-rgp-secondary hover:text-rgp-teal-ink transition"
              >
                <Globe className="w-4 h-4 text-rgp-royal-ink shrink-0" aria-hidden="true" />
                reviewgrowthpartners.in
              </a>
              {COMPANY_CONFIG.phone && (
                <p className="text-rgp-secondary">{COMPANY_CONFIG.phone}</p>
              )}
              {COMPANY_CONFIG.address && (
                <p className="text-rgp-subtle">{COMPANY_CONFIG.address}</p>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display font-semibold text-sm text-rgp-primary">Company</h3>
            <ul className="space-y-2.5 text-sm text-rgp-subtle">
              <li><Link to="/" className="hover:text-rgp-primary transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-rgp-primary transition">About Us</Link></li>
              <li><Link to="/portfolio" className="hover:text-rgp-primary transition">Portfolio</Link></li>
              <li><Link to="/process" className="hover:text-rgp-primary transition">Our Process</Link></li>
              <li><Link to="/blog" className="hover:text-rgp-primary transition">Blog &amp; Insights</Link></li>
              <li><Link to="/verify" className="hover:text-rgp-primary transition">Verify Certificate</Link></li>
              <li><Link to="/faq" className="hover:text-rgp-primary transition">FAQ</Link></li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display font-semibold text-sm text-rgp-primary">Services</h3>
            <ul className="space-y-2.5 text-sm text-rgp-subtle">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link to={`/services/${svc.slug}`} className="hover:text-rgp-primary transition">
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Card */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-6">
            <div className="rounded-2xl bg-rgp-card border border-rgp-line p-6 space-y-4 shadow-sm dark:shadow-none">
              <p className="font-hand text-3xl leading-tight text-rgp-primary">
                Let&apos;s make something <span className="text-rgp-lime-ink">memorable!</span>
              </p>
              <p className="text-xs text-rgp-subtle leading-relaxed">
                Ready to plan your next website, marketing campaign, brand kit, or CRM tool?
              </p>
              <Link
                to="/quote"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition"
              >
                Start a Project
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {COMPANY_CONFIG.socials.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-rgp-subtle">Follow Us</p>
                <SocialLinks variant="icons" />
              </div>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-rgp-subtle">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
            <span>© {year} {COMPANY_CONFIG.name}. All rights reserved.</span>
            <Link to="/privacy-policy" className="hover:text-rgp-primary transition">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-rgp-primary transition">Terms &amp; Conditions</Link>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rgp-card border border-rgp-line text-rgp-primary hover:border-rgp-lime-ink hover:text-rgp-lime-ink transition cursor-pointer min-h-[40px]"
          >
            <span>Back to Top</span>
            <Rocket className="w-4 h-4 transition-transform group-hover:-translate-y-1" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

