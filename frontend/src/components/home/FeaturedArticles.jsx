import { BookOpen, ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { CARD_HOVER, GLASS_SHADOW } from "../../utils/styles";
import {
  SectionHeading,
  CardGlow,
} from "../../shared-components/SharedHomeComponents";
import { TECHNICAL_ARTICLES } from "../../utils/technicalArticles.js";

export default function FeaturedArticles() {
  const featured = TECHNICAL_ARTICLES.slice(0, 3);

  return (
    <div className="py-10 w-full xsm:py-12 sm:py-16 md:py-20 3xl:py-24">
      <SectionHeading
        icon={BookOpen}
        title="Technical Articles"
        subtitle="Engineering deep dives, architecture notes, and release strategy written by Pranav Shilu while building LookSphere."
      />

      <div className="grid grid-cols-1 gap-3 w-full mdlg:grid-cols-3">
        {featured.map((article) => (
          <Link
            key={article.id}
            to={`/articles/${article.id}`}
            className={`liquid-glass py-5 px-4 xsm:px-5 rounded-2xl ${CARD_HOVER} transition-all duration-300 md:hover:-translate-y-1 md:hover:shadow-lg block group relative overflow-hidden`}
            style={{ ...GLASS_SHADOW, textDecoration: "none" }}
          >
            <CardGlow />
            <div className="flex-col z-10 h-full justify-between relative flex">
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider"
                    style={{
                      borderColor: "var(--primary-500)",
                      color: "var(--primary-500)",
                    }}
                  >
                    <BookOpen size={11} />
                    Article
                  </span>
                  {article.readingTimeMinutes ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-(--text-muted)">
                      <Clock size={12} />
                      {article.readingTimeMinutes} min read
                    </span>
                  ) : null}
                </div>
                <h3 className="mb-2.5 text-lg font-bold leading-snug text-(--text-primary) transition-colors group-hover:text-(--primary-500) sm:text-xl">
                  {article.title}
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-(--text-muted)">
                  {article.description}
                </p>
              </div>
              <div
                className="gap-1.5 text-sm font-bold flex items-center transition-transform group-hover:translate-x-1"
                style={{ color: "var(--primary-500)" }}
              >
                <span>Read article</span>
                <ArrowRight size={16} />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-6 flex justify-center">
        <Link
          to="/articles"
          className="inline-flex items-center gap-2 rounded-full border border-(--border-normal) px-5 py-2.5 text-sm font-semibold text-(--text-primary) no-underline outline-2 -outline-offset-2 outline-transparent transition-colors hover:text-(--primary-500) hover:outline-(--primary-500) focus:outline-(--primary-500)"
        >
          <span>Browse all {TECHNICAL_ARTICLES.length} technical articles</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
