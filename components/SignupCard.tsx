"use client";

import React, { useState } from "react";

const CHIPS = [
  "I've floated payroll on personal cash",
  "1-3 clients = most of my revenue",
  "I chase my own invoices",
];

export default function SignupCard() {
  const [selected, setSelected] = useState<string[]>([]);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const unlocked = selected.length > 0;

  const toggle = (chip: string) => {
    setSelected((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]
    );
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!unlocked || !email.includes("@")) return;
    try {
      const payload = {
        email,
        qualifiers: selected,
        ts: new Date().toISOString(),
      };
      const existing = JSON.parse(
        localStorage.getItem("waitlist") || "[]"
      ) as unknown[];
      existing.push(payload);
      localStorage.setItem("waitlist", JSON.stringify(existing));
    } catch {}
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-ink/10 bg-white p-6">
        <div className="text-sm font-semibold tracking-wide text-accent uppercase">
          You're in
        </div>
        <div className="mt-3 text-lg text-ink">
          The real problem was client concentration. The fix isn't a better
          invoice template — it's a chase sequence that runs for you, in your
          voice, until the money lands.
        </div>
        <div className="mt-3 text-sm text-ink/60">
          We'll email you when the first cohort opens. No marketing list. One
          note, then the product.
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-xl border border-ink/10 bg-white p-6"
    >
      <div className="text-sm font-semibold tracking-wide text-ink/60 uppercase">
        Tap anything that's true for you
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {CHIPS.map((chip) => {
          const active = selected.includes(chip);
          return (
            <button
              key={chip}
              type="button"
              onClick={() => toggle(chip)}
              className={[
                "cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-all duration-200",
                active
                  ? "bg-ink text-paper border border-ink"
                  : "bg-transparent text-ink border border-ink/20 hover:border-ink/50",
              ].join(" ")}
            >
              {active ? "✓ " : ""}
              {chip}
            </button>
          );
        })}
      </div>

      <div className="mt-6">
        <div
          className={[
            "text-sm transition-opacity duration-300",
            unlocked ? "opacity-100 text-ink" : "opacity-40 text-ink/60",
          ].join(" ")}
        >
          Every week you wait is another payroll cycle on your personal card.
        </div>

        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={!unlocked}
            placeholder={
              unlocked ? "you@youragency.com" : "Tap a chip above to unlock"
            }
            className={[
              "flex-1 rounded-lg border px-4 py-3 text-base outline-none transition-all duration-200",
              unlocked
                ? "border-ink/20 bg-white text-ink focus:border-ink"
                : "border-ink/10 bg-ink/5 text-ink/40 cursor-not-allowed",
            ].join(" ")}
          />
          <button
            type="submit"
            disabled={!unlocked || !email.includes("@")}
            className={[
              "cursor-pointer rounded-lg px-6 py-3 text-base font-semibold transition-all duration-200",
              unlocked && email.includes("@")
                ? "bg-accent text-white hover:bg-accent/90 shadow-[0_6px_20px_rgba(22,163,74,0.25)]"
                : "bg-ink/10 text-ink/40 cursor-not-allowed",
            ].join(" ")}
          >
            Stop floating payroll
          </button>
        </div>
      </div>
    </form>
  );
}
