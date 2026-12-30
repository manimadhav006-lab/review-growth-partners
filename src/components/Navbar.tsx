import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, ShieldCheck, X } from 'lucide-react';
import { COMPANY_CONFIG } from '../data/company';
import { SERVICES } from '../data/services';
import { ThemeToggle } from './ThemeToggle';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Work', to: '/portfolio' },
  { label: 'Insights', to: '/blog' },
  { label: 'Frequently Asked Questions', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

function NavBrushUnderline({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 120 16"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute -left-1.5 -right-1.5 -bottom-2.5 h-3 w-[calc(100%+12px)] transition-all duration-200 origin-left ${
        active
          ? 'opacity-100 scale-x-100 dark:drop-shadow-[0_0_6px_rgba(204,255,0,0.55)]'
          : 'opacity-0 scale-x-0 group-hover:opacity-75 group-hover:scale-x-100'
      }`}
    >
      <path
        d="M3 13.5C28 10.6 74 6.2 117 3.2C118.4 3.1 118.2 5.4 116.6 5.7C76 9.6 31 13.3 4.2 15C2 15.1 1.6 13.7 3 13.5Z"
        style={{ fill: 'var(--rgp-brush-fill)' }}
      />
      <path
        d="M8 12.2C36 9.4 77 5.8 113 4.1C114 4 113.8 5.2 112.6 5.4C75 8.1 34 11.4 9 13.2C7.4 13.3 6.8 12.3 8 12.2Z"
        style={{ fill: 'var(--rgp-brush-fill-alt)' }}
        opacity="0.85"
      />
    </svg>
  );
}

export function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!servicesOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onOutsidePointer = (e: MouseEvent | TouchEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onOutsidePointer);
    document.addEventListener('touchstart', onOutsidePointer, { passive: true });
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onOutsidePointer);
      document.removeEventListener('touchstart', onOutsidePointer);
    };
  }, [servicesOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname.startsWith(to));

  const navLinkClass = (active: boolean) =>
    `group relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rgp-focus rounded ${
      active
        ? 'text-rgp-lime-ink font-bold dark:drop-shadow-[0_0_8px_rgba(204,255,0,0.28)]'
        : 'text-rgp-secondary hover:text-rgp-lime-ink'
    }`;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'bg-rgp-nav-solid border-b border-rgp-line shadow-sm dark:shadow-lg'
            : 'bg-rgp-nav-bg border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3 sm:gap-6">
          {/* Official RGP Logo preserved untouched inside crisp white surface */}
          <Link
            to="/"
            className="flex items-center shrink-0 rounded-xl bg-white px-2 sm:px-2.5 py-1.5 shadow-sm border border-black/5 hover:opacity-95 transition"
            aria-label="Review Growth Partners Home"
          >
            <img
              src={COMPANY_CONFIG.logoUrl}
              alt="Review Growth Partners"
              className="h-8 sm:h-10 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </Link>

          {/* Desktop Primary Navigation (xl breakpoint prevents crowding with long FAQ label) */}
          <nav className="hidden xl:flex items-center gap-4 2xl:gap-5 text-[14px] font-semibold tracking-wide" aria-label="Primary Navigation">
            <Link to="/" className={navLinkClass(pathname === '/')}>
              Home
              <NavBrushUnderline active={pathname === '/'} />
            </Link>

            <Link to="/about" className={navLinkClass(isActive('/about'))}>
              About
              <NavBrushUnderline active={isActive('/about')} />
            </Link>

            {/* Accessible click-driven Services disclosure (no hover/click double-toggle) */}
            <div ref={dropdownRef} className="relative">
              <button
                ref={triggerRef}
                type="button"
                onClick={() => setServicesOpen((o) => !o)}
                aria-expanded={servicesOpen}
                aria-controls="desktop-services-menu"
                className={`flex items-center gap-1 cursor-pointer ${navLinkClass(isActive('/services'))}`}
              >
                Services
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${servicesOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
                <NavBrushUnderline active={isActive('/services')} />
              </button>

              {servicesOpen && (
                <div
                  id="desktop-services-menu"
                  role="region"
                  aria-label="Services menu"
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[540px] z-50"
                >
                  <div className="rounded-2xl bg-rgp-elevated border border-rgp-line p-4 shadow-2xl grid grid-cols-2 gap-1.5">
                    {SERVICES.map((svc) => (
                      <Link
                        key={svc.slug}
                        to={`/services/${svc.slug}`}
                        onClick={() => setServicesOpen(false)}
                        className="group rounded-xl p-3 hover:bg-rgp-card-hover transition flex flex-col gap-0.5"
                      >
                        <span className="text-sm font-semibold text-rgp-primary group-hover:text-rgp-lime-ink transition">
                          {svc.number}. {svc.shortTitle}
                        </span>
                        <span className="text-xs text-rgp-subtle line-clamp-1">{svc.tagline}</span>
                      </Link>
                    ))}
                    <div className="col-span-2 pt-2 mt-1 border-t border-rgp-line flex justify-between items-center px-3">
                      <Link
                        to="/services"
                        onClick={() => setServicesOpen(false)}
                        className="text-xs font-semibold text-rgp-teal-ink hover:text-rgp-lime-ink transition"
                      >
                        Explore All 8 Services →
                      </Link>
                      <Link
                        to="/process"
                        onClick={() => setServicesOpen(false)}
                        className="text-xs font-medium text-rgp-subtle hover:text-rgp-primary transition"
                      >
                        Our Process
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {NAV_LINKS.slice(2).map((link) => {
              const active = isActive(link.to);
              return (
                <Link key={link.to} to={link.to} className={navLinkClass(active)}>
                  {link.label}
                  <NavBrushUnderline active={active} />
                </Link>
              );
            })}
          </nav>

          {/* Actions: single ThemeToggle (always visible on mobile & desktop) + CTA + Menu */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link to="/verify" aria-current={isActive("/verify") ? "page" : undefined} className="hidden sm:inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-full border border-[#2563EB] text-rgp-cyan-ink hover:bg-[#2563EB] hover:text-white font-bold text-xs whitespace-nowrap transition"><ShieldCheck className="w-4 h-4" aria-hidden="true" /> Verify Certificate</Link>
            <ThemeToggle />

            <Link
              to="/quote"
              className="btn-rgp-primary hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap shrink-0 transition min-h-[44px]"
            >
              Let&apos;s Talk
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="xl:hidden min-w-[44px] min-h-[44px] rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white flex items-center justify-center transition cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-0 z-40 xl:hidden bg-rgp-page pt-24 pb-10 px-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="max-w-md mx-auto flex flex-col gap-5">
            <div className="flex flex-col gap-2 border-b border-rgp-line pb-5">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'All Services', to: '/services' },
                { label: 'Portfolio', to: '/portfolio' },
                { label: 'Our Process', to: '/process' },
                { label: 'Blog & Insights', to: '/blog' },
                { label: 'Frequently Asked Questions', to: '/faq' },
                { label: 'Contact Us', to: '/contact' },
                { label: 'Verify Certificate', to: '/verify' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`font-hand text-3xl py-1 transition ${
                    isActive(item.to) && (item.to !== '/' || pathname === '/')
                      ? 'text-rgp-lime-ink'
                      : 'text-rgp-primary hover:text-rgp-teal-ink'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-rgp-subtle mb-3">Services</p>
              <div className="grid grid-cols-1 gap-2">
                {SERVICES.map((svc) => (
                  <Link
                    key={svc.slug}
                    to={`/services/${svc.slug}`}
                    className="text-sm text-rgp-secondary hover:text-rgp-lime-ink py-1"
                  >
                    {svc.number}. {svc.title}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/quote"
              className="btn-rgp-primary mt-2 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full font-bold text-base"
            >
              Start a Project
              <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

