import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const LINKS = [
  { label: "Services", href: "/services", body: "Business phone, UCaaS, contact center, AI, messaging and integrations." },
  { label: "Features", href: "/features", body: "Everything the Lion Switch platform can do." },
  { label: "Support", href: "/support", body: "Contacts, office hours and portal logins." },
  { label: "Free Bill Review", href: "/bill-review", body: "Send us your phone bill and we'll review it." },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <Container className="py-20 text-center sm:py-28">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-label">Error 404</p>
        <h1 className="mx-auto mt-3 max-w-2xl font-[family-name:var(--font-heading)] text-4xl font-bold text-ink sm:text-5xl">
          This line isn&apos;t connected.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
          We couldn&apos;t find the page you were looking for. It may have moved, or the link may be mistyped.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="primary">
            Go to the homepage
          </Button>
          <Button href="/contact#demo" variant="ghost">
            Schedule a Free Demo
          </Button>
          <Button href={COMPANY.phoneHref} variant="dark">
            {COMPANY.phoneDisplay}
          </Button>
        </div>
        <ul className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-4 text-left sm:grid-cols-2">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover-lift block h-full rounded-2xl border border-line bg-white p-5">
                <span className="font-[family-name:var(--font-heading)] text-base font-bold text-ink">{l.label}</span>
                <span className="mt-1 block text-sm text-muted">{l.body}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
