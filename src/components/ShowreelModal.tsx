import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ImageOff, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY_CONFIG } from '../data/company';

interface ShowreelModalProps {
  open: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLElement | null>;
}

const SLIDES = [
  {
    chapter: '01 · BUILD',
    headline: 'Websites & Custom Business Software',
    caption: 'Responsive web platforms, e-commerce experiences, and tailored CRM pipelines engineered for clarity.',
    image: '/images/concepts/enquiry-website.png',
    serviceSlug: 'website-development',
    accent: '#2563EB',
  },
  {
    chapter: '02 · CREATE',
    headline: 'Branding, Reels & Motion Design',
    caption: 'Cohesive brand identities, corporate collateral, social creative systems, and video editing storyboards.',
    image: '/images/concepts/identity-system.png',
    serviceSlug: 'branding-graphic-design',
    accent: '#14B8A6',
  },
  {
    chapter: '03 · CONNECT',
    headline: 'Social Media & Performance Campaigns',
    caption: 'Structured content calendars, Meta Ads, Google Ads, and Local SEO connecting businesses with relevant audiences.',
    image: '/images/concepts/social-calendar.png',
    serviceSlug: 'social-media-management',
    accent: '#22D3EE',
  },
  {
    chapter: '04 · GROW',
    headline: 'Trackable Lead Pipelines & Operations',
    caption: 'Custom CRM dashboards and reporting workflows that turn enquiries into structured follow-up.',
    image: '/images/concepts/crm-pipeline.png',
    serviceSlug: 'software-development',
    accent: '#3B82F6',
  },
];

export function ShowreelModal({ open, onClose, triggerRef }: ShowreelModalProps) {
  const [index, setIndex] = useState(0);
  const [imgError, setImgError] = useState<Record<number, boolean>>({});
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % SLIDES.length);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setIndex((i) => (i + 1) % SLIDES.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      triggerRef?.current?.focus();
    };
  }, [open, onClose, triggerRef]);

  const current = SLIDES[index];
  const hasError = !!imgError[index];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[90] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="capabilities-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-3xl overflow-hidden bg-rgp-elevated border border-rgp-line shadow-2xl text-rgp-primary"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-rgp-line gap-4">
              <div>
                <h2 id="capabilities-modal-title" className="text-sm font-semibold text-rgp-primary">
                  {COMPANY_CONFIG.shortName} · Static 4-Chapter Capabilities Preview
                </h2>
                <p className="text-xs text-rgp-subtle">
                  Demonstration concept visuals — use arrow keys or buttons to browse.
                </p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close capabilities preview"
                className="min-w-[44px] min-h-[44px] rounded-full bg-rgp-card border border-rgp-line hover:border-rgp-line-strong flex items-center justify-center text-rgp-primary transition cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Static Image Stage */}
            <div className="relative aspect-[4/3] max-h-[58vh] w-full bg-[#EEF4FF] overflow-hidden">
              {!hasError ? (
                <img
                  key={current.chapter}
                  src={current.image}
                  alt={current.headline}
                  onError={() => setImgError((prevErr) => ({ ...prevErr, [index]: true }))}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-slate-700 bg-[#EFF6FF]">
                  <ImageOff className="w-10 h-10 opacity-60" aria-hidden="true" />
                  <span className="text-sm">Preview image unavailable</span>
                </div>
              )}
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#0F172A]/90 text-[11px] font-semibold uppercase tracking-wide text-white">
                Demonstration · {index + 1} of {SLIDES.length}
              </div>
            </div>

            {/* Caption Band (no overlay covering diagram text) */}
            <div className="px-5 sm:px-6 pt-4 pb-2 space-y-1 bg-rgp-elevated border-t border-rgp-line">
              <p className="font-hand text-xl sm:text-2xl text-rgp-royal-ink dark:text-rgp-cyan-ink">
                {current.chapter}
              </p>
              <h3 className="font-display text-lg sm:text-2xl font-bold text-rgp-primary leading-tight">
                {current.headline}
              </h3>
              <p className="text-xs sm:text-sm text-rgp-subtle">{current.caption}</p>
            </div>

            {/* Manual Chapter Controls */}
            <div className="px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-t border-rgp-line">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous chapter"
                  className="min-w-[44px] min-h-[44px] rounded-full bg-rgp-card border border-rgp-line hover:border-rgp-line-strong inline-flex items-center justify-center text-rgp-primary transition cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next chapter"
                  className="min-w-[44px] min-h-[44px] rounded-full bg-rgp-card border border-rgp-line hover:border-rgp-line-strong inline-flex items-center justify-center text-rgp-primary transition cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-1.5 ml-2" role="tablist" aria-label="Capability chapters">
                  {SLIDES.map((s, i) => (
                    <button
                      key={s.chapter}
                      type="button"
                      role="tab"
                      aria-selected={i === index}
                      onClick={() => setIndex(i)}
                      aria-label={`Chapter ${i + 1}: ${s.headline}`}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        i === index
                          ? 'w-8 bg-[#2563EB] dark:bg-[#CCFF00]'
                          : 'w-2.5 bg-slate-300 dark:bg-white/25 hover:bg-slate-400 dark:hover:bg-white/45'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  to={`/services/${current.serviceSlug}`}
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-full border border-rgp-line text-rgp-primary hover:border-rgp-royal-ink text-xs font-semibold transition"
                >
                  Explore Service
                </Link>
                <Link
                  to="/quote"
                  onClick={onClose}
                  className="btn-rgp-primary px-5 py-2.5 rounded-full text-xs font-bold transition"
                >
                  Start a Project
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
