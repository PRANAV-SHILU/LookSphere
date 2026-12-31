import { useRouteLoaderData } from "react-router-dom";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { HOME_DESCRIPTION } from "../utils/seoPageContent.js";
import { WaveDivider } from "../shared-components/SharedHomeComponents";
import { ScrollToTopButton } from "../shared-components/shared-components";
import HeroSection from "../components/home/HeroSection";
import WhyLookSphere from "../components/home/WhyLookSphere";
import HowItWorks from "../components/home/HowItWorks";
import SecurityPrivacy from "../components/home/SecurityPrivacy";
import WhatYouCanDo from "../components/home/WhatYouCanDo";
import AppShowcase from "../components/home/AppShowcase";
import ThemePreview from "../components/home/ThemePreview";
import ActivityFeed from "../components/home/ActivityFeed";
import ReleasesAndVision from "../components/home/ReleasesAndVision";
import SupportAndPolicies from "../components/home/SupportAndPolicies";
import TechStack from "../components/home/TechStack";
import FeaturedArticles from "../components/home/FeaturedArticles";
import CTASection from "../components/home/CTASection";

export default function Home() {
  const user = useRouteLoaderData("root");
  useDocumentMetadata(
    "LookSphere by Pranav Shilu — Social Media Platform",
    HOME_DESCRIPTION,
    false,
    { fullTitle: true },
  );

  return (
    <>
      <section className="flex-col gap-0 pb-8 z-0 w-full mx-auto relative flex items-center">
        <HeroSection user={user} />

        <WhyLookSphere />
        <HowItWorks />
        <WhatYouCanDo />
        <ReleasesAndVision />
        <WaveDivider className="mt-4" />

        <AppShowcase />
        <ThemePreview />
        <ActivityFeed />
        <WaveDivider className="mt-4" />

        <TechStack />
        <SecurityPrivacy />
        <FeaturedArticles />
        <SupportAndPolicies />

        <CTASection user={user} />
      </section>

      <ScrollToTopButton />
    </>
  );
}
