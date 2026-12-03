import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

// "Works with" strip (plain names, no partner logos: those need each brand's
// permission) and a Free Bill Review banner. Replaces the homepage's second,
// repeated feature grid.
const NAMES = ["Salesforce", "HubSpot", "Microsoft Teams", "Zapier", "ConnectUC", "Yealink", "Open REST API"];

export function WorksWithBand() {
  return (
    <Section>
      <Reveal>
        <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-label">Works with the tools you already use</p>
        <ul className="mx-auto mt-6 flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {NAMES.map((n) => (
            <li key={n} className="font-[family-name:var(--font-heading)] text-lg font-bold text-ink/70 sm:text-xl">
              {n}
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal delayMs={80}>
        <div className="relative mx-auto mt-14 max-w-5xl overflow-hidden rounded-3xl bg-ink p-8 text-on-dark sm:p-10">
          <div aria-hidden="true" className="ambient-glow tech-grid absolute inset-0" />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-orange-3">Free Bill Review</p>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-bold sm:text-3xl">See what you&apos;re really paying for</h2>
              <p className="mt-2 max-w-xl text-on-dark-2">
                Upload your current phone bill and the Lion Switch team will review your lines, numbers, features and charges.
              </p>
            </div>
            <Link
              href="/bill-review"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-orange px-6 py-3 font-[family-name:var(--font-heading)] text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-orange-3"
            >
              Get My Free Bill Review <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
