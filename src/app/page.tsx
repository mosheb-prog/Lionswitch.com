import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { Hero } from "@/components/home/Hero";
import { AboutSummary } from "@/components/home/AboutSummary";
import { StatsBar } from "@/components/home/StatsBar";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { WorksWithBand } from "@/components/home/WorksWithBand";
import { WhyLionSwitch } from "@/components/home/WhyLionSwitch";
import { Onboarding } from "@/components/home/Onboarding";
import { FutureBand } from "@/components/home/FutureBand";
import { LiveDashboardSection } from "@/components/home/LiveDashboardSection";
import { ReadyToSwitchCta } from "@/components/home/ReadyToSwitchCta";

export const metadata: Metadata = pageMetadata({
  title: "Lion Switch — Enterprise Cloud Communications | Brooklyn, NY",
  description:
    "Cloud business phone, UCaaS, contact center and messaging from Lion Switch in Brooklyn, NY, with a financially backed 99.999% uptime SLA and 24/6 live support.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <AboutSummary />
      <ServicesOverview />
      <WhyLionSwitch />
      <Onboarding />
      <FutureBand />
      <LiveDashboardSection />
      <WorksWithBand />
      <ReadyToSwitchCta />
    </>
  );
}

