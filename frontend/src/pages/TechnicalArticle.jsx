import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Info, ShieldCheck } from "lucide-react";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { BackButton } from "../shared-components/shared-components";
import { DEVELOPER_IDENTITY } from "../utils/developerIdentity.js";
import {
  createTechArticleStructuredData,
  getCanonicalUrl,
} from "../utils/seoMetadata.js";
import {
  getTechnicalArticle,
  getTechnicalArticleTextParts,
  TECHNICAL_ARTICLES,
} from "../utils/technicalArticles.js";

const HIGHLIGHT_VARIANTS = Object.freeze({
  privacy: {
    box: "article-callout-privacy",
    badge: "article-callout-badge-privacy",
    Icon: ShieldCheck,
    defaultLabel: "Privacy Note",
  },
  seo: {
    box: "article-callout-seo",
    badge: "article-callout-badge-seo",
    Icon: Info,
    defaultLabel: "SEO Note",
  },
  note: {
    box: "article-callout-note",
    badge: "article-callout-badge-note",
    Icon: Info,
    defaultLabel: "Important Note",
  },
});

function getHighlightVariant(type) {
  return HIGHLIGHT_VARIANTS[type] || HIGHLIGHT_VARIANTS.note;
}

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
      keywords: article?.tags,
      articleTags: article?.tags,
      articleAuthor: article ? DEVELOPER_IDENTITY.name : null,
      publishedTime: article?.publishedAt,
      structuredData,
    },
  );

  if (!article) {
    return (
      <main className="mx-auto my-12 w-full max-w-full overflow-hidden">
        <div className="mb-6">
          <BackButton to="/articles" label="Back to Articles" />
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

  const articleIndex = TECHNICAL_ARTICLES.findIndex(
    (entry) => entry.id === article.id,
  );
  const previousArticle =
    articleIndex > 0 ? TECHNICAL_ARTICLES[articleIndex - 1] : null;
  const nextArticle =
    articleIndex >= 0 && articleIndex < TECHNICAL_ARTICLES.length - 1
      ? TECHNICAL_ARTICLES[articleIndex + 1]
      : null;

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
            <BackButton to="/articles" label="Back to Articles" />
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
          {article.sections.map((section) => {
            const sectionVariant = section.highlight
              ? getHighlightVariant(section.highlightType)
              : null;
            const SectionIcon = sectionVariant?.Icon;
            return (
            <section
              key={section.heading}
              className={
                sectionVariant
                  ? `${sectionVariant.box} rounded-2xl p-5 sm:p-6`
                  : undefined
              }
            >
              {sectionVariant ? (
                <div
                  className={`${sectionVariant.badge} mb-2.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider`}
                >
                  <SectionIcon size={14} aria-hidden="true" />
                  <span>
                    {section.highlightLabel || sectionVariant.defaultLabel}
                  </span>
                </div>
              ) : null}
              <h2 className="text-xl font-bold text-(--text-primary)">
                {section.heading}
              </h2>
              {section.paragraphs?.length ? (
                <div className="mt-3 space-y-4 leading-relaxed text-(--text-secondary)">
                  {section.paragraphs.map((paragraph) => {
                    if (typeof paragraph === "string") {
                      return (
                        <p key={paragraph}>{renderArticleText(paragraph)}</p>
                      );
                    }
                    if (paragraph.highlight) {
                      const variant = getHighlightVariant(
                        paragraph.highlightType,
                      );
                      const BadgeIcon = variant.Icon;
                      return (
                        <div
                          key={paragraph.text}
                          className={`${variant.box} rounded-xl p-4 sm:p-5`}
                        >
                          <div
                            className={`${variant.badge} mb-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider`}
                          >
                            <BadgeIcon size={13} aria-hidden="true" />
                            <span>
                              {paragraph.label || variant.defaultLabel}
                            </span>
                          </div>
                          <p>{renderArticleText(paragraph.text)}</p>
                        </div>
                      );
                    }
                    return (
                      <p key={paragraph.text}>
                        {renderArticleText(paragraph.text)}
                      </p>
                    );
                  })}
                </div>
              ) : null}
              {section.lists?.map((list, listIndex) => {
                const ListTag = list.ordered ? "ol" : "ul";
                return (
                  <div
                    key={list.title || `${section.heading}-list-${listIndex}`}
                    className="mt-4"
                  >
                    {list.title ? (
                      <h3 className="mb-2 text-sm font-semibold text-(--text-primary)">
                        {list.title}
                      </h3>
                    ) : null}
                    <ListTag
                      className={`space-y-2 pl-5 leading-relaxed text-(--text-secondary) ${
                        list.ordered ? "list-decimal" : "list-disc"
                      }`}
                    >
                      {list.items.map((item) => (
                        <li key={item}>{renderArticleText(item)}</li>
                      ))}
                    </ListTag>
                  </div>
                );
              })}
              {section.tables?.map((table, tableIndex) => (
                <div
                  key={table.caption || `${section.heading}-table-${tableIndex}`}
                  className="mt-5 overflow-x-auto rounded-xl border border-(--border-normal)"
                >
                  <table className="w-full min-w-120 border-collapse text-left text-sm">
                    {table.caption ? (
                      <caption className="border-b border-(--border-normal) bg-(--surface-hover)/30 px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-(--text-muted)">
                        {table.caption}
                      </caption>
                    ) : null}
                    <thead>
                      <tr className="border-b border-(--border-normal) bg-(--surface-hover)/20">
                        {table.headers.map((header) => (
                          <th
                            key={header}
                            scope="col"
                            className="px-4 py-3 font-semibold text-(--text-primary)"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {table.rows.map((row, rowIndex) => (
                        <tr
                          key={rowIndex}
                          className="border-b border-(--border-normal) last:border-b-0 hover:bg-(--surface-hover)/20"
                        >
                          {row.map((cell, cellIndex) => (
                            <td
                              key={cellIndex}
                              className="px-4 py-3 align-top text-(--text-secondary)"
                            >
                              {renderArticleText(cell)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
              {section.codeBlocks?.map((block, blockIndex) => (
                <figure
                  key={block.label || `${section.heading}-code-${blockIndex}`}
                  className="mt-5 overflow-hidden rounded-xl border border-(--border-normal) bg-slate-950 text-slate-100"
                >
                  {(block.label || block.language) && (
                    <figcaption className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300">
                      <span className="font-medium">
                        {block.label || "Code example"}
                      </span>
                      {block.language ? (
                        <span className="uppercase tracking-wider text-slate-400">
                          {block.language}
                        </span>
                      ) : null}
                    </figcaption>
                  )}
                  <pre className="overflow-x-auto p-4 text-xs leading-relaxed sm:text-sm">
                    <code
                      className={
                        block.language ? `language-${block.language}` : undefined
                      }
                    >
                      {block.code}
                    </code>
                  </pre>
                </figure>
              ))}
            </section>
            );
          })}
        </div>

        {previousArticle || nextArticle ? (
          <nav
            aria-label="Article series navigation"
            className="grid gap-3 border-t border-(--border-normal) py-6 sm:grid-cols-2"
          >
            {previousArticle ? (
              <Link
                to={`/articles/${previousArticle.id}`}
                className="group flex flex-col rounded-xl border border-(--border-normal) p-4 no-underline outline-1 -outline-offset-1 outline-transparent transition-colors hover:bg-(--surface-hover)/30 hover:outline-(--primary-500)"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-(--text-muted)">
                  <ArrowLeft
                    size={14}
                    className="transition-transform group-hover:-translate-x-0.5"
                  />
                  Previous Article
                </span>
                <span className="mt-1.5 text-sm font-semibold text-(--primary-500)">
                  {previousArticle.title}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}
            {nextArticle ? (
              <Link
                to={`/articles/${nextArticle.id}`}
                className="group flex flex-col rounded-xl border border-(--border-normal) p-4 text-left no-underline outline-1 -outline-offset-1 outline-transparent transition-colors hover:bg-(--surface-hover)/30 hover:outline-(--primary-500) sm:items-end sm:text-right"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-(--text-muted)">
                  Next Article
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </span>
                <span className="mt-1.5 text-sm font-semibold text-(--primary-500)">
                  {nextArticle.title}
                </span>
              </Link>
            ) : null}
          </nav>
        ) : null}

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
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
            <Link
              to="/articles"
              className="inline-block font-semibold text-(--primary-500) hover:underline"
            >
              All technical articles
            </Link>
            <nav
              aria-label={`Connect with ${DEVELOPER_IDENTITY.name}`}
              className="flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              <a
                href={DEVELOPER_IDENTITY.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-(--primary-500) hover:underline"
              >
                LinkedIn
              </a>
              <a
                href={DEVELOPER_IDENTITY.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-(--primary-500) hover:underline"
              >
                GitHub
              </a>
            </nav>
          </div>
        </footer>
      </article>
    </main>
  );
}
