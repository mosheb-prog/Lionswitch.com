import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { COMPANY, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  title: "Pricing",
  description:
    "Lion Switch pricing: what every plan includes, optional add-ons, and a custom quote built around your business. Start with a free bill review.",
  path: "/pricing",
});

const INCLUDED: { label: string }[] = [
  { label: "Cloud phone service from your business numbers" },
  { label: "Number porting: keep the numbers you have" },
  { label: "Auto attendant and call routing" },
  { label: "Voicemail" },
  { label: "The ConnectUC app on desktop and mobile" },
  { label: "E911 management for each device and location" },
  { label: "Custom call flow design, at no extra charge" },
  { label: "Hands-on setup and training. We do on-site training." },
  { label: "Check-ins at 7, 30 and 90 days" },
  { label: "24/6 live support" },
  { label: "99.999% uptime SLA, financially backed" },
];

const ADDONS = [
  {
    title: "Contact center",
    body: "Call queues, ring groups and omnichannel routing for teams that handle a lot of calls.",
    href: "/services/contact-center",
  },
  {
    title: "AI transcription & summaries",
    body: "Calls are transcribed after they end, with summaries, action items and sentiment.",
    href: "/services/ai-analytics",
  },
  {
    title: "Appointment reminders",
    body: "Text reminders from your business number before each appointment.",
    href: "/services/messaging",
  },
  {
    title: "Devices",
    body: "Desk phones and conference room systems that arrive configured for your account.",
    href: "/features#devices",
  },
];

function Check() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="mt-0.5 h-5 w-5 shrink-0 text-orange" aria-hidden="true">
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.15" />
      <path d="m6 10.5 2.5 2.5L14 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Pricing", url: `${SITE_URL}/pricing` }])} />

      <section className="hero-edge relative overflow-hidden bg-ink text-on-dark">
        <div aria-hidden="true" className="ambient-glow tech-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
          <p className="hero-in eyebrow">Pricing</p>
          <h1 className="hero-in display mx-auto mt-5 max-w-4xl text-5xl sm:text-6xl lg:text-7xl" style={{ animationDelay: "60ms" }}>
            Pricing built around <span className="sig-sheen">your business.</span>
          </h1>
          <p className="hero-in mx-auto mt-5 max-w-2xl text-lg text-on-dark-2" style={{ animationDelay: "120ms" }}>
            Every business is set up a little differently, so we build your quote around the users, numbers and
            features you actually need.
          </p>
          <div className="hero-in mt-8 flex flex-wrap items-center justify-center gap-4" style={{ animationDelay: "180ms" }}>
            <Button href="/contact" variant="primary">Get a custom quote</Button>
            <Button href="/bill-review" variant="ghostOnDark">Get a Free Bill Review</Button>
          </div>
        </div>
      </section>

      <Section>
        <Reveal>
          <SectionHeading eyebrow="Every plan" title="What every plan includes" />
        </Reveal>
        <Reveal delayMs={60} className="mx-auto mt-10 max-w-4xl">
          <ul className="surface card-warm grid gap-x-8 gap-y-4 rounded-[2rem] border p-7 sm:grid-cols-2 sm:p-10">
            {INCLUDED.map((item) => (
              <li key={item.label} className="flex gap-3 text-ink">
                <Check />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section className="bg-soft">
        <Reveal>
          <SectionHeading
            eyebrow="Add-ons"
            title="Add what your business needs"
            description="Optional add-ons are quoted with your plan."
          />
        </Reveal>
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ADDONS.map((a, i) => (
            <Reveal key={a.title} delayMs={i * 60} className={i === 0 || i === 3 ? "lg:col-span-2" : ""}>
              <Link href={a.href} className="hover-lift group flex h-full flex-col rounded-[2rem] border border-line bg-white p-7">
                <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-ink">{a.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted">{a.body}</p>
                <span className="mt-4 text-sm font-semibold text-label group-hover:text-ink">Learn more →</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <Reveal>
          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
            <div className="hover-lift rounded-[2rem] border bg-white p-8 sm:p-10">
              <p className="eyebrow">Custom quote</p>
              <h2 className="display mt-4 text-3xl text-ink">Get a quote built for you</h2>
              <p className="mt-3 text-muted">
                Tell us how many people and locations you have and which features you need. We&apos;ll get back to you
                within one business day.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/contact" variant="primary">Get a custom quote</Button>
                <a href={COMPANY.phoneHref} className="self-center text-sm font-semibold text-label hover:text-ink">
                  or call {COMPANY.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="hover-lift rounded-[2rem] border bg-white p-8 sm:p-10">
              <p className="eyebrow">Free Bill Review</p>
              <h2 className="display mt-4 text-3xl text-ink">See what you&apos;re paying now</h2>
              <p className="mt-3 text-muted">
                Send us your current phone bill. We&apos;ll go through your lines, numbers, features and charges and
                show you how Lion Switch could serve your business.
              </p>
              <div className="mt-6">
                <Button href="/bill-review" variant="dark">Get a Free Bill Review</Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
