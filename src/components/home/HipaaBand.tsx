import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Todo } from "@/components/ui/Todo";
import { HIPAA_TECHNICAL_SAFEGUARDS } from "@/lib/pending";

const POINTS = [
  "We sign a Business Associate Agreement (BAA) with healthcare customers.",
  "We run a formal HIPAA compliance program.",
  "Call recordings, voicemail, fax and texts are handled with HIPAA in mind.",
];

export function HipaaBand() {
  return (
    <Section className="!pt-0">
      <Reveal>
        <div className="mx-auto grid max-w-5xl items-center gap-8 rounded-3xl border border-soft-border bg-soft p-7 sm:p-10 md:grid-cols-[auto_1fr_auto]">
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-ink text-orange-3">
            <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8" aria-hidden="true">
              <path d="M12 3 5 6v5c0 4.4 3 8.3 7 9.5 4-1.2 7-5.1 7-9.5V6l-7-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="m8.8 12 2.2 2.2 4.2-4.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-label">Healthcare</p>
            <h2 className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-bold text-ink">HIPAA-ready for healthcare</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-text">
              {POINTS.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-0.5 text-orange">&#10003;</span>
                  {p}
                </li>
              ))}
              {HIPAA_TECHNICAL_SAFEGUARDS ? (
                HIPAA_TECHNICAL_SAFEGUARDS.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-0.5 text-orange">&#10003;</span>
                    {p}
                  </li>
                ))
              ) : (
                <li>
                  <Todo>technical safeguards to state (e.g. encryption), only once confirmed</Todo>
                </li>
              )}
            </ul>
          </div>
          <Link
            href="/hipaa"
            className="inline-flex shrink-0 items-center gap-2 justify-self-start rounded-full bg-ink px-6 py-3 font-[family-name:var(--font-heading)] text-sm font-semibold text-on-dark transition hover:-translate-y-0.5 hover:bg-ink/90 md:justify-self-end"
          >
            HIPAA details <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}
