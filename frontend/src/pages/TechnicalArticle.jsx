import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { DEVELOPER_IDENTITY } from "../utils/developerIdentity.js";
import {
  createTechArticleStructuredData,
  getCanonicalUrl,
} from "../utils/seoMetadata.js";
import { getTechnicalArticle } from "../utils/technicalArticles.js";

export default function TechnicalArticle() {
  const { id } = useParams();
  const article = getTechnicalArticle(id);
  const canonicalUrl = getCanonicalUrl(window.location);
  const structuredData = useMemo(
    () =>
      article
        ? createTechArticleStructuredData(
            article,
            canonicalUrl,
            window.location.origin,
          )
        : null,
    [article, canonicalUrl],
  );

  useDocumentMetadata(
    article?.title || "Article not found",
    article?.description || "This LookSphere technical article could not be found.",
    !article,
    {
      imageAlt: article?.title || "LookSphere technical article",
      openGraphType: "article",
      structuredData,
    },
  );

  if (!article) {
    return (
      <main className="mx-auto my-12 w-full max-w-3xl px-4">
        <h1 className="text-3xl font-bold text-(--text-primary)">
          Article not found
        </h1>
        <p className="mt-3 text-(--text-secondary)">
          This article is not available.
        </p>
        <Link
          to="/articles"
          className="mt-5 inline-block font-semibold text-(--primary-500) hover:underline"
        >
          Browse technical articles
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto my-8 w-full max-w-4xl px-4">
      <article className="liquid-glass rounded-2xl p-6 sm:p-10">
        <header className="border-b border-(--border-normal) pb-6">
          <p className="text-sm text-(--text-muted)">
            <time dateTime={article.publishedAt}>
              {new Date(`${article.publishedAt}T00:00:00`).toLocaleDateString(
                undefined,
                { year: "numeric", month: "long", day: "numeric" },
              )}
            </time>
          </p>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight text-(--text-primary) sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-4 leading-relaxed text-(--text-secondary)">
            {article.intro}
          </p>
          <p className="mt-4 text-sm text-(--text-secondary)">
            By{" "}
            <Link
              to={DEVELOPER_IDENTITY.profilePath}
              className="font-semibold text-(--primary-500) hover:underline"
            >
              {DEVELOPER_IDENTITY.name}
            </Link>
          </p>
        </header>

        <div className="space-y-8 py-7">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-bold text-(--text-primary)">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4 leading-relaxed text-(--text-secondary)">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <footer className="border-t border-(--border-normal) pt-6">
          <p className="leading-relaxed text-(--text-secondary)">
            This article is part of the LookSphere project by{" "}
            <Link
              to={DEVELOPER_IDENTITY.profilePath}
              className="font-semibold text-(--primary-500) hover:underline"
            >
              {DEVELOPER_IDENTITY.name}
            </Link>
            .
          </p>
          <Link
            to="/articles"
            className="mt-4 inline-block font-semibold text-(--primary-500) hover:underline"
          >
            All technical articles
          </Link>
        </footer>
      </article>
    </main>
  );
}
