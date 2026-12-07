import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { IndustryIcon } from "@/components/industries/IndustryIcon";
import { INDUSTRIES } from "@/lib/industries";

export function IndustriesStrip() {
  return (
    <Section>
      <Reveal>
        <SectionHeading eyebrow="Industries" title="Built for your industry" description="The same carrier-class platform, set up for how your business uses the phone." />
      </Reveal>
      <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {INDUSTRIES.map((i, n) => (
          <Reveal key={i.slug} delayMs={n * 60}>
            <Link href={`/industries/${i.slug}`} className="hover-lift group flex h-full flex-col rounded-2xl border border-line bg-white p-5">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-orange/15 text-label transition-colors group-hover:bg-orange group-hover:text-ink">
                <IndustryIcon slug={i.slug} />
              </span>
              <span className="mt-4 font-[family-name:var(--font-heading)] text-base font-bold text-ink">{i.name}</span>
              <span className="mt-2 flex-1 text-sm text-muted">{i.card}</span>
              <span className="mt-4 text-sm font-semibold text-label">
                Explore <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
