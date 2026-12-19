import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { DEVELOPER_IDENTITY } from "../utils/developerIdentity.js";
import {
  createTechArticleStructuredData,
  getCanonicalUrl,
} from "../utils/seoMetadata.js";
import {
  getTechnicalArticle,
  getTechnicalArticleTextParts,
} from "../utils/technicalArticles.js";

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
      <main className="mx-auto my-12 w-full max-w-full overflow-hidden">
        <div className="mb-6">
          <Link
            to="/articles"
            className="group inline-flex items-center gap-2 text-sm font-semibold no-underline transition-colors"
            style={{ color: "white" }}
            onMouseEnter={(event) =>
              (event.currentTarget.style.color = "var(--primary-500)")
            }
            onMouseLeave={(event) =>
              (event.currentTarget.style.color = "white")
            }
            onFocus={(event) =>
              (event.currentTarget.style.color = "var(--primary-500)")
            }
            onBlur={(event) =>
              (event.currentTarget.style.color = "white")
            }
          >
            <ArrowLeft
              size={16}
              className="transition-transform duration-200 group-hover:-translate-x-1"
            />
            Back to Articles
          </Link>
        </div>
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

  const renderArticleText = (text) =>
    getTechnicalArticleTextParts(text).map((part, index) =>
      part.href ? (
        <Link
          key={index}
          to={part.href}
          className="font-medium text-(--primary-500) underline decoration-transparent hover:decoration-current"
        >
          {part.text}
        </Link>
      ) : (
        <span key={index}>{part.text}</span>
      ),
    );

  return (
    <main className="mx-auto mb-8 w-full max-w-full overflow-hidden">
      <article className="rounded-2xl border border-(--border-normal) bg-(--surface-card) px-3 xsm:px-4 py-8 md:p-8 lg:p-10">
        <header className="border-b border-(--border-normal) pb-6">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-sm text-(--text-muted)">
              <time dateTime={article.publishedAt}>
                {new Date(`${article.publishedAt}T00:00:00`).toLocaleDateString(
                  undefined,
                  { year: "numeric", month: "long", day: "numeric" },
                )}
              </time>
            </p>
            <Link
              to="/articles"
              className="group inline-flex items-center gap-2 text-sm font-semibold no-underline transition-colors"
              style={{ color: "white" }}
              onMouseEnter={(event) =>
                (event.currentTarget.style.color = "var(--primary-500)")
              }
              onMouseLeave={(event) =>
                (event.currentTarget.style.color = "white")
              }
              onFocus={(event) =>
                (event.currentTarget.style.color = "var(--primary-500)")
              }
              onBlur={(event) =>
                (event.currentTarget.style.color = "white")
              }
            >
              <ArrowLeft
                size={16}
                className="transition-transform duration-200 group-hover:-translate-x-1"
              />
              Back to Articles
            </Link>
          </div>
          <h1
            className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl"
            style={{ color: "var(--primary-500)" }}
          >
            {article.title}
          </h1>
          <p className="mt-4 leading-relaxed text-(--text-secondary)">
            {renderArticleText(article.intro)}
          </p>
          <div className="mt-4 flex items-center justify-between gap-3 text-sm text-(--text-secondary)">
            <p>
              By{" "}
              <span className="font-semibold text-(--primary-500)">
                {DEVELOPER_IDENTITY.name}
              </span>
            </p>
            {article.readingTimeMinutes ? (
              <span className="font-semibold text-(--primary-500)">
                {article.readingTimeMinutes} min read
              </span>
            ) : null}
          </div>
        </header>

        <div className="space-y-8 py-7">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-bold text-(--text-primary)">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4 leading-relaxed text-(--text-secondary)">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{renderArticleText(paragraph)}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <footer className="border-t border-(--border-normal) pt-6">
          <p className="leading-relaxed text-(--text-secondary)">
            This article is part of the LookSphere project by{" "}
            <span className="font-semibold text-(--primary-500)">
              {DEVELOPER_IDENTITY.name}
            </span>
            .
          </p>
          {article.relatedLinks?.length ? (
            <nav
              aria-label="Related LookSphere pages"
              className="mt-4 flex flex-wrap gap-x-5 gap-y-2"
            >
              {article.relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="font-semibold text-(--primary-500) hover:underline"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          ) : null}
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
