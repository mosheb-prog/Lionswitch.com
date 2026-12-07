import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Faq } from "@/components/ui/Faq";
import { Todo } from "@/components/ui/Todo";
import { IndustryIcon } from "@/components/industries/IndustryIcon";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { COMPANY, SITE_URL } from "@/lib/constants";
import { COMPLIANCE_CONTACT, HIPAA_TECHNICAL_SAFEGUARDS } from "@/lib/pending";

export const metadata: Metadata = pageMetadata({
  title: "HIPAA-Ready Phone Systems for Healthcare",
  description:
    "Lion Switch signs a Business Associate Agreement (BAA) with healthcare customers and runs a documented HIPAA compliance program for calls, voicemail, fax and texts.",
  path: "/hipaa",
});

const WHO = [
  { slug: "medical", name: "Medical practices", href: "/industries/medical" },
  { slug: "dental", name: "Dental practices", href: "/industries/dental" },
  { slug: "skilled-nursing", name: "Skilled nursing & long-term care", href: "/industries/skilled-nursing" },
];

const HANDLING = [
  { title: "Call recordings", body: "Recordings can contain patient information, so they're treated as protected health information under our HIPAA program." },
  { title: "Voicemail", body: "Voicemails and voicemail transcriptions are handled the same way as recordings." },
  { title: "Fax", body: "Virtual fax lets you send and receive referrals and records without a fax machine sitting in an open office." },
  { title: "Texts", body: "Business texts and appointment reminders are handled with HIPAA in mind. Reminders never include medical details." },
];

const FAQ = [
  {
    question: "Do you sign a BAA?",
    answer: "Yes. Lion Switch signs a Business Associate Agreement (BAA) with healthcare customers.",
  },
  {
    question: "Are appointment reminder texts HIPAA-safe?",
    answer:
      "Reminder texts include only the appointment date, time and your office name. They never include a diagnosis, treatment or other medical details.",
  },
  {
    question: "Is call recording allowed?",
    answer:
      "Yes, call recording is available. Recordings are treated as protected health information under our HIPAA program. You're also responsible for following the call-recording consent laws that apply to your practice.",
  },
  {
    question: "Who do I contact about compliance?",
    answer: COMPLIANCE_CONTACT
      ? `Contact ${COMPLIANCE_CONTACT}.`
      : `Call us at ${COMPANY.phoneDisplay} or email ${COMPANY.email} and we'll connect you with our Security Officer.`,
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

export default function HipaaPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "HIPAA", url: `${SITE_URL}/hipaa` }])} />

      <section className="relative overflow-hidden bg-ink text-on-dark">
        <div aria-hidden="true" className="ambient-glow tech-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
          <p className="hero-in text-xs font-bold uppercase tracking-[0.2em] text-orange-3">HIPAA</p>
          <h1 className="hero-in mx-auto mt-3 max-w-3xl font-[family-name:var(--font-heading)] text-4xl font-bold leading-tight sm:text-5xl" style={{ animationDelay: "60ms" }}>
            HIPAA-ready phone systems for healthcare
          </h1>
          <p className="hero-in mx-auto mt-5 max-w-2xl text-lg text-on-dark-2" style={{ animationDelay: "120ms" }}>
            We sign a Business Associate Agreement with healthcare customers and run a documented HIPAA compliance
            program, so your calls, voicemail, fax and texts are handled with patient privacy in mind.
          </p>
          <div className="hero-in mt-8 flex flex-wrap justify-center gap-3" style={{ animationDelay: "180ms" }}>
            <Button href="/contact#demo" variant="primary">Schedule a Free Demo</Button>
            <Button href="/bill-review" variant="ghostOnDark">Get a Free Bill Review</Button>
          </div>
        </div>
      </section>

      <Section>
        <Reveal>
          <SectionHeading eyebrow="Who it's for" title="Built for healthcare teams" />
        </Reveal>
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
          {WHO.map((w, i) => (
            <Reveal key={w.slug} delayMs={i * 70}>
              <Link href={w.href} className="hover-lift group flex h-full flex-col items-center rounded-2xl border border-line bg-white p-6 text-center">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/15 text-label group-hover:bg-orange group-hover:text-ink">
                  <IndustryIcon slug={w.slug} />
                </span>
                <span className="mt-3 font-[family-name:var(--font-heading)] font-bold text-ink">{w.name}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-soft">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          <Reveal>
            <div className="surface h-full rounded-3xl border bg-white p-7">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-label">Business Associate Agreement</p>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-bold text-ink">We sign a BAA</h2>
              <p className="mt-3 text-muted">
                Lion Switch signs a Business Associate Agreement (BAA) with healthcare customers. Ask about it on your demo
                call.
              </p>
            </div>
          </Reveal>
          <Reveal delayMs={80}>
            <div className="surface h-full rounded-3xl border bg-white p-7">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-label">Compliance program</p>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-bold text-ink">Our compliance program</h2>
              <ul className="mt-3 space-y-2 text-text">
                <li className="flex items-start gap-2"><Check /> A designated Security Officer</li>
                <li className="flex items-start gap-2"><Check /> A documented HIPAA compliance program</li>
                {HIPAA_TECHNICAL_SAFEGUARDS ? (
                  HIPAA_TECHNICAL_SAFEGUARDS.map((t) => (
                    <li key={t} className="flex items-start gap-2"><Check /> {t}</li>
                  ))
                ) : (
                  <li><Todo>technical safeguards (e.g. encryption in transit and at rest), only once confirmed</Todo></li>
                )}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <Reveal>
          <SectionHeading eyebrow="Your data" title="How we handle recordings, voicemail, fax and texts" />
        </Reveal>
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2">
          {HANDLING.map((h, i) => (
            <Reveal key={h.title} delayMs={(i % 2) * 70}>
              <div className="hover-lift h-full rounded-2xl border border-line bg-white p-6">
                <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-ink">{h.title}</h3>
                <p className="mt-2 text-sm text-muted">{h.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-soft">
        <Reveal>
          <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-label">Appointment reminders</p>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold text-ink">Reminders without medical details</h2>
              <p className="mt-3 text-muted">
                Appointment reminder texts go out from your office number and include only the date, time and office
                name. No diagnosis, no treatment, no medical details.
              </p>
            </div>
            <div className="surface rounded-3xl border bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Example reminder</p>
              <p className="mt-3 max-w-xs rounded-2xl rounded-tl-sm bg-soft px-4 py-3 text-sm text-ink ring-1 ring-inset ring-soft-border">
                Reminder: your appointment at Sample Family Practice is on Tuesday, March 9 at 10:30 AM.
              </p>
              <p className="mt-3 text-xs text-muted">Sample message. Wording is set up with you.</p>
            </div>
          </div>
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <SectionHeading eyebrow="FAQ" title="HIPAA questions" />
        </Reveal>
        <Reveal delayMs={60} className="mt-10">
          <Faq items={FAQ} />
        </Reveal>
      </Section>

      <Section dark glow className="text-center">
        <Reveal>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold">Talk to us about your practice</h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact#demo" variant="primary">Schedule a Free Demo</Button>
            <Button href="/bill-review" variant="ghostOnDark">Get a Free Bill Review</Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
