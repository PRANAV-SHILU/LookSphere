import { useMemo, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { Link } from "react-router-dom";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { DEVELOPER_IDENTITY } from "../utils/developerIdentity.js";
import { TECHNICAL_ARTICLES } from "../utils/technicalArticles.js";
import { getCanonicalUrl } from "../utils/seoMetadata.js";
import { BackButton } from "../shared-components/shared-components";

export default function TechnicalArticles() {
  const [sortOrder, setSortOrder] = useState("newest");
  const [searchQuery, setSearchQuery] = useState("");
  const [authorImgFailed, setAuthorImgFailed] = useState(false);

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = query
      ? TECHNICAL_ARTICLES.filter((article) => {
          const haystack = [
            article.title,
            article.description,
            article.intro,
            ...(article.tags || []),
            ...(article.sections || []).map((section) => section.heading),
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();
          return haystack.includes(query);
        })
      : TECHNICAL_ARTICLES;

    if (sortOrder === "oldest") {
      return [...list].reverse();
    }
    return list;
  }, [searchQuery, sortOrder]);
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
      <div className="mb-4 w-full">
        <BackButton />
      </div>
      <header className="px-2 py-4 rounded-2xl border border-(--border-normal) bg-(--surface-card) sm:p-6 md:p-8 lg:p-10">
        <div className="flex-wrap gap-3 justify-between flex items-center">
          <span className="px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-xs font-semibold text-blue-600 uppercase tracking-wider dark:text-blue-400">
            Engineering Journal
          </span>
          <span className="text-sm text-(--text-muted)">
            {searchQuery.trim()
              ? `${filteredArticles.length} of ${TECHNICAL_ARTICLES.length} articles`
              : `${TECHNICAL_ARTICLES.length} articles`}
          </span>
        </div>
        <h1 className="mt-6 text-3xl font-extrabold text-(--text-primary) tracking-tight sm:text-5xl">
          LookSphere <span className="hero-text">Technical Articles</span>
        </h1>
        <p className="mt-4 text-sm text-(--text-secondary) leading-relaxed sm:text-lg md:text-xl">
          Engineering notes on LookSphere's architecture, product decisions, and
          the work behind its public pages.
        </p>
        <div className="mt-5 flex items-center gap-3 border-t border-(--border-normal) pt-4 text-sm text-(--text-secondary)">
          {DEVELOPER_IDENTITY.profileImageUrl && !authorImgFailed ? (
            <img
              src={DEVELOPER_IDENTITY.profileImageUrl}
              alt={DEVELOPER_IDENTITY.profileImageAlt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setAuthorImgFailed(true)}
              className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-(--primary-500)"
            />
          ) : null}
          <p>
            Written by{" "}
            <span className="font-semibold text-(--primary-500)">
              {DEVELOPER_IDENTITY.name}
            </span>
            ,{" "}
            {DEVELOPER_IDENTITY.role}.
          </p>
        </div>
      </header>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-(--text-muted)"
          />
          <input
            type="text"
            role="searchbox"
            id="articles-search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search technical articles"
            className="w-full rounded-lg border border-(--border-normal) bg-(--surface-card) py-1.5 pl-9 pr-9 text-sm text-(--text-primary) placeholder:text-(--text-muted) outline-2 -outline-offset-2 outline-transparent transition-colors duration-200 hover:outline-(--primary-500) focus:outline-(--primary-500)"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-(--text-muted) transition-colors hover:text-(--primary-500)"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div className="flex items-center justify-end gap-2 shrink-0">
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
              className="appearance-none rounded-lg border border-(--border-normal) bg-(--surface-card) py-1.5 pl-3 pr-8 text-sm text-(--text-primary) outline-2 -outline-offset-2 outline-transparent transition-colors duration-200 hover:outline-(--primary-500) focus:outline-(--primary-500)"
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
      </div>

      {filteredArticles.length ? (
        <div className="technical-articles-grid mt-4 grid gap-5">
          {filteredArticles.map((article) => (
            <Link
              key={article.id}
              to={`/articles/${article.id}`}
              aria-label={`Read article: ${article.title}`}
              className="group block rounded-2xl no-underline"
            >
              <article className="flex h-full flex-col rounded-2xl border border-(--border-normal) bg-(--surface-card) px-2 xsm:px-4 py-4 xsm:py-6 outline-2 -outline-offset-2 outline-transparent transition-colors duration-200 hover:bg-(--surface-hover)/30 hover:outline-(--primary-500)">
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
      ) : (
        <div className="mt-6 rounded-2xl border border-(--border-normal) bg-(--surface-card) px-4 py-12 text-center">
          <p className="text-base font-medium text-(--text-primary)">
            No articles found matching &ldquo;{searchQuery.trim()}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="mt-4 cursor-pointer rounded-lg border border-(--border-normal) px-4 py-1.5 text-sm font-semibold text-(--primary-500) outline-2 -outline-offset-2 outline-transparent transition-colors hover:outline-(--primary-500) focus:outline-(--primary-500)"
          >
            Clear search
          </button>
        </div>
      )}
    </main>
  );
}
