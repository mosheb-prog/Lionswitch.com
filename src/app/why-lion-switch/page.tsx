import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SignalNetwork } from "@/components/ui/SignalNetwork";
import { StatsBar } from "@/components/home/StatsBar";
import { Onboarding } from "@/components/home/Onboarding";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { COMPANY, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  title: "Why Lion Switch",
  description:
    "Family-run in Brooklyn: personal service, a financially backed 99.999% uptime SLA, custom call flows at no extra charge, on-site training and 24/6 live support.",
  path: "/why-lion-switch",
});

const SERVICE = [
  {
    title: "A real team that knows you",
    body: "You get personal service from the Lion Switch team, not a call center reading a script or a ticket number in a queue.",
    big: true,
  },
  {
    title: "Your numbers, moved for you",
    body: "We handle number porting with your old provider, so your customers keep calling the numbers they already know.",
  },
  {
    title: "We handle the details",
    body: "Send us your holiday dates, or just upload the schedule you already send out, and we set up your greetings.",
  },
  {
    title: "See every call, live",
    body: "The Lion Switch Live Dashboard is built for business owners, not telecom technicians, with missed-call follow-ups so nobody slips through.",
  },
  {
    title: "Ready for what's next",
    body: "Optional AI summaries after every call, and a read-only connection to the AI assistant you already use.",
    wide: true,
  },
];

export default function WhyLionSwitchPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "Why Lion Switch", url: `${SITE_URL}/why-lion-switch` },
        ])}
      />

      <section className="signal-bg hero-edge relative overflow-hidden bg-ink text-on-dark">
        <SignalNetwork />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
          <p className="hero-in eyebrow">Why Lion Switch</p>
          <h1 className="hero-in display mx-auto mt-5 max-w-5xl text-5xl sm:text-6xl lg:text-7xl" style={{ animationDelay: "80ms" }}>
            Built in Brooklyn. <span className="sig-sheen">Powered by purpose.</span>
          </h1>
          <p className="hero-in mx-auto mt-6 max-w-2xl text-lg text-on-dark-2 sm:text-xl" style={{ animationDelay: "160ms" }}>
            Enterprise power with personal service, because your business deserves better than a call center.
          </p>
          <div className="hero-in mt-9 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "240ms" }}>
            <Button href="/contact#demo" variant="primary">
              Schedule a Free Demo
            </Button>
            <Button href={COMPANY.phoneHref} variant="ghostOnDark">
              {COMPANY.phoneDisplay}
            </Button>
          </div>
        </div>
      </section>

      <Section>
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">Our story</p>
            <h2 className="display mt-4 text-4xl text-ink sm:text-5xl">It started around a kitchen table.</h2>
          </Reveal>
          <Reveal delayMs={80} className="space-y-5 text-lg leading-relaxed text-text">
            <p>
              {COMPANY.name} started as a family conversation around a kitchen table in Brooklyn, NY. The idea was
              simple: build the kind of phone company we would want to call.
            </p>
            <p>
              Today we power more than 100,000 seats worldwide and serve businesses in all 50 states and
              internationally. We are still family-run, and we still answer the phone.
            </p>
          </Reveal>
        </div>
      </Section>

      <StatsBar />

      <Section className="bg-soft">
        <Reveal>
          <SectionHeading
            eyebrow="Service that sets us apart"
            title="How good service should feel"
            description="We don't just sell you phone lines. We take care of them, and of you."
          />
        </Reveal>
        <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE.map((item, i) => (
            <Reveal key={item.title} delayMs={(i % 3) * 80} className={item.big ? "sm:col-span-2 lg:row-span-2" : "wide" in item ? "sm:col-span-2" : ""}>
              <div className={`hover-lift flex h-full flex-col rounded-[2rem] border p-7 ${item.big ? "card-warm justify-end sm:p-10" : "bg-white"}`}>
                <h3 className={`font-bold ${item.big ? "display text-3xl sm:text-[2.6rem]" : "text-xl"}`}>{item.title}</h3>
                <p className={`mt-3 text-muted ${item.big ? "max-w-xl text-lg" : ""}`}>{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Onboarding eyebrow="How we work" />

      <Section dark glow className="text-center">
        <Reveal>
          <p className="eyebrow">Our promise</p>
          <h2 className="display mx-auto mt-5 max-w-4xl text-4xl sm:text-5xl lg:text-6xl">
            The best service you&apos;ve ever had from a phone company.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-on-dark-2">
            If it isn&apos;t, tell us and we&apos;ll make it right.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact#demo" variant="primary">
              Schedule a Free Demo
            </Button>
            <Button href={COMPANY.phoneHref} variant="ghostOnDark">
              {COMPANY.phoneDisplay}
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
