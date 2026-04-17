import React from "react";

const LOGOS = [
  { name: "Xero", style: "font-bold tracking-tight text-[28px]" },
  { name: "QuickBooks", style: "font-semibold italic text-[24px]" },
  { name: "Stripe", style: "font-bold tracking-tight text-[28px]" },
  { name: "HoneyBook", style: "font-serif text-[26px]" },
  { name: "Harvest", style: "font-semibold tracking-wider text-[24px]" },
  { name: "Bonsai", style: "font-light tracking-widest text-[24px]" },
];

export default function LogoStrip() {
  return (
    <section className="border-t border-b border-ink/10 bg-paper py-14">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm text-ink/60">
          Works with the invoicing stack agencies already use.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-10 gap-y-6 opacity-70">
          {LOGOS.map((logo) => (
            <span
              key={logo.name}
              className={`text-ink/80 ${logo.style}`}
              aria-label={logo.name}
            >
              {logo.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
