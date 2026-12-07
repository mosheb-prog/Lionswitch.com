// Facts the owner still needs to confirm or provide. While a value is null,
// the site shows a visible TODO placeholder (or hides the section) instead of
// a made-up value. Fill these in, then redeploy.

/** Year Lion Switch was founded, for "Family-Run Since ____". */
export const FOUNDED_YEAR: string | null = null;

/** What live support covers, e.g. "Live support around the clock, Sunday–Friday". */
export const SUPPORT_COVERAGE: string | null = null;

/** Starting price for /pricing, e.g. "$X per user/month". */
export const STARTING_PRICE: string | null = null;

/** Technical safeguards for /hipaa (e.g. encryption in transit / at rest). Only list what is confirmed. */
export const HIPAA_TECHNICAL_SAFEGUARDS: string[] | null = null;

/** Contact for compliance questions on /hipaa, e.g. "compliance@lionswitch.com" or the Security Officer's title. */
export const COMPLIANCE_CONTACT: string | null = null;

/** Testimonials you have permission to use. The homepage section stays hidden until at least one is added. */
export const TESTIMONIALS: { quote: string; name: string; role?: string; company?: string }[] = [];

/** Team / office photo for /why-lion-switch, e.g. { src: "/images/team.jpg", alt: "The Lion Switch team in Brooklyn" }. */
export const TEAM_PHOTO: { src: string; alt: string; width: number; height: number } | null = null;
