import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function WhyLionSwitch() {
  return (
    <Section className="bg-soft">
      <Reveal>
        <SectionHeading
          eyebrow="Why Lion Switch"
          title="Because your business deserves better than a call center"
          description="Enterprise power, with personal service from a family-run Brooklyn team."
        />
      </Reveal>
      <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-3">
        <Reveal className="md:col-span-2 md:row-span-2">
          <div className="hover-lift flex h-full flex-col justify-end rounded-[2rem] border bg-white p-8 sm:p-10">
            <p className="display text-3xl text-ink sm:text-[2.6rem]">A real team that knows you, not a ticket number.</p>
            <p className="mt-4 max-w-xl text-lg text-muted">
              You talk to the Lion Switch team, the same people who set up your system. Live support is there 24/6.
            </p>
          </div>
        </Reveal>
        <Reveal delayMs={80}>
          <div className="hover-lift h-full rounded-[2rem] border bg-white p-7">
            <h3 className="text-xl font-bold">Custom call flow, no extra charge</h3>
            <p className="mt-2 text-muted">We design how your calls are answered and routed, built around your team.</p>
          </div>
        </Reveal>
        <Reveal delayMs={140}>
          <div className="hover-lift h-full rounded-[2rem] border bg-white p-7">
            <h3 className="text-xl font-bold">We do on-site training</h3>
            <p className="mt-2 text-muted">Your team learns the new system hands-on, from admins to everyday users.</p>
          </div>
        </Reveal>
        <Reveal delayMs={60} className="md:col-span-3">
          <div className="hover-lift card-warm flex h-full flex-col gap-6 rounded-[2rem] border p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div>
              <h3 className="text-2xl font-bold">Family-run in Brooklyn</h3>
              <p className="mt-2 max-w-2xl text-muted">
                Lion Switch started around a kitchen table in Brooklyn, NY. It still runs like a family business, with
                carrier-class infrastructure behind it.
              </p>
            </div>
            <Button href="/why-lion-switch" variant="dark" className="shrink-0">
              Read our story
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
