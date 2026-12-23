import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getArticleBySlug, BLOG_ARTICLES } from '../data/blog';
import { SEOHead } from '../components/SEOHead';
import { NotFoundPage } from './NotFoundPage';
import { useTheme } from '../context/ThemeContext';
import { getAccentTextColor } from '../utils/accent';

export function BlogArticlePage() {
  const { slug } = useParams();
  const { theme } = useTheme();
  const article = getArticleBySlug(slug);

  if (!article) return <NotFoundPage />;

  const more = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <>
      <SEOHead
        title={`${article.title} | Review Growth Partners`}
        description={article.excerpt}
        path={`/blog/${article.slug}`}
      />
      <article className="pt-28 pb-20 max-w-3xl mx-auto px-4 sm:px-6 space-y-10">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-rgp-subtle hover:text-rgp-primary transition">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Insights
        </Link>

        <header className="space-y-4">
          <div className="text-xs text-rgp-subtle">
            <span className="font-semibold" style={{ color: getAccentTextColor(article.accent, theme) }}>{article.category}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{article.publishedDate}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-rgp-primary leading-tight">
            {article.title}
          </h1>
          <p className="text-lg text-rgp-subtle leading-relaxed">{article.excerpt}</p>
        </header>

        <div className="space-y-8 border-t border-rgp-line pt-8">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-rgp-primary">{sec.heading}</h2>
              {sec.paragraphs.map((para, i) => (
                <p key={i} className="text-base text-rgp-secondary leading-relaxed">
                  {para}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="rounded-3xl bg-rgp-elevated border border-rgp-line p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm dark:shadow-none">
          <div>
            <p className="font-display font-bold text-rgp-primary">Need help implementing this?</p>
            <p className="text-sm text-rgp-subtle">Explore the matching service or request a tailored quote.</p>
          </div>
          <Link
            to={`/services/${article.relatedServiceSlug}`}
            className="btn-rgp-primary inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold shrink-0 transition"
          >
            Explore Service
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="pt-6 border-t border-rgp-line space-y-4">
          <h3 className="font-display font-bold text-lg text-rgp-primary">Continue Reading</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {more.map((m) => (
              <Link key={m.slug} to={`/blog/${m.slug}`} className="rounded-2xl bg-rgp-card border border-rgp-line p-5 hover:border-rgp-teal-ink transition shadow-sm dark:shadow-none">
                <p className="text-xs text-rgp-subtle">{m.category}</p>
                <p className="font-display font-semibold text-rgp-primary mt-1">{m.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </>
  );
}
