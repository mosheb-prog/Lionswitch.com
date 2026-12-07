"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { COMPANY, LOGIN_SUPPORT_LINKS, SERVICES } from "@/lib/constants";
import { INDUSTRIES } from "@/lib/industries";

// Header: a slim utility strip (phone, Free Bill Review, Login & Support) above
// a main bar with Solutions and Industries dropdowns, so the full desktop menu
// fits from 1024px wide.

type MenuLink = { label: string; href: string; note?: string; external?: boolean };

const SOLUTIONS: MenuLink[] = [
  ...SERVICES.map((s) => ({ label: s.title, href: `/services/${s.slug}`, note: s.shortDescription })),
];
const SOLUTIONS_MORE: MenuLink[] = [
  { label: "All services", href: "/services" },
  { label: "Features", href: "/features" },
  { label: "Connect your AI (MCP)", href: "/mcp" },
  { label: "How switching works", href: "/switching" },
];
const INDUSTRY_LINKS: MenuLink[] = [
  ...INDUSTRIES.map((i) => ({ label: i.name, href: `/industries/${i.slug}` })),
  { label: "HIPAA for healthcare", href: "/hipaa" },
  { label: "All industries", href: "/industries" },
];
const SUPPORT_LINKS: MenuLink[] = [
  { label: "Support Center", href: "/support" },
  ...LOGIN_SUPPORT_LINKS.map((l) => ({ ...l, external: true })),
];
const SIMPLE = [
  { label: "Live Dashboard", href: "/live-dashboard" },
  { label: "Pricing", href: "/pricing" },
  { label: "Why Lion Switch", href: "/why-lion-switch" },
  { label: "Contact", href: "/contact" },
];

function ChevronDown({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MenuItem({ link, onPick }: { link: MenuLink; onPick: () => void }) {
  const cls = "block rounded-xl px-3 py-2 text-sm text-ink hover:bg-soft";
  const body = (
    <>
      <span className="font-semibold">{link.label}</span>
      {link.note ? <span className="mt-0.5 block text-xs text-muted">{link.note}</span> : null}
    </>
  );
  return link.external ? (
    <a href={link.href} target="_blank" rel="noopener noreferrer" role="menuitem" className={cls} onClick={onPick}>
      {body}
    </a>
  ) : (
    <Link href={link.href} role="menuitem" className={cls} onClick={onPick}>
      {body}
    </Link>
  );
}

function Dropdown({
  label,
  children,
  align = "left",
  width = "w-64",
  dark = false,
}: {
  label: string;
  children: (close: () => void) => ReactNode;
  align?: "left" | "right";
  width?: string;
  dark?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Close when the page changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={
          dark
            ? "flex items-center gap-1 whitespace-nowrap py-1 text-xs font-semibold text-on-dark-2 hover:text-on-dark"
            : "flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-semibold font-[family-name:var(--font-heading)] text-ink hover:text-label"
        }
      >
        {label}
        <ChevronDown className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open ? (
        <div
          role="menu"
          className={`surface absolute top-full z-50 mt-2 rounded-2xl border bg-white p-2 ${width} ${align === "right" ? "right-0" : "left-0"}`}
        >
          {children(() => setOpen(false))}
        </div>
      ) : null}
    </div>
  );
}

function MobileGroup({ title, links, onPick }: { title: string; links: MenuLink[]; onPick: () => void }) {
  return (
    <div className="border-t border-line pt-3">
      <p className="px-3 pb-1 text-xs font-bold uppercase tracking-wider text-muted">{title}</p>
      {links.map((l) =>
        l.external ? (
          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" onClick={onPick} className="block rounded-lg px-3 py-2.5 text-base text-ink hover:bg-soft">
            {l.label}
          </a>
        ) : (
          <Link key={l.href} href={l.href} onClick={onPick} className="block rounded-lg px-3 py-2.5 text-base text-ink hover:bg-soft">
            {l.label}
          </Link>
        ),
      )}
    </div>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const close = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50">
      {/* Utility strip (desktop) */}
      <div className="hidden bg-ink text-on-dark lg:block">
        <Container className="flex h-9 items-center justify-between gap-4 text-xs">
          <span className="text-on-dark-2">Brooklyn, NY &middot; White-glove service</span>
          <div className="flex items-center gap-5">
            <a href={COMPANY.phoneHref} className="font-semibold text-on-dark hover:text-orange-3">
              {COMPANY.phoneDisplay}
            </a>
            <Link href="/bill-review" className="font-semibold text-on-dark-2 hover:text-on-dark">
              Free Bill Review
            </Link>
            <Dropdown label="Login & Support" align="right" width="w-60" dark>
              {(c) => SUPPORT_LINKS.map((l) => <MenuItem key={l.href} link={l} onPick={c} />)}
            </Dropdown>
          </div>
        </Container>
      </div>

      {/* Main bar */}
      <div className="border-b border-line bg-cream/90 backdrop-blur-md">
        <Container className="flex h-16 items-center justify-between gap-3">
          <Logo />

          <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
            <Dropdown label="Solutions" width="w-[34rem]">
              {(c) => (
                <div className="grid grid-cols-[1.4fr_1fr] gap-2">
                  <div>{SOLUTIONS.map((l) => <MenuItem key={l.href} link={l} onPick={c} />)}</div>
                  <div className="rounded-xl bg-cream p-1">{SOLUTIONS_MORE.map((l) => <MenuItem key={l.href} link={l} onPick={c} />)}</div>
                </div>
              )}
            </Dropdown>
            <Dropdown label="Industries">
              {(c) => INDUSTRY_LINKS.map((l) => <MenuItem key={l.href} link={l} onPick={c} />)}
            </Dropdown>
            {SIMPLE.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-semibold font-[family-name:var(--font-heading)] text-ink hover:text-label"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button href="/contact#demo" variant="primary" className="whitespace-nowrap px-5 py-2.5 text-sm">
              Schedule a Free Demo
            </Button>
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-ink lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </Container>
      </div>

      {mobileOpen ? (
        <div id="mobile-menu" className="max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-line bg-cream lg:hidden">
          <Container className="flex flex-col gap-3 py-4">
            <div className="flex flex-col">
              {SIMPLE.map((l) => (
                <Link key={l.href} href={l.href} onClick={close} className="rounded-lg px-3 py-2.5 text-base font-semibold font-[family-name:var(--font-heading)] text-ink hover:bg-soft">
                  {l.label}
                </Link>
              ))}
            </div>
            <MobileGroup title="Solutions" links={[...SOLUTIONS, ...SOLUTIONS_MORE]} onPick={close} />
            <MobileGroup title="Industries" links={INDUSTRY_LINKS} onPick={close} />
            <MobileGroup title="Login & Support" links={[{ label: "Free Bill Review", href: "/bill-review" }, ...SUPPORT_LINKS]} onPick={close} />
            <div className="border-t border-line pt-3">
              <a href={COMPANY.phoneHref} className="block rounded-lg px-3 py-2.5 text-base font-semibold font-[family-name:var(--font-heading)] text-ink hover:bg-soft">
                {COMPANY.phoneDisplay}
              </a>
              <Button href="/contact#demo" variant="primary" className="mt-2 w-full">
                Schedule a Free Demo
              </Button>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
