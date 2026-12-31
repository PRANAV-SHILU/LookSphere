import { useEffect, useMemo } from "react";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import {
  createAboutPageStructuredData,
  getCanonicalUrl,
} from "../utils/seoMetadata.js";
import { WaveDivider } from "../shared-components/SharedHomeComponents";
import { BackButton } from "../shared-components/shared-components";
import AboutHero from "../components/about/AboutHero";
import AboutJourney from "../components/about/AboutJourney";
import AboutFeatures from "../components/about/AboutFeatures";
import AboutTechStack from "../components/about/AboutTechStack";
import AboutDeveloper from "../components/about/AboutDeveloper";

export default function About() {
  const structuredData = useMemo(
    () =>
      createAboutPageStructuredData(
        getCanonicalUrl(window.location),
        "About Pranav Shilu & Our MERN Stack · LookSphere",
        "Learn about LookSphere and the story behind its creation. Discover the mission of this modern social media platform built from scratch by Pranav Shilu.",
      ),
    [],
  );

  useDocumentMetadata(
    "About Pranav Shilu & Our MERN Stack",
    "Learn about LookSphere and the story behind its creation. Discover the mission of this modern social media platform built from scratch by Pranav Shilu.",
    false,
    { structuredData },
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="flex-col gap-0 pb-8 z-0 w-full relative flex items-center">
      {/* Back Button */}
      <div className="mb-4 w-full">
        <BackButton />
      </div>

      <AboutHero />

      <AboutJourney />
      <AboutFeatures />
      <WaveDivider className="mt-4" />

      <AboutTechStack />
      <AboutDeveloper />
    </section>
  );
}
