import { MapPin } from "lucide-react";
import { CARD_HOVER, GLASS_SHADOW } from "../../utils/styles";
import {
  SectionHeading,
  CardGlow,
} from "../../shared-components/SharedHomeComponents";
import { ABOUT_JOURNEY } from "../../utils/aboutData";

export default function AboutJourney() {
  return (
    <div className="py-10 w-full xsm:py-12 sm:py-16 md:py-20 3xl:py-24">
      <SectionHeading
        icon={MapPin}
        title="The Journey"
        subtitle="From a simple auth app to a full social media platform — here's how LookSphere evolved."
      />

      <div className="w-full relative">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lgxl:grid-cols-4 sm:gap-5">
          {ABOUT_JOURNEY.map((milestone) => (
            <div
              key={milestone.step}
              className={`${CARD_HOVER} liquid-glass rounded-2xl p-4 sm:p-5 flex flex-col h-full`}
              style={GLASS_SHADOW}
            >
              <CardGlow />

              <div className="relative flex flex-col h-full">
                {/* Step badge */}
                <div
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-white font-extrabold text-sm sm:text-base shadow-lg mb-4 shrink-0 bg-linear-to-br ${milestone.accent}`}
                >
                  {milestone.step}
                </div>

                {/* Period badge */}
                <span
                  className="px-2.5 py-1 mb-2 text-xs font-semibold rounded-lg uppercase tracking-wider inline-block w-fit"
                  style={{
                    backgroundColor: "var(--surface-input)",
                    color: "var(--primary-500)",
                  }}
                >
                  {milestone.period}
                </span>

                <h3 className="mb-2 text-lg font-bold text-(--text-primary) sm:text-xl">
                  {milestone.title}
                </h3>

                <p className="text-sm text-(--text-muted) sm:text-base leading-relaxed">
                  {milestone.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
