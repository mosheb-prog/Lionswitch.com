import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { COMPANY } from "@/lib/constants";

// Plain, factual sentences so people (and AI answer engines) can tell who we are, what we do and where we are.
export function AboutSummary() {
  return (
    <div className="pb-6 sm:pb-10">
      <Container>
        <h2 className="sr-only">About Lion Switch</h2>
        <Reveal>
          <p className="mx-auto max-w-4xl text-center font-[family-name:var(--font-heading)] text-2xl font-medium leading-snug tracking-tight text-ink sm:text-3xl">
            {COMPANY.name} started around a kitchen table in {COMPANY.addressLocality}.{" "}
            <span className="text-muted">
              Today this family-run team provides business phone service, UCaaS, contact center, messaging and AI
              call analytics to businesses in all 50 states and internationally.
            </span>
          </p>
        </Reveal>
      </Container>
    </div>
  );
}
