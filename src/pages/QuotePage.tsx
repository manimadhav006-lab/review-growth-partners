import { useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Loader2 } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { SERVICES } from '../data/services';

const BUDGET_OPTIONS = [
  'Starter scope (to be discussed)',
  'Growth project (custom quote)',
  'Monthly marketing retainer',
  'Full brand + web + marketing bundle',
  'Custom software / CRM build',
];

const TIMELINE_OPTIONS = [
  'As soon as possible',
  'Within 2–4 weeks',
  'Within 1–2 months',
  'Flexible / Exploring options',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function resolvePresetService(raw: string | null): string {
  if (!raw) return SERVICES[0].title;
  const normalized = raw.trim().toLowerCase();
  const match = SERVICES.find(
    (s) => s.slug.toLowerCase() === normalized || s.title.toLowerCase() === normalized
  );
  return match ? match.title : SERVICES[0].title;
}

export function QuotePage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const descRef = useRef<HTMLTextAreaElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    service: resolvePresetService(params.get('service')),
    businessName: '',
    description: '',
    budget: BUDGET_OPTIONS[0],
    timeline: TIMELINE_OPTIONS[1],
    fullName: '',
    email: '',
    phone: '',
    contactPreference: 'Email',
    consent: false,
    websiteHoneypot: '',
  });

  const validateCurrentStep = () => {
    setError('');
    const errs: Record<string, string> = {};

    if (step === 2 && form.description.trim().length < 10) {
      errs.description = 'Please describe your goals briefly (at least 10 characters).';
      setFieldErrors(errs);
      setError('Please add a brief project description before continuing.');
      descRef.current?.focus();
      return false;
    }

    if (step === 4) {
      if (form.fullName.trim().length < 2) {
        errs.fullName = 'Please enter your full name (at least 2 characters).';
      }
      if (!EMAIL_REGEX.test(form.email.trim())) {
        errs.email = 'Please enter a valid email address.';
      }
      if (form.phone.replace(/[^\d]/g, '').length < 7) {
        errs.phone = 'Please enter a valid phone number (at least 7 digits).';
      }
      if (Object.keys(errs).length > 0) {
        setFieldErrors(errs);
        setError('Please fix the highlighted contact details before continuing.');
        if (errs.fullName) nameRef.current?.focus();
        else if (errs.email) emailRef.current?.focus();
        else if (errs.phone) phoneRef.current?.focus();
        return false;
      }
    }

    setFieldErrors({});
    return true;
  };

  const next = () => {
    if (validateCurrentStep()) setStep((s) => Math.min(5, s + 1));
  };

  const back = () => {
    setError('');
    setFieldErrors({});
    setStep((s) => Math.max(1, s - 1));
  };

  const submitQuote = async () => {
    if (loading) return;
    setError('');
    if (!form.consent) {
      setFieldErrors({ consent: 'Please confirm consent before submitting your request.' });
      setError('Please confirm consent so our team can reach out with your quotation.');
      consentRef.current?.focus();
      return;
    }
    setFieldErrors({});
    setLoading(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const payload = {
        ...form,
        businessName: form.businessName.trim(),
        description: form.description.trim(),
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        source: 'quote',
      };
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error || 'Unable to submit your quotation request right now.');
        return;
      }
      navigate(`/thank-you?ref=${encodeURIComponent(data.id || '')}`);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setError('Request timed out. Please retry or email reviewgrowthpartners@gmail.com.');
      } else {
        setError('Network error while submitting. Please retry or email reviewgrowthpartners@gmail.com.');
      }
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  const stepTitles = [
    'What would you like to build?',
    'Tell us about your business.',
    'Select requirements & timeline.',
    'Enter your contact information.',
    'Review and submit.',
  ];

  const inputClass = (invalid: boolean) =>
    `w-full rounded-xl bg-rgp-input border px-4 py-3 text-sm text-rgp-primary placeholder:text-rgp-subtle/70 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-rgp-focus transition ${
      invalid ? 'border-red-500 dark:border-red-400' : 'border-rgp-line hover:border-rgp-line-strong'
    }`;

  return (
    <>
      <SEOHead
        title="Get a Quote | Review Growth Partners"
        description="Use our quick 5-step quotation wizard to request a tailored proposal from Review Growth Partners."
        path="/quote"
      />
      <section className="pt-32 pb-20 max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-2 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-rgp-teal-ink">
            Step {step} of 5
          </p>
          <h1 className="font-hand text-5xl sm:text-6xl text-rgp-primary uppercase leading-none">
            Get A Tailored Quote.
          </h1>
          <p className="text-sm text-rgp-subtle">{stepTitles[step - 1]}</p>
        </div>

        {/* Progress Bar */}
        <div className="grid grid-cols-5 gap-2" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((n) => (
            <div
              key={n}
              className={`h-1.5 rounded-full transition-colors ${
                n <= step ? 'bg-[#2563EB] dark:bg-[#CCFF00]' : 'bg-slate-200 dark:bg-white/15'
              }`}
            />
          ))}
        </div>

        <div className="rounded-3xl bg-rgp-elevated border border-rgp-line p-6 sm:p-9 space-y-6 shadow-sm dark:shadow-none">
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.websiteHoneypot}
            onChange={(e) => setForm({ ...form, websiteHoneypot: e.target.value })}
            className="hidden"
            aria-hidden="true"
          />

          {step === 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="group" aria-label="Select primary service">
              {[...SERVICES.map((s) => s.title), 'Multiple Services / Full Growth Plan'].map((title) => {
                const selected = form.service === title;
                return (
                  <button
                    key={title}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setForm({ ...form, service: title })}
                    className={`rounded-2xl p-4 text-left border text-sm font-semibold transition flex items-center justify-between gap-2 cursor-pointer ${
                      selected
                        ? 'bg-[#2563EB] border-[#2563EB] text-white'
                        : 'bg-rgp-card border-rgp-line text-rgp-primary hover:border-rgp-line-strong'
                    }`}
                  >
                    <span>{title}</span>
                    {selected && <Check className="w-4 h-4 text-[#22D3EE] dark:text-[#CCFF00] shrink-0" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-rgp-primary mb-1.5" htmlFor="q-biz">
                  Business / Brand Name
                </label>
                <input
                  id="q-biz"
                  value={form.businessName}
                  onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                  placeholder="e.g., Your Company Name"
                  className={inputClass(false)}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-rgp-primary mb-1.5" htmlFor="q-desc">
                  Project Goals &amp; Details *
                </label>
                <textarea
                  ref={descRef}
                  id="q-desc"
                  rows={5}
                  aria-invalid={Boolean(fieldErrors.description)}
                  aria-describedby={fieldErrors.description ? 'q-desc-err' : undefined}
                  value={form.description}
                  onChange={(e) => {
                    setForm({ ...form, description: e.target.value });
                    if (fieldErrors.description) setFieldErrors((p) => ({ ...p, description: '' }));
                  }}
                  placeholder="What are you building or trying to improve? Include pages, channels, or goals..."
                  className={inputClass(Boolean(fieldErrors.description))}
                />
                {fieldErrors.description && (
                  <p id="q-desc-err" role="alert" className="text-xs text-red-700 dark:text-red-300 mt-1">
                    {fieldErrors.description}
                  </p>
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-rgp-primary">Scope / Estimated Budget</p>
                <div className="grid grid-cols-1 gap-2" role="group" aria-label="Select project scope">
                  {BUDGET_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={form.budget === opt}
                      onClick={() => setForm({ ...form, budget: opt })}
                      className={`rounded-xl px-4 py-3 text-left text-sm border transition cursor-pointer ${
                        form.budget === opt
                          ? 'bg-[#0F766E] dark:bg-[#14B8A6] text-white dark:text-[#07080D] border-transparent font-bold'
                          : 'bg-rgp-card text-rgp-secondary border-rgp-line hover:border-rgp-line-strong'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-rgp-primary">Preferred Timeline</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2" role="group" aria-label="Select preferred timeline">
                  {TIMELINE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={form.timeline === opt}
                      onClick={() => setForm({ ...form, timeline: opt })}
                      className={`rounded-xl px-4 py-3 text-left text-sm border transition cursor-pointer ${
                        form.timeline === opt
                          ? 'bg-[#2563EB] text-white border-[#2563EB] font-semibold'
                          : 'bg-rgp-card text-rgp-secondary border-rgp-line hover:border-rgp-line-strong'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-rgp-primary mb-1.5" htmlFor="q-name">Full Name *</label>
                <input
                  ref={nameRef}
                  id="q-name"
                  aria-invalid={Boolean(fieldErrors.fullName)}
                  aria-describedby={fieldErrors.fullName ? 'q-name-err' : undefined}
                  value={form.fullName}
                  onChange={(e) => {
                    setForm({ ...form, fullName: e.target.value });
                    if (fieldErrors.fullName) setFieldErrors((p) => ({ ...p, fullName: '' }));
                  }}
                  className={inputClass(Boolean(fieldErrors.fullName))}
                />
                {fieldErrors.fullName && (
                  <p id="q-name-err" role="alert" className="text-xs text-red-700 dark:text-red-300 mt-1">
                    {fieldErrors.fullName}
                  </p>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-rgp-primary mb-1.5" htmlFor="q-email">Email Address *</label>
                  <input
                    ref={emailRef}
                    id="q-email"
                    type="email"
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'q-email-err' : undefined}
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
                    }}
                    className={inputClass(Boolean(fieldErrors.email))}
                  />
                  {fieldErrors.email && (
                    <p id="q-email-err" role="alert" className="text-xs text-red-700 dark:text-red-300 mt-1">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-rgp-primary mb-1.5" htmlFor="q-phone">Phone Number *</label>
                  <input
                    ref={phoneRef}
                    id="q-phone"
                    type="tel"
                    aria-invalid={Boolean(fieldErrors.phone)}
                    aria-describedby={fieldErrors.phone ? 'q-phone-err' : undefined}
                    value={form.phone}
                    onChange={(e) => {
                      setForm({ ...form, phone: e.target.value });
                      if (fieldErrors.phone) setFieldErrors((p) => ({ ...p, phone: '' }));
                    }}
                    className={inputClass(Boolean(fieldErrors.phone))}
                  />
                  {fieldErrors.phone && (
                    <p id="q-phone-err" role="alert" className="text-xs text-red-700 dark:text-red-300 mt-1">
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-rgp-primary mb-1.5" htmlFor="q-pref">Preferred Reply Channel</label>
                <select
                  id="q-pref"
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
          )}

          {step === 5 && (
            <div className="space-y-5">
              <div className="rounded-2xl bg-rgp-page border border-rgp-line p-5 space-y-2 text-sm">
                <p><span className="text-rgp-subtle">Service:</span> <strong className="text-rgp-primary">{form.service}</strong></p>
                <p><span className="text-rgp-subtle">Business:</span> <strong className="text-rgp-primary">{form.businessName || 'Not specified'}</strong></p>
                <p><span className="text-rgp-subtle">Scope:</span> <strong className="text-rgp-primary">{form.budget}</strong></p>
                <p><span className="text-rgp-subtle">Timeline:</span> <strong className="text-rgp-primary">{form.timeline}</strong></p>
                <p><span className="text-rgp-subtle">Contact:</span> <strong className="text-rgp-primary">{form.fullName} · {form.email} · {form.phone}</strong></p>
                <p><span className="text-rgp-subtle">Notes:</span> <span className="text-rgp-secondary">{form.description}</span></p>
              </div>

              <div>
                <label className="flex items-start gap-3 text-xs text-rgp-subtle cursor-pointer">
                  <input
                    ref={consentRef}
                    type="checkbox"
                    checked={form.consent}
                    aria-invalid={Boolean(fieldErrors.consent)}
                    aria-describedby={fieldErrors.consent ? 'q-consent-err' : undefined}
                    onChange={(e) => {
                      setForm({ ...form, consent: e.target.checked });
                      if (fieldErrors.consent) setFieldErrors((p) => ({ ...p, consent: '' }));
                    }}
                    className="mt-0.5 accent-[#2563EB] dark:accent-[#CCFF00]"
                  />
                  <span>I confirm these details are accurate and consent to Review Growth Partners contacting me regarding this quotation request.</span>
                </label>
                {fieldErrors.consent && (
                  <p id="q-consent-err" role="alert" className="text-xs text-red-700 dark:text-red-300 mt-1">
                    {fieldErrors.consent}
                  </p>
                )}
              </div>
            </div>
          )}

          {error && (
            <div role="alert" className="rounded-xl bg-red-50 dark:bg-red-500/15 border border-red-300 dark:border-red-400/40 px-4 py-3 text-xs text-red-800 dark:text-red-200">
              {error}
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-rgp-line">
            <button
              type="button"
              onClick={back}
              disabled={step === 1 || loading}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm text-rgp-subtle hover:text-rgp-primary disabled:opacity-30 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back
            </button>

            {step < 5 ? (
              <button
                type="button"
                onClick={next}
                className="btn-rgp-primary inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold text-sm transition cursor-pointer"
              >
                Continue
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={submitQuote}
                disabled={loading}
                className="btn-rgp-primary inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold text-sm disabled:opacity-60 transition cursor-pointer"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                {loading ? 'Submitting...' : 'Submit Quotation Request'}
              </button>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
