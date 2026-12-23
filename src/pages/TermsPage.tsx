import { SEOHead } from '../components/SEOHead';
import { COMPANY_CONFIG } from '../data/company';

export function TermsPage() {
  return (
    <>
      <SEOHead
        title="Terms & Conditions | Review Growth Partners"
        description="Terms and Conditions for Review Growth Partners."
        path="/terms"
      />
      <section className="pt-32 pb-20 max-w-3xl mx-auto px-4 sm:px-6 space-y-6 text-sm sm:text-base text-rgp-subtle leading-relaxed">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-rgp-teal-ink">
            Draft Terms · Pending Owner Legal Review
          </p>
          <h1 className="font-hand text-5xl sm:text-6xl text-rgp-primary uppercase">Terms &amp; Conditions</h1>
        </div>
        <p>
          By accessing {COMPANY_CONFIG.website}, you agree to use this website lawfully and acknowledge that Concept Projects, interactive previews, and sample UI demonstrations are presented to illustrate agency capabilities rather than guaranteed commercial results.
        </p>
        <h2 className="font-display text-xl font-bold text-rgp-primary pt-4">Project Engagements</h2>
        <p>
          All deliverables, page counts, schedules, payment milestones, and service scopes are confirmed separately in written project agreements or proposals approved prior to kickoff.
        </p>
        <h2 className="font-display text-xl font-bold text-rgp-primary pt-4">Questions</h2>
        <p>
          Reach out to{' '}
          <a href={`mailto:${COMPANY_CONFIG.email}`} className="text-rgp-lime-ink font-semibold underline underline-offset-4">
            {COMPANY_CONFIG.email}
          </a>{' '}
          for clarification on any terms.
        </p>
      </section>
    </>
  );
}
