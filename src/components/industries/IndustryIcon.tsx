// Simple line icons for the industry cards.
const PATHS: Record<string, string> = {
  // medical: cross in a rounded square
  medical: "M9 4h6v5h5v6h-5v5H9v-5H4V9h5V4Z",
  // dental: tooth
  dental:
    "M7.5 3.5c1.8 0 2.7 1 4.5 1s2.7-1 4.5-1c2.3 0 4 1.9 4 4.6 0 2.6-1.3 4.2-1.9 6.4-.6 2.3-.8 6-2.6 6-1.7 0-1.6-4.5-4-4.5s-2.3 4.5-4 4.5c-1.8 0-2-3.7-2.6-6-.6-2.2-1.9-3.8-1.9-6.4 0-2.7 1.7-4.6 4-4.6Z",
  // skilled nursing: building with a heart
  "skilled-nursing": "M4 20V8l8-4 8 4v12M9 20v-5h6v5M12 9.2c-.9-1-2.6-.6-2.6.8 0 1.3 2.6 2.8 2.6 2.8s2.6-1.5 2.6-2.8c0-1.4-1.7-1.8-2.6-.8Z",
  // law: scales
  law: "M12 4v16M8 20h8M5 7h14M5 7l-3 6a3 3 0 0 0 6 0L5 7Zm14 0-3 6a3 3 0 0 0 6 0l-3-6Z",
  // real estate: house with key
  "real-estate": "M3 11.5 12 4l9 7.5M5.5 9.5V20h13V9.5M10 20v-5h4v5",
};

export function IndustryIcon({ slug, className = "h-6 w-6" }: { slug: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d={PATHS[slug] ?? PATHS.medical} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
