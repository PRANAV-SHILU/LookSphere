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
    <main className="mx-auto my-8 w-full max-w-5xl px-4">
      <header className="liquid-glass rounded-2xl p-6 sm:p-10">
        <h1 className="text-3xl font-extrabold text-(--text-primary) sm:text-4xl">
          LookSphere Technical Articles
        </h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-(--text-secondary)">
          Notes and case studies on building LookSphere, its full-stack
          architecture, and the engineering decisions behind its public pages.
        </p>
        <p className="mt-3 text-sm text-(--text-secondary)">
          Written by{" "}
          <Link
            to={DEVELOPER_IDENTITY.profilePath}
            className="font-semibold text-(--primary-500) hover:underline"
          >
            {DEVELOPER_IDENTITY.name}
          </Link>
          , {DEVELOPER_IDENTITY.role}.
        </p>
      </header>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {TECHNICAL_ARTICLES.map((article) => (
          <article
            key={article.id}
            className="liquid-glass flex flex-col rounded-2xl p-6"
          >
            <p className="text-sm text-(--text-muted)">
              <time dateTime={article.publishedAt}>
                {new Date(`${article.publishedAt}T00:00:00`).toLocaleDateString(
                  undefined,
                  { year: "numeric", month: "long", day: "numeric" },
                )}
              </time>
            </p>
            <h2 className="mt-3 text-xl font-bold text-(--text-primary)">
              <Link
                to={`/articles/${article.id}`}
                className="text-(--text-primary) hover:text-(--primary-500)"
              >
                {article.title}
              </Link>
            </h2>
            <p className="mt-3 flex-1 leading-relaxed text-(--text-secondary)">
              {article.description}
            </p>
            <Link
              to={`/articles/${article.id}`}
              className="mt-5 w-fit font-semibold text-(--primary-500) hover:underline"
            >
              Read article
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
