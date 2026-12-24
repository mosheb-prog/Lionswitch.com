import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICES } from "@/lib/constants";

// Mixed-size grid: phone service is the big card; the rest fill around it.
const LAYOUT: Record<string, string> = {
  voice: "sm:col-span-2 lg:col-span-2 lg:row-span-2",
  ucaas: "sm:col-span-2 lg:col-span-2",
  "contact-center": "",
  "ai-analytics": "",
  messaging: "sm:col-span-2 lg:col-span-2",
  integrations: "sm:col-span-2 lg:col-span-2",
};

export function ServicesOverview() {
  return (
    <Section>
      <Reveal>
        <SectionHeading
          eyebrow="Services"
          title="One platform. One bill. One team that picks up."
          description="Voice, messaging, video, contact center and AI from one provider, set up and supported by the same people."
        />
      </Reveal>
      <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service, i) => {
          const big = service.slug === "voice";
          return (
            <Reveal key={service.slug} delayMs={(i % 4) * 70} className={LAYOUT[service.slug] ?? ""}>
              <Link
                href={`/services/${service.slug}`}
                className={`hover-lift group flex h-full flex-col rounded-[2rem] border p-7 ${big ? "card-warm sm:p-10" : "bg-white"}`}
              >
                <h3 className={`font-[family-name:var(--font-heading)] font-bold tracking-tight text-ink ${big ? "text-3xl sm:text-4xl" : "text-xl"}`}>
                  {service.title}
                </h3>
                <p className={`mt-3 flex-1 text-muted ${big ? "max-w-md text-lg" : "text-sm"}`}>
                  {big ? service.description : service.shortDescription}
                </p>
                {big ? (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {service.bullets.slice(0, 4).map((b) => (
                      <li key={b} className="rounded-full bg-white/80 px-3 py-1 text-sm text-ink ring-1 ring-soft-border">{b}</li>
                    ))}
                  </ul>
                ) : null}
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-label">
                  Learn more
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">&rarr;</span>
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
