import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ONBOARDING } from "@/lib/constants";

// How every customer is onboarded: five steps, the first as a wide card.
export function Onboarding({ eyebrow = "How we work" }: { eyebrow?: string }) {
  return (
    <Section>
      <Reveal>
        <SectionHeading
          eyebrow={eyebrow}
          title="We build it with you"
          description="We don't just sell you a phone system. We design it, set it up, train your team and stay with you after launch."
        />
      </Reveal>
      <div role="list" className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {ONBOARDING.map((step, i) => {
          const wide = i === 0;
          return (
            <Reveal key={step.title} delayMs={(i % 3) * 70} className={wide ? "sm:col-span-2 lg:col-span-4" : "lg:col-span-2"}>
              <div role="listitem" className={`hover-lift flex h-full flex-col rounded-[2rem] border p-7 ${wide ? "card-warm" : "bg-white"}`}>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-orange font-[family-name:var(--font-heading)] text-base font-bold text-ink shadow-[0_10px_28px_-8px_rgba(245,138,11,0.75)]">
                  {i + 1}
                </span>
                <h3 className={`mt-5 font-bold ${wide ? "display text-3xl sm:text-4xl" : "text-xl"}`}>{step.title}</h3>
                <p className={`mt-2 text-muted ${wide ? "max-w-xl text-lg" : ""}`}>{step.body}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
