import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { STATS } from "@/lib/constants";

// Mixed-size proof cards: the uptime SLA is the big one.
export function StatsBar() {
  return (
    <div className="py-14 sm:py-20">
      <Container>
        <h2 className="sr-only">Lion Switch at a glance</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          <Reveal className="sm:col-span-2 lg:row-span-2">
            <div className="glow-hover relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-white/10 bg-ink p-8 text-on-dark sm:p-10">
              <div aria-hidden="true" className="ambient-glow absolute inset-0 opacity-80" />
              <p className="eyebrow relative self-start">Reliability</p>
              <div className="relative mt-10">
                <p className="display text-7xl tabular-nums text-on-dark sm:text-8xl">
                  99.999<span className="text-orange-3">%</span>
                </p>
                <p className="mt-3 font-[family-name:var(--font-heading)] text-xl font-semibold">Uptime SLA</p>
                <p className="mt-2 max-w-md text-on-dark-2">{STATS.uptimeDetail}</p>
              </div>
            </div>
          </Reveal>
          <Reveal delayMs={80} className="sm:col-span-2">
            <div className="hover-lift card-warm flex h-full flex-col justify-center rounded-[2rem] border p-8">
              <p className="display text-5xl tabular-nums text-ink sm:text-6xl">100k+</p>
              <p className="mt-2 text-lg text-muted">Seats worldwide</p>
            </div>
          </Reveal>
          <Reveal delayMs={140}>
            <div className="hover-lift flex h-full flex-col justify-center rounded-[2rem] border bg-white p-7">
              <p className="display text-4xl text-ink">All 50</p>
              <p className="mt-2 text-muted">States, and internationally</p>
            </div>
          </Reveal>
          <Reveal delayMs={200}>
            <div className="hover-lift flex h-full flex-col justify-center rounded-[2rem] border bg-white p-7">
              <p className="display text-4xl text-ink">24/6</p>
              <p className="mt-2 text-muted">Live support from real people</p>
            </div>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
