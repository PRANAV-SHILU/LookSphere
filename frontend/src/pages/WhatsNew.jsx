import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { LAST_UPDATED } from "../utils/staticPageData";
import {
  getWhatsNewIsoDate,
  WHATS_NEW_DATA,
  WHATS_NEW_SEO_TAGS,
} from "../utils/whatsNewData.js";
import {
  createWhatsNewStructuredData,
  getCanonicalUrl,
} from "../utils/seoMetadata.js";
import { CardGlow } from "../shared-components/SharedHomeComponents";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { BackButton } from "../shared-components/shared-components";
import {
  Star,
  Wrench,
  Sparkles,
  CheckCircle,
  ArrowRight,
  Zap,
  ShieldAlert,
  BookOpen,
  Scale,
} from "lucide-react";

const GLASS_SHADOW = {
  boxShadow:
    "inset 0 1px 1px rgba(255, 255, 255, 0.1), inset 0 -1px 1px rgba(0, 0, 0, 0.3), 0 4px 6px rgba(0, 0, 0, 0.3)",
};

const getTagIcon = (tag) => {
  switch (tag) {
    case "Critical":
      return <ShieldAlert size={16} className="text-rose-400" />;
    case "Feature":
      return <Star size={16} className="text-yellow-400" />;
    case "Bugfix":
      return <Wrench size={16} className="text-red-400" />;
    case "Enhancement":
      return <Sparkles size={16} className="text-green-400" />;
    case "Performance":
      return <Zap size={16} className="text-blue-400" />;
    case "Information":
      return <BookOpen size={16} className="text-cyan-400" />;
    case "Legal":
      return <Scale size={16} className="text-purple-400" />;
    default:
      return <CheckCircle size={16} className="text-blue-400" />;
  }
};

const getTagColor = (tag) => {
  switch (tag) {
    case "Critical":
      return "bg-rose-500/15 text-rose-400 border-rose-500/30 shadow-[0_0_12px_rgba(244,63,94,0.2)]";
    case "Feature":
      return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
    case "Bugfix":
      return "bg-red-500/10 text-red-400 border-red-500/20";
    case "Enhancement":
      return "bg-green-500/10 text-green-400 border-green-500/20";
    case "Performance":
      return "bg-blue-500/10 text-blue-400 border-blue-500/20";
    case "Information":
      return "bg-cyan-500/10 text-cyan-400 border-cyan-500/20";
    case "Legal":
      return "bg-purple-500/10 text-purple-400 border-purple-500/20";
    default:
      return "bg-blue-500/10 text-blue-400 border-blue-500/20";
  }
};

export default function WhatsNew() {
  const structuredData = useMemo(
    () =>
      createWhatsNewStructuredData(
        WHATS_NEW_DATA,
        getCanonicalUrl(window.location),
        "What's New — Platform Updates & Changelog · LookSphere",
        "Check out the latest features, updates, and release notes for LookSphere. See what developer Pranav Shilu has recently added to improve your experience.",
      ),
    [],
  );

  useDocumentMetadata(
    "What's New — Platform Updates & Changelog",
    "Check out the latest features, updates, and release notes for LookSphere. See what developer Pranav Shilu has recently added to improve your experience.",
    false,
    {
      keywords: WHATS_NEW_SEO_TAGS,
      structuredData,
    },
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pb-12 w-full min-h-screen mx-auto md:pb-16 animate-in fade-in duration-500">
      {/* Back Button */}
      <div className="mb-6 w-full justify-between md:mb-10 flex items-center">
        <BackButton />
        <span className="px-3 py-1 text-[10px] font-semibold rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-600 sm:text-xs uppercase tracking-wider dark:text-blue-400">
          Last Updated: {LAST_UPDATED}
        </span>
      </div>

      {/* Header Section */}
      <header className="mb-16 text-center md:mb-24">
        <h1 className="mb-6 text-5xl font-black md:text-6xl lg:text-7xl tracking-tight">
          <span className="text-transparent bg-clip-text bg-linear-to-r from-(--primary-400) to-(--primary-600) drop-shadow-sm">
            What's New
          </span>
        </h1>
        <p className="text-sm sm:text-lg md:text-xl text-(--text-secondary) mx-auto font-medium">
          Stay up to date with the latest features, improvements, and bug fixes
          on LookSphere.
        </p>
      </header>

      {/* Timeline Section */}
      <div className="relative border-l-2 border-(--border-light)  md:ml-8 pb-12 space-y-16">
        {WHATS_NEW_DATA.map((release) => {
          const isoDate = getWhatsNewIsoDate(release.date);
          return (
          <article
            key={release.id}
            id={release.id}
            aria-labelledby={`${release.id}-title`}
            className="relative scroll-mt-24 pl-5 md:pl-12"
          >
            {/* Timeline Dot */}
            <div
              className={`absolute -left-2.75 top-0 w-5 h-5 rounded-full ${release.isCritical ? "bg-rose-500 shadow-[0_0_14px_rgba(244,63,94,0.7)]" : "bg-(--primary-500) shadow-[0_0_10px_rgba(59,130,246,0.5)]"} border-4 border-(--background) z-10`}
            />

            {/* Release Header */}
            <header className="mb-8">
              <h2
                id={`${release.id}-title`}
                className="text-2xl md:text-3xl font-bold text-(--text-primary) mb-2"
              >
                {release.title}
              </h2>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-wrap">
                <time
                  dateTime={isoDate || undefined}
                  className={`inline-flex justify-center items-center shrink-0 min-w-28.75 text-sm font-semibold ${release.isCritical ? "text-rose-400 bg-rose-500/10 border-rose-500/25" : "text-(--primary-400) bg-(--primary-500)/10 border-(--primary-500)/20"} px-3 py-1 rounded-full border`}
                >
                  {release.date}
                </time>
                {release.isCritical && (
                  <span className="inline-flex items-center gap-1.5 shrink-0 text-xs font-bold uppercase tracking-wider text-rose-400 bg-rose-500/15 px-3 py-1 rounded-full border border-rose-500/30 shadow-[0_0_10px_rgba(244,63,94,0.2)]">
                    <ShieldAlert size={13} />
                    Critical Security Advisory
                  </span>
                )}
                <span className="text-sm text-(--text-muted)">
                  {release.description}
                </span>
              </div>
            </header>

            {/* Release Updates */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {release.updates.map((update, uIdx) => (
                <section
                  key={uIdx}
                  id={`${release.id}-${uIdx + 1}`}
                  className="liquid-glass scroll-mt-24 rounded-3xl py-5 px-3 xsm:px-4 md:p-8 relative overflow-hidden transition-all duration-300 md:hover:-translate-y-1 md:hover:shadow-2xl group flex flex-col h-full"
                  style={GLASS_SHADOW}
                >
                  <CardGlow />

                  <div className="flex items-start gap-2 mb-4 relative z-10 flex-wrap">
                    <div
                      className={`shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded-lg border ${getTagColor(update.tag)}`}
                    >
                      {getTagIcon(update.tag)}
                      <span className="text-xs font-bold uppercase tracking-wider">
                        {update.tag}
                      </span>
                    </div>
                    {update.page && (
                      <div className="shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded-lg border bg-violet-500/10 text-violet-400 border-violet-500/20">
                        <span className="text-xs font-bold uppercase tracking-wider">
                          {update.page}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="relative z-10 grow">
                    <h3 className="text-xl font-bold text-(--text-primary) mb-3">
                      {update.title}
                    </h3>
                    <p className="text-(--text-secondary) text-sm sm:text-base leading-relaxed mb-6">
                      {update.description}
                    </p>
                  </div>

                  {update.link && (
                    <div className="relative z-10 mt-auto pt-4 border-t border-(--border-light)">
                      <Link
                        to={update.link}
                        aria-label={`Explore ${update.title}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-(--primary-400) hover:text-(--primary-300) transition-colors group/link"
                      >
                        Explore Feature
                        <ArrowRight
                          size={16}
                          className="transition-transform duration-300 group-hover/link:translate-x-1"
                        />
                      </Link>
                    </div>
                  )}

                  {update.scrollToFooter && (
                    <div className="relative z-10 mt-auto pt-4 border-t border-(--border-light)">
                      <button
                        onClick={() => {
                          window.scrollTo({
                            top: document.documentElement.scrollHeight,
                            behavior: "smooth",
                          });
                        }}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-(--primary-400) hover:text-(--primary-300) transition-colors group/link cursor-pointer"
                      >
                        View Footer
                        <ArrowRight
                          size={16}
                          className="transition-transform duration-300 group-hover/link:translate-x-1 rotate-90"
                        />
                      </button>
                    </div>
                  )}
                </section>
              ))}
            </div>
          </article>
          );
        })}
      </div>
    </main>
  );
}
