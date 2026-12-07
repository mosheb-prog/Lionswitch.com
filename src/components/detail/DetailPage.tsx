import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Faq } from "@/components/ui/Faq";

// Shared layout for service and industry pages: who it's for, benefits,
// features, FAQ and related pages.

export type DetailContent = {
  eyebrow: string;
  title: string;
  description: string;
  whoFor: string[];
  benefits: { title: string; body: string }[];
  features: string[];
  faq: { question: string; answer: string }[];
  related: { label: string; href: string; body: string }[];
  /** Optional badge under the hero text, e.g. HIPAA/BAA linking to /hipaa. */
  badge?: { label: string; href: string };
  /** Optional "The problem → How Lion Switch fixes it" pairs. */
  problems?: { problem: string; fix: string }[];
  /** Optional sample call tree ("Press 1 …"). */
  callTree?: { title: string; options: { key: string; label: string }[]; note?: string };
  /** Optional short notes shown under the features list. */
  notes?: string[];
};

function Check() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="mt-0.5 h-5 w-5 shrink-0 text-orange" aria-hidden="true">
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.15" />
      <path d="m6 10.5 2.5 2.5L14 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function DetailPage({ content }: { content: DetailContent }) {
  const c = content;
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-on-dark">
        <div aria-hidden="true" className="ambient-glow tech-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="hero-in text-xs font-bold uppercase tracking-[0.2em] text-orange-3">{c.eyebrow}</p>
            <h1 className="hero-in mt-3 font-[family-name:var(--font-heading)] text-4xl font-bold leading-tight sm:text-5xl" style={{ animationDelay: "60ms" }}>
              {c.title}
            </h1>
            <p className="hero-in mt-5 text-lg text-on-dark-2" style={{ animationDelay: "120ms" }}>
              {c.description}
            </p>
            {c.badge ? (
              <Link
                href={c.badge.href}
                className="hero-in mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-on-dark ring-1 ring-inset ring-orange/60 transition hover:bg-white/15"
                style={{ animationDelay: "150ms" }}
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-orange-3" aria-hidden="true">
                  <path d="M12 3 5 6v5c0 4.4 3 8.3 7 9.5 4-1.2 7-5.1 7-9.5V6l-7-3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  <path d="m8.8 12 2.2 2.2 4.2-4.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {c.badge.label} <span aria-hidden="true">&rarr;</span>
              </Link>
            ) : null}
            <div className="hero-in mt-8 flex flex-wrap justify-center gap-3" style={{ animationDelay: "180ms" }}>
              <Button href="/contact#demo" variant="primary">
                Schedule a Free Demo
              </Button>
              <Button href="/bill-review" variant="ghostOnDark">
                Get a Free Bill Review
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Section>
        <Reveal>
          <SectionHeading eyebrow="Who it's for" title="Built for teams like yours" />
        </Reveal>
        <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
          {c.whoFor.map((w) => (
            <li key={w} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink shadow-sm">
              {w}
            </li>
          ))}
        </ul>
      </Section>

      {c.problems?.length ? (
        <Section className="!pt-0">
          <Reveal>
            <SectionHeading eyebrow="Why it matters" title="The problem → How Lion Switch fixes it" />
          </Reveal>
          <div className="mx-auto mt-10 max-w-5xl space-y-4">
            {c.problems.map((p, i) => (
              <Reveal key={p.problem} delayMs={i * 70}>
                <div className="grid overflow-hidden rounded-2xl border border-line bg-white md:grid-cols-[1fr_auto_1fr]">
                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">The problem</p>
                    <p className="mt-1 text-text">{p.problem}</p>
                  </div>
                  <div aria-hidden="true" className="hidden items-center px-2 text-2xl text-orange md:flex">&rarr;</div>
                  <div className="border-t border-line bg-soft p-5 md:border-l md:border-t-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-label">How Lion Switch fixes it</p>
                    <p className="mt-1 font-semibold text-ink">{p.fix}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      ) : null}

      <Section className="bg-soft">
        <Reveal>
          <SectionHeading eyebrow="Benefits" title="What changes for you" />
        </Reveal>
        <div className={`mx-auto mt-12 grid grid-cols-1 gap-5 ${c.benefits.length === 4 ? "max-w-6xl md:grid-cols-2 lg:grid-cols-4" : "max-w-5xl md:grid-cols-3"}`}>
          {c.benefits.map((b, i) => (
            <Reveal key={b.title} delayMs={i * 80}>
              <div className="hover-lift h-full rounded-2xl border border-line bg-white p-6">
                <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-ink">{b.title}</h3>
                <p className="mt-2 text-sm text-muted">{b.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {c.callTree ? (
        <Section>
          <Reveal>
            <SectionHeading eyebrow="Sample call tree" title={c.callTree.title} />
          </Reveal>
          <Reveal delayMs={60}>
            <div className="mx-auto mt-10 max-w-4xl">
              <div className="mx-auto w-fit rounded-2xl bg-ink px-6 py-4 text-center text-on-dark shadow-[0_14px_32px_-14px_rgba(19,24,32,0.7)]">
                <p className="text-xs font-bold uppercase tracking-wider text-orange-3">Caller hears</p>
                <p className="mt-1 font-[family-name:var(--font-heading)] font-semibold">&ldquo;Thank you for calling. Please choose from the following options.&rdquo;</p>
              </div>
              <div aria-hidden="true" className="mx-auto h-6 w-px bg-orange/50" />
              <ul className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${c.callTree.options.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
                {c.callTree.options.map((o) => (
                  <li key={o.key} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-orange font-[family-name:var(--font-heading)] text-lg font-bold text-ink">{o.key}</span>
                    <span className="font-semibold text-ink">{o.label}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-center text-sm text-muted">{c.callTree.note ?? "A sample setup. We build your call tree with you."}</p>
            </div>
          </Reveal>
        </Section>
      ) : null}

      <Section className={c.callTree ? "bg-soft" : ""}>
        <Reveal>
          <SectionHeading eyebrow="Features" title="What's included" />
        </Reveal>
        <Reveal delayMs={60}>
          <ul className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            {c.features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-text">
                <Check />
                {f}
              </li>
            ))}
          </ul>
          {c.notes?.length ? (
            <div className="mx-auto mt-8 max-w-4xl space-y-3">
              {c.notes.map((n) => (
                <p key={n} className="rounded-2xl border border-soft-border bg-white px-5 py-4 text-sm text-text">
                  <span aria-hidden="true" className="mr-2 text-orange">&#9679;</span>
                  {n}
                </p>
              ))}
            </div>
          ) : null}
        </Reveal>
      </Section>

      <Section className={c.callTree ? "" : "bg-soft"}>
        <Reveal>
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
        </Reveal>
        <Reveal delayMs={60} className="mt-10">
          <Faq items={c.faq} />
        </Reveal>
      </Section>

      <Section className={c.callTree ? "bg-soft" : ""}>
        <Reveal>
          <SectionHeading eyebrow="Related" title="Keep exploring" />
        </Reveal>
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.related.map((r, i) => (
            <Reveal key={r.href} delayMs={i * 60}>
              <Link href={r.href} className="hover-lift group flex h-full flex-col rounded-2xl border border-line bg-white p-5">
                <span className="font-[family-name:var(--font-heading)] text-base font-bold text-ink">{r.label}</span>
                <span className="mt-1 flex-1 text-sm text-muted">{r.body}</span>
                <span className="mt-3 text-sm font-semibold text-label">
                  Learn more <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
