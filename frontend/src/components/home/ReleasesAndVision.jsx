import { Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { CARD_HOVER, GLASS_SHADOW } from "../../utils/styles";
import {
  SectionHeading,
  CardGlow,
} from "../../shared-components/SharedHomeComponents";
import { releasesAndVisionData } from "../../utils/HomeStaticData";

export default function ReleasesAndVision() {

  return (
    <div className="py-10 w-full xsm:py-12 sm:py-16 md:py-20 3xl:py-24">
      <SectionHeading
        icon={Sparkles}
        title="Releases & Vision"
        subtitle="Stay in the loop with LookSphere's latest releases, future milestones, and our mission."
      />

      <div className="grid grid-cols-1 gap-3 w-full mdlg:grid-cols-3">
        {releasesAndVisionData.map((card) => {
          const IconComponent = card.icon;
          return (
            <Link
              key={card.title}
              to={card.link}
              className={`liquid-glass py-5 px-4 xsm:px-5 rounded-2xl ${CARD_HOVER} transition-all duration-300 md:hover:-translate-y-1 md:hover:shadow-lg block group relative overflow-hidden`}
              style={{ ...GLASS_SHADOW, textDecoration: "none" }}
            >
              <CardGlow />
              <div className="flex-col z-10 h-full justify-between relative flex">
                <div>
                  <div className="mb-6 justify-between flex items-start">
                    <div
                      className="w-12 h-12 rounded-2xl justify-center border border-white/5 sm:w-16 sm:h-16 flex items-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                      style={{ backgroundColor: `${card.color}15`, color: card.color }}
                    >
                      <IconComponent className="w-6 h-6 sm:w-8 sm:h-8" />
                    </div>
                    <span
                      className="px-2.5 py-1 text-[10px] font-extrabold rounded-md border uppercase tracking-wider"
                      style={{
                        borderColor: `${card.color}30`,
                        color: card.color,
                        backgroundColor: `${card.color}10`
                      }}
                    >
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="mb-3 text-lg font-bold text-(--text-primary) sm:text-xl">
                    {card.title}
                  </h3>
                  <p className="mb-5 text-sm text-(--text-muted) sm:text-base leading-relaxed">
                    {card.description}
                  </p>
                </div>
                <div
                  className="gap-1.5 text-sm font-bold flex items-center group-hover:translate-x-1 transition-transform"
                  style={{ color: "var(--primary-500)" }}
                >
                  <span>Check out {card.badge}</span>
                  <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm">
        <Link
          to="/articles/looksphere-release-notes-2026"
          className="inline-flex items-center gap-1.5 font-semibold text-(--primary-500) no-underline hover:underline"
        >
          <span>Read the Oct–Dec 2026 Platform Updates recap</span>
          <ArrowRight size={14} />
        </Link>
        <Link
          to="/articles/looksphere-features-and-roadmap"
          className="inline-flex items-center gap-1.5 font-semibold text-(--text-secondary) no-underline transition-colors hover:text-(--primary-500)"
        >
          <span>Shipped work vs. roadmap</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
