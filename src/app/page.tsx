import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { Hero } from "@/components/home/Hero";
import { AboutSummary } from "@/components/home/AboutSummary";
import { StatsBar } from "@/components/home/StatsBar";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { IndustriesStrip } from "@/components/home/IndustriesStrip";
import { WorksWithBand } from "@/components/home/WorksWithBand";
import { WhyLionSwitch } from "@/components/home/WhyLionSwitch";
import { FutureBand } from "@/components/home/FutureBand";
import { LiveDashboardSection } from "@/components/home/LiveDashboardSection";
import { HipaaBand } from "@/components/home/HipaaBand";
import { Testimonials } from "@/components/home/Testimonials";
import { ReadyToSwitchCta } from "@/components/home/ReadyToSwitchCta";
import { HomeFaq } from "@/components/home/HomeFaq";

export const metadata: Metadata = pageMetadata({
  title: "Lion Switch — Enterprise Cloud Communications | Brooklyn, NY",
  description:
    "Cloud business phone, UCaaS, contact center and messaging from Lion Switch in Brooklyn, NY, with white-glove service and a 99.999% uptime SLA.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <AboutSummary />
      <ServicesOverview />
      <IndustriesStrip />
      <HipaaBand />
      <WhyLionSwitch />
      <Testimonials />
      <FutureBand />
      <LiveDashboardSection />
      <WorksWithBand />
      <ReadyToSwitchCta />
      <HomeFaq />
    </>
  );
}

