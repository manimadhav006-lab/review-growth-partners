import { SEOHead } from '../components/SEOHead';
import { COMPANY_CONFIG } from '../data/company';

export function PrivacyPolicyPage() {
  return (
    <>
      <SEOHead
        title="Privacy Policy | Review Growth Partners"
        description="Privacy Policy for Review Growth Partners."
        path="/privacy-policy"
      />
      <section className="pt-32 pb-20 max-w-3xl mx-auto px-4 sm:px-6 space-y-6 text-sm sm:text-base text-rgp-subtle leading-relaxed">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-rgp-teal-ink">
            Draft Policy · Pending Owner Legal Review
          </p>
          <h1 className="font-hand text-5xl sm:text-6xl text-rgp-primary uppercase">Privacy Policy</h1>
        </div>
        <p>
          Review Growth Partners (&ldquo;RGP&rdquo;) respects your privacy. Information you voluntarily submit through our contact or quotation forms — such as your name, business name, email address, phone number, and project notes — is used to review your enquiry and reply regarding requested services.
        </p>
        <h2 className="font-display text-xl font-bold text-rgp-primary pt-4">How Submissions Are Stored</h2>
        <p>
          We do not sell or rent your personal contact information to third parties. In this preview environment, validated form submissions are saved locally by the backend server in an internal enquiry log file strictly for review and scoping. Production email delivery, retention timelines, and formal privacy disclosures will be finalised before public launch.
        </p>
        <h2 className="font-display text-xl font-bold text-rgp-primary pt-4">Browser Preferences</h2>
        <p>
          This site stores your chosen Light or Dark display preference in your browser&apos;s local storage under <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-rgp-card border border-rgp-line text-rgp-primary">rgp-theme</code>.
        </p>
        <h2 className="font-display text-xl font-bold text-rgp-primary pt-4">Contact</h2>
        <p>
          For any privacy questions or removal requests, email us at{' '}
          <a href={`mailto:${COMPANY_CONFIG.email}`} className="text-rgp-lime-ink font-semibold underline underline-offset-4">
            {COMPANY_CONFIG.email}
          </a>.
        </p>
      </section>
    </>
  );
}
