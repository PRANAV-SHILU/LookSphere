import { useMemo } from "react";
import { Link } from "react-router-dom";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { DEVELOPER_IDENTITY } from "../utils/developerIdentity.js";
import { TECHNICAL_ARTICLES } from "../utils/technicalArticles.js";
import { getCanonicalUrl } from "../utils/seoMetadata.js";

export default function TechnicalArticles() {
  const structuredData = useMemo(() => {
    const origin = window.location.origin;
    return {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "LookSphere Technical Articles",
      url: getCanonicalUrl(window.location),
      mainEntity: {
        "@type": "ItemList",
        itemListElement: TECHNICAL_ARTICLES.map((article, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: article.title,
          url: new URL(`/articles/${article.id}`, origin).href,
        })),
      },
    };
  }, []);

  useDocumentMetadata(
    "Technical Articles",
    "Read technical articles about building LookSphere, its React and MERN architecture, and route-specific SEO for web applications.",
    false,
    { structuredData },
  );

  return (
    <main className="mx-auto my-8 w-full">
      <header className="rounded-2xl border border-(--border-normal) bg-(--surface-card) p-4 sm:p-6 md:p-8 lg:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Engineering Journal
          </span>
          <span className="text-sm text-(--text-muted)">
            {TECHNICAL_ARTICLES.length} articles
          </span>
        </div>
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-(--text-primary) sm:text-5xl">
          LookSphere <span className="hero-text">Technical Articles</span>
        </h1>
        <p className="mt-4  text-base leading-relaxed text-(--text-secondary) sm:text-lg">
          Engineering notes on LookSphere's architecture, product decisions, and
          the work behind its public pages.
        </p>
        <p className="mt-5 border-t border-(--border-normal) pt-4 text-sm text-(--text-secondary)">
          Written by{" "}
          <span className="font-semibold text-(--primary-500)">
            {DEVELOPER_IDENTITY.name}
          </span>
          ,{" "}
          {DEVELOPER_IDENTITY.role}.
        </p>
      </header>

      <div className="technical-articles-grid mt-6 grid gap-5">
        {TECHNICAL_ARTICLES.map((article) => (
          <Link
            key={article.id}
            to={`/articles/${article.id}`}
            aria-label={`Read article: ${article.title}`}
            className="group block rounded-2xl no-underline"
          >
            <article className="flex h-full flex-col rounded-2xl border border-(--border-normal) bg-(--surface-card) px-4 py-6 transition-colors duration-200 hover:bg-(--surface-hover)/30 hover:ring-2 hover:ring-(--primary-500)">
              <p className="flex w-full items-center justify-between gap-3 text-sm text-(--text-muted)">
                <time dateTime={article.publishedAt}>
                  {new Date(`${article.publishedAt}T00:00:00`).toLocaleDateString(
                    undefined,
                    { year: "numeric", month: "long", day: "numeric" },
                  )}
                </time>
                {article.readingTimeMinutes ? (
                  <span>{article.readingTimeMinutes} min read</span>
                ) : null}
              </p>
              <h2
                className="mt-3 text-xl font-bold"
                style={{ color: "var(--primary-500)" }}
              >
                {article.title}
              </h2>
              <p className="mt-3 flex-1 leading-relaxed text-(--text-secondary)">
                {article.description}
              </p>
              <span className="mt-5 w-fit text-sm font-medium text-(--text-muted) transition-colors group-hover:text-(--primary-500) group-hover:underline">
                Read article
              </span>
            </article>
          </Link>
        ))}
      </div>
    </main>
  );
}
