import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { BLOG_ARTICLES } from '../data/blog';
import { useTheme } from '../context/ThemeContext';
import { getAccentTextColor } from '../utils/accent';

export function BlogPage() {
  const { theme } = useTheme();
  return (
    <>
      <SEOHead
        title="Blog & Insights | Review Growth Partners"
        description="Read practical guides on digital marketing, website development, Meta Ads, Google Ads, Local SEO, branding, AI workflows, and CRM software."
        path="/blog"
      />
      <section className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-rgp-teal-ink">Insights</p>
          <h1 className="font-hand text-6xl sm:text-7xl text-rgp-primary uppercase leading-[0.9]">
            Ideas Worth Sharing.
          </h1>
          <p className="text-base text-rgp-subtle">
            Straightforward guides written for business owners, founders, and marketing teams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_ARTICLES.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group rounded-3xl bg-rgp-card border border-rgp-line hover:border-rgp-lime-ink p-7 flex flex-col justify-between gap-6 transition shadow-sm dark:shadow-none"
            >
              <div className="space-y-3">
                <div className="text-xs text-rgp-subtle">
                  <span className="font-semibold" style={{ color: getAccentTextColor(post.accent, theme) }}>{post.category}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{post.publishedDate}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="font-display font-bold text-xl text-rgp-primary group-hover:text-rgp-lime-ink transition">
                  {post.title}
                </h2>
                <p className="text-sm text-rgp-subtle leading-relaxed">{post.excerpt}</p>
              </div>
              <span className="text-xs font-semibold text-rgp-secondary group-hover:text-rgp-lime-ink">
                Read Article →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
