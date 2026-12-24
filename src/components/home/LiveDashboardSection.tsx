import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

// The homepage's one Live Dashboard section.
export function LiveDashboardSection() {
  return (
    <Section className="bg-soft">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_1.25fr]">
        <Reveal>
          <p className="eyebrow">Live Dashboard</p>
          <h2 className="display mt-4 text-4xl text-ink sm:text-5xl lg:text-6xl">See every call, live.</h2>
          <p className="mt-4 text-muted">
            A live call dashboard with reporting, built for Lion Switch customers: calls in progress, queues, who&apos;s
            available, missed calls that need a callback, and how the day is going, in one place instead of a
            confusing carrier portal.
          </p>
          <Button href="/live-dashboard" variant="primary" className="mt-6">
            See the Live Dashboard
          </Button>
        </Reveal>
        <Reveal delayMs={80}>
          <Image
            src="/images/live-dashboard-preview.jpg"
            alt="The Lion Switch Live Dashboard showing calls today, live calls, the main queue and calls by hour (sample data)"
            width={1200}
            height={684}
            sizes="(min-width: 1024px) 640px, 100vw"
            className="h-auto w-full rounded-[1.5rem] shadow-[0_30px_70px_-30px_rgba(19,24,32,0.55)] ring-1 ring-black/5"
          />
          <p className="mt-2 text-center text-xs text-muted">Sample data</p>
        </Reveal>
      </div>
    </Section>
  );
}
