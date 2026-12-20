import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { DEVELOPER_IDENTITY } from "../utils/developerIdentity.js";
import { TECHNICAL_ARTICLES } from "../utils/technicalArticles.js";
import { getCanonicalUrl } from "../utils/seoMetadata.js";

export default function TechnicalArticles() {
  const [sortOrder, setSortOrder] = useState("newest");

  const sortedArticles = useMemo(() => {
    if (sortOrder === "oldest") {
      return [...TECHNICAL_ARTICLES].reverse();
    }
    return TECHNICAL_ARTICLES;
  }, [sortOrder]);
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
    "Technical Articles by Pranav Shilu",
    "Read technical articles about building LookSphere, its React and MERN architecture, and route-specific SEO for web applications.",
    false,
    { structuredData },
  );

  return (
    <main className="mb-8 mx-auto w-full max-w-full overflow-hidden">
      <header className="p-4 rounded-2xl border border-(--border-normal) bg-(--surface-card) sm:p-6 md:p-8 lg:p-10">
        <div className="flex-wrap gap-3 justify-between flex items-center">
          <span className="px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-xs font-semibold text-blue-600 uppercase tracking-wider dark:text-blue-400">
            Engineering Journal
          </span>
          <span className="text-sm text-(--text-muted)">
            {TECHNICAL_ARTICLES.length} articles
          </span>
        </div>
        <h1 className="mt-6 text-3xl font-extrabold text-(--text-primary) tracking-tight sm:text-5xl">
          LookSphere <span className="hero-text">Technical Articles</span>
        </h1>
        <p className="mt-4 text-sm text-(--text-secondary) leading-relaxed sm:text-lg md:text-xl">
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

      <div className="mt-6 flex items-center justify-end gap-2">
        <label
          htmlFor="articles-sort"
          className="text-sm font-medium text-(--text-secondary)"
        >
          Sort by:
        </label>
        <div className="relative">
          <select
            id="articles-sort"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="appearance-none rounded-lg border border-(--border-normal) bg-(--surface-card) py-1.5 pl-3 pr-8 text-sm text-(--text-primary) outline-none focus:ring-2 focus:ring-(--primary-500)"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-(--text-muted)"
          />
        </div>
      </div>

      <div className="technical-articles-grid mt-4 grid gap-5">
        {sortedArticles.map((article) => (
          <Link
            key={article.id}
            to={`/articles/${article.id}`}
            aria-label={`Read article: ${article.title}`}
            className="group block rounded-2xl no-underline"
          >
            <article className="flex h-full flex-col rounded-2xl border border-(--border-normal) bg-(--surface-card) px-4 py-6 outline-2 -outline-offset-2 outline-transparent transition-colors duration-200 hover:bg-(--surface-hover)/30 hover:outline-(--primary-500)">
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
