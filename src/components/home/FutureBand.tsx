import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SignalBeacon, SignalNetwork } from "@/components/ui/SignalNetwork";
import { ChartIcon, SparkleIcon, SendIcon } from "@/components/live-dashboard/icons";

// The homepage's one AI section: "Ask AI about your calls." MCP is mentioned
// only as a secondary detail. Claims stay within what the platform does:
// transcription and summaries after the call ends, read-only AI access.

const POINTS = [
  {
    icon: SparkleIcon,
    title: "Ask in plain English",
    body: "Ask AI about your calls right in your Lion Switch dashboard: who needs a callback, what a caller wanted, how busy the day was.",
  },
  {
    icon: ChartIcon,
    title: "Every call, understood",
    body: "Calls are transcribed and summarized after they end, so nothing gets lost.",
  },
  {
    icon: SendIcon,
    title: "Spot upset callers",
    body: "Sentiment analysis after each call helps you follow up with the people who need it most.",
  },
];

export function FutureBand() {
  return (
    <section className="signal-bg relative overflow-hidden bg-ink py-20 text-on-dark sm:py-28">
      <SignalNetwork />
      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SignalBeacon className="mx-auto mb-10 mt-6" />
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-3">The future is calling</p>
          <h2 className="mt-3 font-[family-name:var(--font-heading)] text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Ask AI about your <span className="sig-sheen">calls.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-on-dark-2">
            Lion Switch puts AI in your corner. Every call turns into something you can search, summarize and act on,
            just by asking.
          </p>
        </Reveal>
        <div className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-3">
          {POINTS.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delayMs={i * 90}>
                <div className="glass-card h-full rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-orange text-ink shadow-[0_10px_30px_-8px_rgba(245,138,11,0.7)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-[family-name:var(--font-heading)] text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm text-on-dark-2">{p.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-12 flex flex-wrap justify-center gap-3" delayMs={120}>
          <Button href="/contact#demo" variant="primary">
            Answer the call: book a demo
          </Button>
          <Button href="/mcp" variant="ghostOnDark">
            See it in action
          </Button>
        </Reveal>
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-on-dark-2">
          Already use an AI assistant? You can also connect it to your call data through MCP (Model Context Protocol),
          read-only.
        </p>
        <p className="mt-3 text-center text-xs text-on-dark-2/70">
          Transcription and AI features are optional add-ons.
        </p>
      </Container>
    </section>
  );
}
