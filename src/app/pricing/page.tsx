import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Todo } from "@/components/ui/Todo";
import { SupportLine } from "@/components/ui/SupportLine";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { COMPANY, SITE_URL } from "@/lib/constants";
import { STARTING_PRICE } from "@/lib/pending";

export const metadata: Metadata = pageMetadata({
  title: "Pricing",
  description:
    "Lion Switch pricing: per-user plans for cloud phone service, optional add-ons, and a custom quote built around your business. Start with a free bill review.",
  path: "/pricing",
});

const INCLUDED: { label: string; support?: boolean }[] = [
  { label: "Cloud phone service from your business numbers" },
  { label: "Number porting: keep the numbers you have" },
  { label: "Auto attendant and call routing" },
  { label: "Voicemail" },
  { label: "The ConnectUC app on desktop and mobile" },
  { label: "E911 management for each device and location" },
  { label: "Setup, migration and training by the Lion Switch team" },
  { label: "Live support", support: true },
  { label: "99.999% uptime SLA" },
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

      <section className="relative overflow-hidden bg-ink text-on-dark">
        <div aria-hidden="true" className="ambient-glow tech-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
          <p className="hero-in text-xs font-bold uppercase tracking-[0.2em] text-orange-3">Pricing</p>
          <h1 className="hero-in mx-auto mt-3 max-w-3xl font-[family-name:var(--font-heading)] text-4xl font-bold leading-tight sm:text-5xl" style={{ animationDelay: "60ms" }}>
            Plans starting at{" "}
            {STARTING_PRICE ? <span className="text-orange-3">{STARTING_PRICE}</span> : <Todo>$X per user/month</Todo>}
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
          <SectionHeading eyebrow="Every plan" title="What's included in every plan" />
        </Reveal>
        <Reveal delayMs={60} className="mx-auto mt-10 max-w-4xl">
          <ul className="surface grid gap-x-8 gap-y-4 rounded-3xl border bg-white p-6 sm:grid-cols-2 sm:p-8">
            {INCLUDED.map((item) => (
              <li key={item.label} className="flex gap-3 text-ink">
                <Check />
                <span>{item.support ? <SupportLine /> : item.label}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <Todo block>confirm that every item in this list is included in every plan</Todo>
          </div>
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
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ADDONS.map((a, i) => (
            <Reveal key={a.title} delayMs={i * 60}>
              <Link href={a.href} className="hover-lift group flex h-full flex-col rounded-2xl border border-line bg-white p-6">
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
            <div className="surface rounded-3xl border bg-white p-8">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-label">Custom quote</p>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-bold text-ink">Get a quote built for you</h2>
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
            <div className="surface rounded-3xl border bg-white p-8">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-label">Free Bill Review</p>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-bold text-ink">See what you&apos;re paying now</h2>
              <p className="mt-3 text-muted">
                Send us your current phone bill. We&apos;ll go through your lines, numbers, features and charges and
                show you how Lion Switch could serve your business.
              </p>
              <div className="mt-6">
                <Button href="/bill-review" variant="dark">Get a Free Bill Review</Button>
              </div>
            </div>
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-muted">
            Service terms, including term length, are set out in your service agreement.
          </p>
        </Reveal>
      </Section>
    </>
  );
}
