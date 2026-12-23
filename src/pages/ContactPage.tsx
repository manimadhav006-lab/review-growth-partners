import { lazy, Suspense, useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, Loader2, Mail, Send } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { COMPANY_CONFIG } from '../data/company';
import { SERVICES } from '../data/services';
import { SocialLinks } from '../components/SocialLinks';

const MascotScene = lazy(() =>
  import('../components/three/MascotScene').then((m) => ({ default: m.MascotScene }))
);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    service: SERVICES[0].title,
    budget: 'To be discussed',
    timeline: 'Within 1 month',
    description: '',
    contactPreference: 'Email',
    consent: false,
    websiteHoneypot: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);
  const descRef = useRef<HTMLTextAreaElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);

  const validateClient = () => {
    const errs: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    const phoneDigits = form.phone.replace(/[^\d]/g, '');
    if (phoneDigits.length < 7) {
      errs.phone = 'Please enter a valid phone number (at least 7 digits).';
    }
    if (!form.service.trim()) {
      errs.service = 'Please select a service.';
    }
    if (form.description.trim().length < 10) {
      errs.description = 'Please describe your project (at least 10 characters).';
    }
    if (!form.consent) {
      errs.consent = 'Please confirm consent so we can reply to your enquiry.';
    }
    return errs;
  };

  const focusFirstError = (errs: Record<string, string>) => {
    if (errs.fullName) nameRef.current?.focus();
    else if (errs.email) emailRef.current?.focus();
    else if (errs.phone) phoneRef.current?.focus();
    else if (errs.service) serviceRef.current?.focus();
    else if (errs.description) descRef.current?.focus();
    else if (errs.consent) consentRef.current?.focus();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;

    setError('');
    const clientErrs = validateClient();
    setFieldErrors(clientErrs);
    if (Object.keys(clientErrs).length > 0) {
      setError('Please fix the highlighted fields before submitting.');
      focusFirstError(clientErrs);
      return;
    }

    setLoading(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const payload = {
        ...form,
        fullName: form.fullName.trim(),
        businessName: form.businessName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        description: form.description.trim(),
        source: 'contact',
      };
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error || 'Please check the form fields and try again.');
        if (data?.fieldErrors && typeof data.fieldErrors === 'object') {
          setFieldErrors(data.fieldErrors);
          focusFirstError(data.fieldErrors);
        }
        return;
      }
      navigate(`/thank-you?ref=${encodeURIComponent(data.id || '')}`);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setError('Request timed out. Please retry or email reviewgrowthpartners@gmail.com directly.');
      } else {
        setError('Unable to send enquiry right now. Please retry or email reviewgrowthpartners@gmail.com directly.');
      }
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  const inputClass = (invalid: boolean) =>
    `w-full rounded-xl bg-rgp-input border px-4 py-3 text-sm text-rgp-primary placeholder:text-rgp-subtle/70 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-rgp-focus transition ${
      invalid ? 'border-red-500 dark:border-red-400' : 'border-rgp-line hover:border-rgp-line-strong'
    }`;

  return (
    <>
      <SEOHead
        title="Contact Us | Review Growth Partners"
        description="Get in touch with Review Growth Partners to discuss digital marketing, branding, websites, SEO, video editing, or custom software."
        path="/contact"
      />
      <section className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Side */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-rgp-teal-ink">Contact Us</p>
            <h1 className="font-hand text-6xl text-rgp-primary uppercase leading-[0.9]">
              Let&apos;s Talk About Your Idea.
            </h1>
            <p className="text-sm sm:text-base text-rgp-subtle leading-relaxed">
              Send us a quick note about your business goals. Our team reviews every enquiry and follows up with practical next steps.
            </p>

            <div className="space-y-3 text-sm pt-2">
              <a
                href={`mailto:${COMPANY_CONFIG.email}`}
                className="flex items-center gap-3 text-rgp-primary hover:text-rgp-lime-ink transition break-all"
              >
                <Mail className="w-5 h-5 text-rgp-teal-ink shrink-0" aria-hidden="true" />
                {COMPANY_CONFIG.email}
              </a>
              <a
                href={COMPANY_CONFIG.website}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-rgp-secondary hover:text-rgp-teal-ink transition"
              >
                <Globe className="w-5 h-5 text-rgp-royal-ink shrink-0" aria-hidden="true" />
                reviewgrowthpartners.in
              </a>
            </div>

            {COMPANY_CONFIG.socials.length > 0 && (
              <div className="space-y-2.5 pt-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-rgp-subtle">Connect With Us</p>
                <SocialLinks variant="labeled" />
              </div>
            )}

            <div className="h-[290px] rounded-3xl bg-rgp-elevated border border-rgp-line overflow-hidden mt-4 shadow-sm dark:shadow-none">
              <Suspense fallback={<div className="w-full h-full" />}>
                <MascotScene pose="contact" pointToCta />
              </Suspense>
            </div>
          </div>

          {/* Right Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-3xl bg-rgp-elevated border border-rgp-line p-6 sm:p-9 space-y-5 shadow-sm dark:shadow-none"
            noValidate
          >
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.websiteHoneypot}
              onChange={(e) => setForm({ ...form, websiteHoneypot: e.target.value })}
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-rgp-primary mb-1.5" htmlFor="c-name">
                  Full Name *
                </label>
                <input
                  ref={nameRef}
                  id="c-name"
                  required
                  aria-invalid={Boolean(fieldErrors.fullName)}
                  aria-describedby={fieldErrors.fullName ? 'c-name-err' : undefined}
                  value={form.fullName}
                  onChange={(e) => {
                    setForm({ ...form, fullName: e.target.value });
                    if (fieldErrors.fullName) setFieldErrors((p) => ({ ...p, fullName: '' }));
                  }}
                  className={inputClass(Boolean(fieldErrors.fullName))}
                />
                {fieldErrors.fullName && (
                  <p id="c-name-err" role="alert" className="text-xs text-red-700 dark:text-red-300 mt-1">
                    {fieldErrors.fullName}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-xs font-semibold text-rgp-primary mb-1.5" htmlFor="c-biz">
                  Business Name
                </label>
                <input
                  id="c-biz"
                  value={form.businessName}
                  onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                  className={inputClass(false)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-rgp-primary mb-1.5" htmlFor="c-email">
                  Email Address *
                </label>
                <input
                  ref={emailRef}
                  id="c-email"
                  type="email"
                  required
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? 'c-email-err' : undefined}
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
                  }}
                  className={inputClass(Boolean(fieldErrors.email))}
                />
                {fieldErrors.email && (
                  <p id="c-email-err" role="alert" className="text-xs text-red-700 dark:text-red-300 mt-1">
                    {fieldErrors.email}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-xs font-semibold text-rgp-primary mb-1.5" htmlFor="c-phone">
                  Phone Number *
                </label>
                <input
                  ref={phoneRef}
                  id="c-phone"
                  type="tel"
                  required
                  aria-invalid={Boolean(fieldErrors.phone)}
                  aria-describedby={fieldErrors.phone ? 'c-phone-err' : undefined}
                  value={form.phone}
                  onChange={(e) => {
                    setForm({ ...form, phone: e.target.value });
                    if (fieldErrors.phone) setFieldErrors((p) => ({ ...p, phone: '' }));
                  }}
                  className={inputClass(Boolean(fieldErrors.phone))}
                />
                {fieldErrors.phone && (
                  <p id="c-phone-err" role="alert" className="text-xs text-red-700 dark:text-red-300 mt-1">
                    {fieldErrors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-rgp-primary mb-1.5" htmlFor="c-service">
                  Required Service *
                </label>
                <select
                  ref={serviceRef}
                  id="c-service"
                  aria-invalid={Boolean(fieldErrors.service)}
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className={inputClass(Boolean(fieldErrors.service))}
                >
                  {SERVICES.map((s) => (
                    <option key={s.slug} value={s.title}>{s.title}</option>
                  ))}
                  <option value="Multiple Services / Retainer">Multiple Services / Retainer</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-rgp-primary mb-1.5" htmlFor="c-pref">
                  Preferred Reply Channel
                </label>
                <select
                  id="c-pref"
                  value={form.contactPreference}
                  onChange={(e) => setForm({ ...form, contactPreference: e.target.value })}
                  className={inputClass(false)}
                >
                  <option value="Email">Email</option>
                  <option value="Phone Call">Phone Call</option>
                  <option value="WhatsApp">WhatsApp</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-rgp-primary mb-1.5" htmlFor="c-desc">
                Project Description *
              </label>
              <textarea
                ref={descRef}
                id="c-desc"
                rows={4}
                required
                aria-invalid={Boolean(fieldErrors.description)}
                aria-describedby={fieldErrors.description ? 'c-desc-err' : undefined}
                value={form.description}
                onChange={(e) => {
                  setForm({ ...form, description: e.target.value });
                  if (fieldErrors.description) setFieldErrors((p) => ({ ...p, description: '' }));
                }}
                placeholder="Tell us about your business, what you want to achieve, and any reference links..."
                className={inputClass(Boolean(fieldErrors.description))}
              />
              {fieldErrors.description && (
                <p id="c-desc-err" role="alert" className="text-xs text-red-700 dark:text-red-300 mt-1">
                  {fieldErrors.description}
                </p>
              )}
            </div>

            <div>
              <label className="flex items-start gap-3 text-xs text-rgp-subtle cursor-pointer">
                <input
                  ref={consentRef}
                  type="checkbox"
                  checked={form.consent}
                  aria-invalid={Boolean(fieldErrors.consent)}
                  aria-describedby={fieldErrors.consent ? 'c-consent-err' : undefined}
                  onChange={(e) => {
                    setForm({ ...form, consent: e.target.checked });
                    if (fieldErrors.consent) setFieldErrors((p) => ({ ...p, consent: '' }));
                  }}
                  className="mt-0.5 accent-[#2563EB] dark:accent-[#CCFF00]"
                />
                <span>I consent to Review Growth Partners contacting me regarding this enquiry.</span>
              </label>
              {fieldErrors.consent && (
                <p id="c-consent-err" role="alert" className="text-xs text-red-700 dark:text-red-300 mt-1">
                  {fieldErrors.consent}
                </p>
              )}
            </div>

            {error && (
              <div role="alert" className="rounded-xl bg-red-50 dark:bg-red-500/15 border border-red-300 dark:border-red-400/40 px-4 py-3 text-xs text-red-800 dark:text-red-200">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-rgp-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm disabled:opacity-60 transition cursor-pointer"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> : <Send className="w-4 h-4" aria-hidden="true" />}
              {loading ? 'Sending Enquiry...' : 'Send Message'}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
