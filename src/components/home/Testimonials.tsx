import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { TESTIMONIALS } from "@/lib/pending";

// Hidden until real testimonials (with permission) are added to src/lib/pending.ts.
export function Testimonials() {
  if (!TESTIMONIALS.length) return null;
  return (
    <Section className="bg-soft">
      <Reveal>
        <SectionHeading eyebrow="Customers" title="What our customers say" />
      </Reveal>
      <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-5 md:grid-cols-3">
        {TESTIMONIALS.slice(0, 3).map((t, i) => (
          <Reveal key={t.name + i} delayMs={i * 80}>
            <figure className="hover-lift flex h-full flex-col rounded-2xl border border-line bg-white p-6">
              <span aria-hidden="true" className="font-[family-name:var(--font-heading)] text-4xl leading-none text-orange">&ldquo;</span>
              <blockquote className="mt-2 flex-1 text-text">{t.quote}</blockquote>
              <figcaption className="mt-5 text-sm">
                <span className="block font-[family-name:var(--font-heading)] font-bold text-ink">{t.name}</span>
                <span className="text-muted">{[t.role, t.company].filter(Boolean).join(", ")}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
