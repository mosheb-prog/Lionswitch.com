import { ReactNode } from "react";
import { Container } from "./Container";

export function Section({
  children,
  id,
  className = "",
  dark = false,
  glow = false,
  containerClassName = "",
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  dark?: boolean;
  /** Adds a slow-drifting ambient glow + faint tech-grid behind a dark section. */
  glow?: boolean;
  containerClassName?: string;
}) {
  // Tinted sections (dark, soft or cream) are rounded panels with a little space around them.
  const tinted = dark || /\bbg-(soft|ink|cream)\b/.test(className);
  return (
    <section
      id={id}
      className={`relative scroll-mt-28 overflow-hidden py-16 sm:py-24 lg:py-28 ${
        dark ? "bg-ink text-on-dark" : ""
      } ${tinted ? "panel my-3 sm:my-4" : ""} ${className}`}
    >
      {glow ? (
        <div aria-hidden="true" className="ambient-glow tech-grid absolute inset-0" />
      ) : null}
      <Container className={`relative ${containerClassName}`}>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  center = true,
  as: Heading = "h2",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  dark?: boolean;
  center?: boolean;
  /** Use "h1" for the single, primary heading of a page. Defaults to "h2". */
  as?: "h1" | "h2";
}) {
  return (
    <div className={`max-w-4xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow ? <p className={`eyebrow ${dark ? "eyebrow-dark" : ""}`}>{eyebrow}</p> : null}
      <Heading
        className={`display mt-4 text-4xl sm:text-5xl lg:text-[3.6rem] ${
          dark ? "text-on-dark" : "text-ink"
        }`}
      >
        {title}
      </Heading>
      {description ? (
        <p className={`mt-5 text-lg sm:text-xl ${dark ? "text-on-dark-2" : "text-muted"}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
