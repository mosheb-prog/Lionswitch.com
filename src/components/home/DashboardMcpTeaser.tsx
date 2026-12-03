import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function DashboardMcpTeaser() {
  return (
    <Section className="bg-soft">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="glass-card glow-orange relative h-full overflow-hidden rounded-3xl bg-ink p-8 text-on-dark">
            <div aria-hidden="true" className="ambient-glow tech-grid absolute inset-0" />
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-orange-3">
                Live Dashboard
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-bold">
                See every call, live.
              </h3>
              <p className="mt-3 text-on-dark-2">
                A live call dashboard with advanced reporting, built for Lion
                Switch customers — replacing the confusing carrier portal.
              </p>
              <Button href="/live-dashboard" variant="primary" className="mt-6">
                See the Live Dashboard
              </Button>
              <Image
                src="/images/live-dashboard-preview.jpg"
                alt="The Lion Switch Live Dashboard showing calls today, live calls, the main queue and calls by hour (sample data)"
                width={1200}
                height={684}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="mt-8 h-auto w-full rounded-xl shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/15"
              />
            </div>
          </div>
        </Reveal>
        <Reveal delayMs={100}>
          <div className="hover-lift h-full rounded-3xl border border-line bg-white p-8">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-label">
              MCP Integration
            </p>
            <h3 className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-bold text-ink">
              Your phone calls, now connected to AI.
            </h3>
            <p className="mt-3 text-muted">
              Every call is transcribed after it ends. Connect any AI assistant that
              supports MCP and ask it anything — summaries, action items, caller mood, and more.
            </p>
            <Button href="/mcp" variant="ghost" className="mt-6">
              Explore the MCP integration
            </Button>
            <ol aria-label="How a call reaches your AI" className="mt-8 grid grid-cols-3 gap-2 text-center">
              {[
                ["1", "Call ends", "Transcribed after the call"],
                ["2", "Lion Switch MCP", "Shares call data, read-only"],
                ["3", "Your AI", "Any AI that supports MCP"],
              ].map(([n, t, b], i) => (
                <li key={t} className={`rounded-2xl p-4 ${i === 2 ? "bg-ink text-on-dark" : "bg-soft"}`}>
                  <span className={`mx-auto grid h-8 w-8 place-items-center rounded-full font-[family-name:var(--font-heading)] text-sm font-bold ${i === 2 ? "bg-orange text-ink" : "bg-orange/20 text-label"}`}>
                    {n}
                  </span>
                  <p className={`mt-2 font-[family-name:var(--font-heading)] text-sm font-bold ${i === 2 ? "text-on-dark" : "text-ink"}`}>{t}</p>
                  <p className={`mt-1 text-xs ${i === 2 ? "text-on-dark-2" : "text-muted"}`}>{b}</p>
                </li>
              ))}
            </ol>
            <div className="mt-4 rounded-2xl border border-line bg-cream p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-muted">Ask your AI</p>
              <p className="mt-1 font-[family-name:var(--font-heading)] text-sm font-semibold text-ink">&ldquo;Who still needs a callback today?&rdquo;</p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
