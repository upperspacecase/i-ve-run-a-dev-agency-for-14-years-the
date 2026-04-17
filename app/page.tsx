import dynamic from "next/dynamic";
import SignupCard from "../components/SignupCard";
import LogoStrip from "../components/LogoStrip";

const DemoPlayer = dynamic(() => import("../components/DemoPlayer"), {
  ssr: false,
  loading: () => (
    <div className="aspect-[1280/800] w-full rounded-2xl border border-ink/10 bg-[#F5F5F0]" />
  ),
});

export default function Page() {
  return (
    <main className="bg-paper text-ink">
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-20">
        <h1 className="font-sans text-[44px] leading-[1.02] font-extrabold tracking-[-0.02em] text-ink sm:text-[72px]">
          I ran a dev agency for 14 years.
          <br />
          <span className="text-ink/50">
            The coding was never the problem.
          </span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg text-ink/70 sm:text-xl">
          It was the money — and the one client quietly holding up payroll.
          Built for 3-15 person agencies who float payroll while one client
          sits on a 45-day invoice.
        </p>

        <div className="mt-10 max-w-2xl">
          <SignupCard />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="mb-5 flex items-baseline justify-between">
          <div className="text-sm font-semibold tracking-wide text-ink/60 uppercase">
            Watch it chase a 47-day-overdue invoice
          </div>
          <div className="text-sm text-ink/40">Loops · 6s</div>
        </div>
        <DemoPlayer />
      </section>

      <LogoStrip />

      <footer className="bg-paper">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-y-4 px-6 py-10 text-sm text-ink/60">
          <div>
            &copy; 2026 · A quiet tool for agency owners who chase their own
            invoices.
          </div>
          <nav className="flex gap-6">
            <a
              href="#"
              className="cursor-pointer transition-colors hover:text-ink"
            >
              Privacy
            </a>
            <a
              href="#"
              className="cursor-pointer transition-colors hover:text-ink"
            >
              Terms
            </a>
            <a
              href="#"
              className="cursor-pointer transition-colors hover:text-ink"
            >
              Contact
            </a>
            <a
              href="#"
              className="cursor-pointer transition-colors hover:text-ink"
            >
              Twitter
            </a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
