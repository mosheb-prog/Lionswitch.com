import { ReactNode } from "react";

// Visible placeholder for content the owner still needs to provide. Search the
// code for "<Todo" (and src/lib/pending.ts) to find every one before launch.
export function Todo({ children, block = false }: { children: ReactNode; block?: boolean }) {
  const Tag = block ? "div" : "span";
  return (
    <Tag
      data-todo=""
      className={`rounded-md border border-dashed border-orange bg-orange/10 px-1.5 py-0.5 font-semibold text-label ${
        block ? "block p-4 text-sm" : "inline text-[0.9em]"
      }`}
    >
      TODO: {children}
    </Tag>
  );
}
