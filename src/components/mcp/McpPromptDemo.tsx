"use client";

import { useEffect, useState } from "react";

// Clickable MCP demo: pick a question, see how an AI assistant connected to
// Lion Switch call data might answer. Every number and name is sample data.

const PROMPTS = [
  {
    q: "Who still needs a callback today?",
    a: [
      "3 callers are still waiting for a call back:",
      "• (646) 555-0143 called twice about a billing question (missed at 10:58 AM and 2:14 PM).",
      "• (347) 555-0211 left a voicemail asking for a demo.",
      "• (718) 555-0177 hung up in the Support queue after 2 minutes.",
    ],
  },
  {
    q: "Which callers sounded frustrated this week?",
    a: [
      "2 calls this week were marked upset:",
      "• Tuesday 11:20 AM, (212) 555-0108: invoice shows a charge they don't recognize. No follow-up yet.",
      "• Thursday 3:45 PM, (917) 555-0164: waited on hold, then asked for a manager. Marcus called back the same day.",
    ],
  },
  {
    q: "Summarize yesterday's calls.",
    a: [
      "Yesterday: 128 calls (86 incoming, 42 outgoing).",
      "• 91% of incoming calls were answered by a person; 4 went to voicemail.",
      "• Most common topics: scheduling (31), billing (18), new customer questions (12).",
      "• 2 callers asked for a callback; both are on today's follow-up list.",
    ],
  },
  {
    q: "What hour gets the most calls?",
    a: [
      "Over the last 7 days, 11 AM is your busiest hour (about 14 calls on a typical weekday), followed by 3 PM.",
      "Mondays are the busiest day. Consider having an extra person on the Sales queue Monday mornings.",
    ],
  },
];

export function McpPromptDemo() {
  const [picked, setPicked] = useState(0);
  const [typing, setTyping] = useState(true);
  const [shown, setShown] = useState(0);

  // Show a short "thinking" state, then reveal the answer one line at a time.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lines = PROMPTS[picked].a.length;
    if (reduce) {
      const t = setTimeout(() => {
        setTyping(false);
        setShown(lines);
      }, 0);
      return () => clearTimeout(t);
    }
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => setTyping(false), 700));
    for (let i = 1; i <= lines; i++) timers.push(setTimeout(() => setShown(i), 700 + i * 320));
    return () => timers.forEach(clearTimeout);
  }, [picked]);

  function choose(i: number) {
    if (i === picked) return;
    setTyping(true);
    setShown(0);
    setPicked(i);
  }

  const p = PROMPTS[picked];
  return (
    <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-label">Try a question</p>
        <div role="tablist" aria-label="Sample questions" className="mt-3 space-y-2">
          {PROMPTS.map((x, i) => (
            <button
              key={x.q}
              type="button"
              role="tab"
              aria-selected={i === picked}
              onClick={() => choose(i)}
              className={`w-full rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                i === picked ? "bg-ink text-on-dark shadow-[0_14px_32px_-14px_rgba(19,24,32,0.7)]" : "bg-white text-ink ring-1 ring-inset ring-line hover:ring-orange/60"
              }`}
            >
              &ldquo;{x.q}&rdquo;
            </button>
          ))}
        </div>
      </div>

      <div role="tabpanel" aria-live="polite" className="surface flex min-h-[320px] flex-col rounded-3xl border bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
          <span className="flex items-center gap-2 text-sm font-semibold text-ink">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-orange text-ink">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M12 2l2.1 5.6L20 9.7l-5.9 2.1L12 17.5l-2.1-5.7L4 9.7l5.9-2.1z" />
              </svg>
            </span>
            Your AI assistant
          </span>
          <span className="rounded-full bg-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-label">Sample data · read-only</span>
        </div>
        <div className="mt-4 flex justify-end">
          <p className="max-w-[85%] rounded-2xl rounded-tr-sm bg-orange px-4 py-2.5 text-sm font-semibold text-ink">{p.q}</p>
        </div>
        <div className="mt-3 max-w-[92%] rounded-2xl rounded-tl-sm bg-cream px-4 py-3 text-sm leading-relaxed text-text ring-1 ring-inset ring-line">
          {typing ? (
            <span className="flex gap-1 py-1" aria-label="Thinking">
              {[0, 1, 2].map((i) => (
                <span key={i} className="journey-typing h-2 w-2 rounded-full bg-muted" style={{ animationDelay: `${i * 150}ms` }} />
              ))}
            </span>
          ) : (
            p.a.slice(0, shown).map((line, i) => (
              <p key={i} className={`journey-card-in ${i ? "mt-1.5" : ""}`}>
                {line}
              </p>
            ))
          )}
        </div>
        <p className="mt-auto pt-4 text-xs text-muted">
          Using Lion Switch call data through MCP. Your AI reads finished call data only. It can&apos;t change your phone settings.
        </p>
      </div>
    </div>
  );
}
