import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const POINTS = [
  {
    title: "A real team, not a call center",
    body: "You get personal service from the Lion Switch team, not a ticket queue.",
  },
  {
    title: "99.999% uptime SLA",
    body: "Carrier-class reliability without the carrier-class runaround.",
  },
  {
    title: "Carrier-class infrastructure",
    body: "An enterprise-grade, carrier-class network, sized and priced for businesses of any size.",
  },
  {
    title: "White-glove onboarding",
    body: "The Lion Switch team handles migration, training and go-live, so your team is never figuring it out alone.",
  },
  {
    title: "Rooted in Brooklyn",
    body: "Based in Brooklyn, NY, with personal service from the Lion Switch team.",
  },
];

export function WhyLionSwitch() {
  return (
    <Section className="bg-soft">
      <Reveal>
        <SectionHeading
          eyebrow="Why Lion Switch"
          title="Because your business deserves better than a call center"
          description="White-glove service from our Brooklyn team."
        />
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {POINTS.map((point, i) => (
          <Reveal key={point.title} delayMs={(i % 3) * 80}>
            <div className="relative rounded-2xl border border-transparent p-1 transition-colors hover:border-orange/20">
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-ink">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{point.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-12 text-center">
        <Button href="/why-lion-switch" variant="ghost">
          Read our story
        </Button>
      </Reveal>
    </Section>
  );
}
