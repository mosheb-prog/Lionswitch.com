import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Faq } from "@/components/ui/Faq";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  title: "How Switching Works",
  description: "What moving your business phones to Lion Switch looks like, step by step, including how we port your existing phone numbers.",
  path: "/switching",
});

const STEPS = [
  { title: "Discovery call", body: "On a free call we learn how your business uses the phone: your numbers, locations, users, pain points and goals." },
  { title: "Review your current setup", body: "Send us a recent phone bill and we'll review your lines, numbers and features so nothing gets missed." },
  { title: "Custom call flow", body: "We design your auto attendant, call routing, queues and voicemail around your team, at no extra charge." },
  { title: "Hands-on setup", body: "Desk phones arrive configured for your account, your team gets the ConnectUC app, and we test everything with you." },
  { title: "Port your numbers", body: "We move your existing numbers from your current provider to Lion Switch, so callers keep using the numbers they know." },
  { title: "Training and go-live", body: "We train your whole team and go live together. We do on-site training." },
  { title: "Check-ins at 7, 30 and 90 days", body: "After launch we check in to fine-tune anything that needs it." },
];

const PORT_NEEDS = [
  "A recent bill from your current phone provider",
  "Your account number with that provider",
  "Your account PIN or passcode, if your provider uses one",
  "The service address on file with your current provider",
  "The name of the person authorized on the account",
  "A list of every number you want to keep",
];

const FAQ = [
  { question: "Will I keep my phone numbers?", answer: "Yes. Lion Switch handles number porting for you, including local and toll-free numbers." },
  { question: "Should I cancel my old service first?", answer: "No. Keep your current service active until we confirm your numbers have moved to Lion Switch. Canceling early can cause you to lose your numbers." },
  { question: "How long does porting take?", answer: "It depends on your current provider and how many numbers you're moving. We'll give you a timeline for your numbers on a demo call." },
  { question: "Will our phones be down during the switch?", answer: "We plan go-live with you so your team knows what to expect and your callers keep reaching you." },
  { question: "Do we need new phones?", answer: "Not always. We'll go over your current equipment on a demo call. New desk phones arrive set up for your account." },
];

export default function SwitchingPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "How Switching Works", url: `${SITE_URL}/switching` }])} />
      <Section className="pb-0">
        <SectionHeading as="h1" eyebrow="How switching works" title="Switching to Lion Switch, step by step" description="We handle the heavy lifting: your call flow, phones, number porting and training." />
      </Section>

      <Section>
        <div role="list" className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delayMs={(i % 3) * 70} className={i === 0 ? "sm:col-span-2 lg:col-span-1" : i === STEPS.length - 1 ? "lg:col-span-3" : ""}>
              <div role="listitem" className={`hover-lift h-full rounded-[2rem] border border-line p-7 ${i === 0 || i === STEPS.length - 1 ? "card-warm" : "bg-white"}`}>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-orange font-[family-name:var(--font-heading)] font-bold text-ink shadow-[0_10px_28px_-8px_rgba(245,138,11,0.75)]">{i + 1}</span>
                <h2 className="mt-5 font-[family-name:var(--font-heading)] text-xl font-bold text-ink">{s.title}</h2>
                <p className="mt-2 text-muted">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="porting" className="bg-soft">
        <div className="mx-auto grid max-w-5xl items-start gap-10 md:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Number porting</p>
            <h2 className="display mt-4 text-4xl text-ink">Keep the numbers your customers know</h2>
            <p className="mt-4 text-muted">
              Porting moves your existing phone numbers from your current provider to Lion Switch. We submit the request,
              work with your old provider, and confirm the date your numbers move. Keep your old service active until we
              tell you the port is complete.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/bill-review" variant="primary">Start with a Free Bill Review</Button>
              <Button href="/contact#demo" variant="ghost">Schedule a Demo</Button>
            </div>
          </Reveal>
          <Reveal delayMs={80}>
            <div className="surface rounded-[2rem] border bg-white p-7">
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-ink">What we&apos;ll need from you</h3>
              <ul className="mt-4 space-y-3">
                {PORT_NEEDS.map((n) => (
                  <li key={n} className="flex items-start gap-3 text-sm text-text">
                    <span aria-hidden="true" className="mt-0.5 text-orange">&#10003;</span>
                    {n}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-muted">
                Not sure where to find these? Send us your bill and we&apos;ll help.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <Reveal>
          <SectionHeading eyebrow="FAQ" title="Switching questions" />
        </Reveal>
        <Reveal delayMs={60} className="mt-10">
          <Faq items={FAQ} />
        </Reveal>
      </Section>
    </>
  );
}
