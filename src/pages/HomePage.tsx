import { useState, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUpRight,
  Rocket,
  ShieldCheck,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import {
  HandCrown,
  HandCurvedArrow,
  HandLightning,
  HandSmiley,
  HandSquiggle,
  HandStar,
  HandUnderline,
  SpeechBubble,
} from '../components/HandDrawnEffects';
import { ServiceCard } from '../components/ServiceCard';
import { ProjectCard } from '../components/ProjectCard';
import { FAQAccordion } from '../components/FAQAccordion';
import {
  COMPANY_CONFIG,
  HOMEPAGE_FAQS,
  INDUSTRIES,
  MARQUEE_ITEMS,
  PROCESS_STEPS,
  VERIFIED_TESTIMONIALS,
  WHY_CHOOSE_ITEMS,
} from '../data/company';
import { SERVICES } from '../data/services';
import { FEATURED_HOME_PROJECTS, PORTFOLIO_PROJECTS } from '../data/portfolio';
import { BLOG_ARTICLES } from '../data/blog';
import { useTheme } from '../context/ThemeContext';
import { getAccentTextColor } from '../utils/accent';

const MascotScene = lazy(() =>
  import('../components/three/MascotScene').then((m) => ({ default: m.MascotScene }))
);
const BrandStoryScene = lazy(() =>
  import('../components/three/BrandStoryScene').then((m) => ({ default: m.BrandStoryScene }))
);

const STORY_STAGES = [
  {
    index: 0 as const,
    word: '01. BUILD',
    title: 'We create the foundation for your digital presence.',
    body: 'Fast, responsive websites, crisp landing pages, and clean custom CRM foundations built for clarity and real customer enquiries.',
    color: '#2563EB',
  },
  {
    index: 1 as const,
    word: '02. CREATE',
    title: 'We turn your ideas into memorable brand experiences.',
    body: 'Distinctive brand identities, corporate profiles, social media creatives, motion graphics, and Reels that stop the scroll.',
    color: '#7C3AED',
  },
  {
    index: 2 as const,
    word: '03. CONNECT',
    title: 'We help you reach the people who matter to your business.',
    body: 'Targeted Meta Ads, Google Ads, Local SEO, and consistent social calendars connecting you directly with relevant audiences.',
    color: '#14B8A6',
  },
  {
    index: 3 as const,
    word: '04. GROW',
    title: 'We refine your marketing and technology as your business grows.',
    body: 'Continuous creative testing, lead pipeline visibility, and long-term partnership support scaled to every new stage.',
    color: '#CCFF00',
  },
];

export function HomePage() {
  const { theme } = useTheme();
  const [ctaHovered, setCtaHovered] = useState(false);
  const [storyStage, setStoryStage] = useState<0 | 1 | 2 | 3>(0);

  return (
    <>
      <SEOHead
        title="Review Growth Partners | Digital Marketing & Web Development"
        description="Design, marketing and technology for growing businesses. Explore branding, social media, paid ads, websites, SEO, video editing and custom software solutions."
        path="/"
      />

      {/* HERO EXPERIENCE */}
      <section className="relative pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden rgp-dot-grid">
        <div
          className="pointer-events-none absolute -top-28 -left-24 w-[420px] h-[340px] rounded-full bg-[#2563EB]/15 dark:bg-[#2563EB]/30 blur-[100px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-12 -right-28 w-[520px] h-[520px] rounded-full bg-[#14B8A6]/12 dark:bg-[#14B8A6]/22 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-1/4 w-[320px] h-[180px] rounded-full bg-[#14B8A6]/10 dark:bg-[#7C3AED]/18 blur-[100px]"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
            <div className="lg:col-span-7 space-y-6 relative">
              <div className="flex items-center gap-3">
                <span className="font-hand text-3xl sm:text-4xl text-rgp-primary">
                  Hey, we&apos;re
                </span>
                <HandCurvedArrow className="w-12 h-9 text-rgp-cyan-ink -rotate-12 mt-2" />
                <HandCrown className="w-12 h-10 text-rgp-lime-ink ml-2 -mt-5 animate-float-slow" />
              </div>

              <h1 className="font-hand uppercase leading-[0.88] tracking-tight text-rgp-primary">
                <span className="block text-[clamp(3.3rem,7.8vw,6.4rem)]">REVIEW</span>
                <span className="relative inline-block text-[clamp(3.3rem,7.8vw,6.4rem)] text-rgp-lime-ink">
                  GROWTH
                  <HandUnderline className="absolute -bottom-2 left-0 w-full h-5 text-[#2563EB]" />
                </span>
                <span className="block text-[clamp(3.1rem,7.3vw,6.1rem)] mt-1">
                  PARTNERS<span className="text-rgp-teal-ink">.</span>
                </span>
              </h1>

              <p className="font-display font-semibold text-base sm:text-lg text-rgp-cyan-ink tracking-wide">
                {COMPANY_CONFIG.tagline}
              </p>

              <p className="text-base sm:text-lg text-rgp-secondary leading-relaxed max-w-xl">
                Design, marketing and technology for growing businesses — branding, websites, paid campaigns, SEO, video editing and custom CRM software.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/quote"
                  onMouseEnter={() => setCtaHovered(true)}
                  onMouseLeave={() => setCtaHovered(false)}
                  className="btn-rgp-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm sm:text-base transition whitespace-nowrap"
                >
                  Start a project
                  <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                </Link>

                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-rgp-line-strong bg-rgp-card text-rgp-primary font-semibold text-sm sm:text-base hover:border-rgp-teal-ink hover:bg-rgp-card-hover transition whitespace-nowrap"
                >
                  View our work
                  <ArrowDown className="w-4 h-4 text-rgp-teal-ink" aria-hidden="true" />
                </Link>
                <Link to="/verify" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#2563EB] bg-[#2563EB]/10 text-rgp-cyan-ink font-bold text-sm sm:text-base hover:bg-[#2563EB] hover:text-white transition whitespace-nowrap"><ShieldCheck className="w-5 h-5" aria-hidden="true" /> Verify Certificate</Link>
              </div>

              <HandSmiley className="hidden sm:block w-11 h-11 text-rgp-lime-ink absolute right-4 bottom-2 animate-float-slower" />
              <HandLightning className="hidden lg:block w-8 h-10 text-rgp-lime-ink absolute right-24 top-8 rotate-12 animate-float-slow" />
            </div>

            <div className="lg:col-span-5 relative flex flex-col items-center">
              <div className="absolute -top-2 left-2 sm:left-6 z-20 animate-float-slow">
                <SpeechBubble text="Let's build something awesome!" />
              </div>

              <HandStar className="w-8 h-8 text-rgp-lime-ink absolute top-10 right-4 z-10 animate-float-slower" />
              <HandStar className="w-5 h-5 text-rgp-teal-ink absolute bottom-20 left-2 z-10 animate-float-slow" />

              <div className="w-full h-[380px] sm:h-[460px] lg:h-[520px] relative">
                <Suspense
                  fallback={
                    <div className="w-full h-full flex items-center justify-center rounded-3xl bg-rgp-card border border-rgp-line">
                      <span className="font-hand text-3xl text-rgp-lime-ink">Loading 3D Mascot...</span>
                    </div>
                  }
                >
                  <MascotScene pose="hero" pointToCta={ctaHovered} />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ANIMATED SERVICES MARQUEE */}
      <section className="py-8 border-y border-rgp-line bg-rgp-alt overflow-hidden" aria-label="Services Ticker">
        <div className="flex items-center">
          <div className="flex-1 overflow-hidden">
            <div className="flex whitespace-nowrap gap-10 w-max animate-rgp-marquee">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
                <span
                  key={`${item}-${i}`}
                  className={`font-display font-extrabold text-2xl sm:text-4xl tracking-tight inline-flex items-center gap-10 ${
                    i % 2 === 0 ? 'text-rgp-primary' : 'text-stroke-teal'
                  }`}
                >
                  {item}
                  <HandStar className="w-5 h-5 text-rgp-lime-ink" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT RGP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="rounded-[2rem] bg-rgp-elevated border border-rgp-line p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-sm dark:shadow-none">
          <div className="lg:col-span-5 h-[320px] sm:h-[380px] rounded-2xl bg-rgp-alt border border-rgp-line overflow-hidden relative">
            <Suspense fallback={<div className="w-full h-full bg-rgp-alt" />}>
              <MascotScene pose="about" />
            </Suspense>
            <div className="absolute top-4 left-4 font-hand text-2xl text-rgp-lime-ink -rotate-3">
              Focus · Create · Ship
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5 relative">
            <HandSquiggle className="w-24 h-7 text-rgp-royal-ink" />
            <h2 className="font-hand text-4xl sm:text-5xl text-rgp-primary uppercase leading-[0.95]">
              Creative Minds. Smart Technology. Real Business Growth.
            </h2>
            <p className="text-rgp-subtle text-base leading-relaxed">
              At Review Growth Partners, we bring creativity, marketing and technology together to help businesses grow.
            </p>
            <p className="text-rgp-subtle text-base leading-relaxed">
              From building a memorable brand identity to developing websites, managing digital campaigns and creating custom software, we help businesses strengthen their digital presence and connect with their customers.
            </p>
            <p className="text-rgp-subtle text-base leading-relaxed">
              We work closely with businesses to understand their goals and develop solutions suited to their audience, industry and stage of growth.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-rgp-card border border-rgp-line hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] text-rgp-primary font-semibold text-sm transition"
              >
                Discover Our Story
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <h2 className="font-hand text-5xl sm:text-6xl text-rgp-primary uppercase leading-none">
              What We Do.
            </h2>
            <HandUnderline className="w-56 h-4 text-[#14B8A6]" />
            <p className="text-rgp-subtle text-base sm:text-lg max-w-xl">
              Everything your business needs to build, connect and grow.
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-rgp-lime-ink hover:underline underline-offset-4 whitespace-nowrap"
          >
            View All Services →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((svc) => (
            <ServiceCard key={svc.slug} service={svc} />
          ))}
        </div>
      </section>

      {/* INTERACTIVE 3D BRAND STORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-3 mb-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-rgp-teal-ink">
            Interactive 3D Story
          </span>
          <h2 className="font-hand text-5xl sm:text-6xl text-rgp-primary uppercase leading-none">
            From An Idea To Impact.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[2rem] bg-rgp-elevated border border-rgp-line p-6 sm:p-10 shadow-sm dark:shadow-none">
          <div className="lg:col-span-5 space-y-3" role="tablist" aria-label="Brand journey stages">
            {STORY_STAGES.map((stage) => {
              const active = storyStage === stage.index;
              const stageAccent = getAccentTextColor(stage.color, theme);
              return (
                <button
                  key={stage.word}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStoryStage(stage.index)}
                  className={`w-full text-left rounded-2xl p-5 border transition cursor-pointer ${
                    active
                      ? 'bg-rgp-card border-rgp-line-strong shadow-sm dark:shadow-none'
                      : 'bg-transparent border-rgp-line/60 hover:border-rgp-line-strong'
                  }`}
                >
                  <p className="font-hand text-2xl leading-none" style={{ color: active ? stageAccent : 'var(--rgp-text-muted)' }}>
                    {stage.word}
                  </p>
                  <p className="font-display font-semibold text-base text-rgp-primary mt-2">
                    {stage.title}
                  </p>
                  {active && (
                    <p className="text-sm text-rgp-subtle mt-2 leading-relaxed">{stage.body}</p>
                  )}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 h-[340px] sm:h-[440px] rounded-2xl bg-rgp-alt border border-rgp-line overflow-hidden relative">
            <Suspense fallback={<div className="w-full h-full bg-rgp-alt" />}>
              <BrandStoryScene stage={storyStage} />
            </Suspense>
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-end text-xs text-rgp-subtle">
              <span className="font-semibold text-rgp-lime-ink">{STORY_STAGES[storyStage].word}</span>
            </div>
          </div>
        </div>
      </section>

      {/* WORK WE'RE PROUD OF */}
      <section id="work" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-3">
              <h2 className="font-hand text-5xl sm:text-6xl text-rgp-primary uppercase leading-none">
                Work We&apos;re Proud Of
              </h2>
              <HandSquiggle className="hidden sm:block w-24 h-7 text-rgp-teal-ink" />
            </div>
            <p className="text-sm sm:text-base text-rgp-subtle">
              Explore selected original <strong>Concept Project</strong> &amp; <strong>Demonstration</strong> examples (no fabricated client results).
            </p>
          </div>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-rgp-lime-ink hover:underline underline-offset-4 whitespace-nowrap"
          >
            View All Projects ({PORTFOLIO_PROJECTS.length}) →
          </Link>
        </div>

        {/* Selected Projects Preview */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-lg font-bold text-rgp-primary">All Projects — Selected Highlights</h3>
            <Link
              to="/portfolio"
              className="btn-rgp-primary inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold transition"
            >
              View All {PORTFOLIO_PROJECTS.length} Projects
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURED_HOME_PROJECTS.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE RGP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10 space-y-2">
          <h2 className="font-hand text-5xl sm:text-6xl text-rgp-primary uppercase leading-none">
            Why Grow With Us?
          </h2>
          <p className="text-rgp-subtle">Six core principles behind every website, campaign, and system we build.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.number}
              className="rounded-3xl bg-rgp-elevated border border-rgp-line hover:border-rgp-line-strong p-7 transition-all hover:-translate-y-1 space-y-3 shadow-sm dark:shadow-none"
            >
              <span className="font-hand text-4xl leading-none" style={{ color: getAccentTextColor(item.accent, theme) }}>
                {item.number}.
              </span>
              <h3 className="font-display text-xl font-bold text-rgp-primary">{item.title}</h3>
              <p className="text-sm text-rgp-subtle leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OUR PROCESS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <h2 className="font-hand text-5xl sm:text-6xl text-rgp-primary uppercase leading-none">
              How The Magic Happens.
            </h2>
            <p className="text-rgp-subtle">A transparent six-step journey from discovery to ongoing growth.</p>
          </div>
          <Link to="/process" className="text-sm font-semibold text-rgp-teal-ink hover:text-rgp-lime-ink transition">
            Explore Full Process →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROCESS_STEPS.map((p) => (
            <div
              key={p.step}
              className="rounded-3xl bg-rgp-card border border-rgp-line p-6 flex flex-col gap-3 shadow-sm dark:shadow-none"
            >
              <div className="flex items-center justify-between">
                <span className="font-hand text-3xl" style={{ color: getAccentTextColor(p.color, theme) }}>
                  {p.step}. {p.title.toUpperCase()}
                </span>
                <Rocket className="w-4 h-4 text-rgp-subtle" aria-hidden="true" />
              </div>
              <p className="text-sm font-medium text-rgp-primary">{p.short}</p>
              <p className="text-xs text-rgp-subtle leading-relaxed">{p.details}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10 space-y-2">
          <h2 className="font-hand text-4xl sm:text-6xl text-rgp-primary uppercase leading-none">
            Different Industries. One Creative Partner.
          </h2>
          <p className="text-rgp-subtle">Tailored digital strategies built for diverse sectors across India.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {INDUSTRIES.map((ind) => (
            <div
              key={ind.name}
              className="rounded-2xl bg-rgp-elevated border border-rgp-line p-5 hover:border-rgp-line-strong transition space-y-2 shadow-sm dark:shadow-none"
            >
              <span className="font-mono text-xs font-bold" style={{ color: getAccentTextColor(ind.color, theme) }}>
                {ind.code}
              </span>
              <h3 className="font-display font-bold text-base text-rgp-primary">{ind.name}</h3>
              <p className="text-xs text-rgp-subtle leading-relaxed">{ind.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS (Hidden until verified) */}
      {VERIFIED_TESTIMONIALS.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="font-hand text-5xl text-rgp-primary uppercase mb-8">What Our Clients Say.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VERIFIED_TESTIMONIALS.map((t) => (
              <div key={t.id} className="rounded-3xl bg-rgp-card border border-rgp-line p-6 space-y-4">
                <p className="text-sm text-rgp-secondary leading-relaxed">&ldquo;{t.feedback}&rdquo;</p>
                <div className="text-xs text-rgp-subtle">
                  <p className="text-rgp-primary font-semibold">{t.name}</p>
                  <p>{t.designation} · {t.company}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* BLOG & INSIGHTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <h2 className="font-hand text-5xl sm:text-6xl text-rgp-primary uppercase leading-none">
              Ideas Worth Sharing.
            </h2>
            <p className="text-rgp-subtle">Practical guides on marketing, branding, websites, SEO, and software.</p>
          </div>
          <Link to="/blog" className="text-sm font-semibold text-rgp-lime-ink hover:underline underline-offset-4">
            Read All Articles →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_ARTICLES.slice(0, 3).map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group rounded-3xl bg-rgp-card border border-rgp-line hover:border-rgp-teal-ink p-6 flex flex-col justify-between gap-5 transition shadow-sm dark:shadow-none"
            >
              <div className="space-y-3">
                <div className="text-xs text-rgp-subtle">
                  <span className="font-semibold" style={{ color: getAccentTextColor(post.accent, theme) }}>{post.category}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="font-display font-bold text-xl text-rgp-primary group-hover:text-rgp-lime-ink transition">
                  {post.title}
                </h3>
                <p className="text-sm text-rgp-subtle leading-relaxed">{post.excerpt}</p>
              </div>
              <span className="text-xs font-semibold text-rgp-secondary group-hover:text-rgp-primary">
                Read Article →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center space-y-3 mb-10">
          <h2 className="font-hand text-5xl sm:text-6xl text-rgp-primary uppercase leading-none">
            Curious About Something?
          </h2>
          <p className="text-rgp-subtle">Clear answers before we start working together.</p>
        </div>
        <FAQAccordion items={HOMEPAGE_FAQS} />
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-24">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-rgp-elevated border border-rgp-line p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-sm dark:shadow-none">
          <div
            className="pointer-events-none absolute -right-24 -bottom-24 w-96 h-96 rounded-full bg-[#2563EB]/12 dark:bg-[#2563EB]/25 blur-[100px]"
            aria-hidden="true"
          />
          <div className="lg:col-span-7 space-y-6 relative z-10">
            <p className="font-hand text-3xl text-rgp-teal-ink">Have An Idea?</p>
            <h2 className="font-hand text-5xl sm:text-7xl text-rgp-primary uppercase leading-[0.9]">
              Let&apos;s Make It <span className="text-rgp-lime-ink">Happen.</span>
            </h2>
            <p className="text-base sm:text-lg text-rgp-subtle max-w-xl leading-relaxed">
              Tell us what you&apos;re building. We&apos;ll help you explore the right creative and technology solutions.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/quote"
                className="btn-rgp-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold transition"
              >
                Start a project
                <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-rgp-line-strong text-rgp-primary font-semibold hover:border-rgp-teal-ink transition"
              >
                Talk to Our Team
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-rgp-secondary hover:text-rgp-lime-ink font-semibold transition"
              >
                Explore Services →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 h-[300px] sm:h-[360px] relative z-10">
            <Suspense fallback={<div className="w-full h-full" />}>
              <MascotScene pose="celebrate" />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}

