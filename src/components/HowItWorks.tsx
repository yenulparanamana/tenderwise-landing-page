import { UploadCloud, Sparkles, ListChecks, CheckCircle2, ArrowRight } from "lucide-react";

const STEPS = [
  {
    Icon: UploadCloud,
    step: "Step 1",
    time: "~5 minutes, once",
    title: "Connect your evidence",
    body: "Build your Evidence Passport: registrations, audited accounts, certificates, bank letters, past contracts. Drag, drop, done — TenderWise structures and tags everything automatically.",
    points: ["Bulk upload & auto-tagging", "Expiry tracking starts immediately"],
  },
  {
    Icon: Sparkles,
    step: "Step 2",
    time: "~90 seconds per tender",
    title: "AI reads the tender",
    body: "Upload the tender pack — including corrigenda. TenderWise extracts every mandatory condition, financial threshold and technical requirement, then checks it against your Passport with clause-level explanations.",
    points: ["Requirement extraction, not keyword search", "Met / Missing / Review verdicts with citations"],
  },
  {
    Icon: ListChecks,
    step: "Step 3",
    time: "Days saved every bid",
    title: "Close gaps, submit ready",
    body: "Get an owned, dated action plan for every gap. Close it, watch your readiness re-score, track deadlines, and walk into submission knowing exactly where you stand.",
    points: ["Tasks assigned to your team automatically", "Readiness re-scored on every update"],
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 border-b border-stone-soft bg-theme-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--tw-accent-text)]">
            <span className="h-px w-8 bg-[var(--tw-accent-primary)]" /> How it works <span className="h-px w-8 bg-[var(--tw-accent-primary)]" />
          </p>
          <h2 className="mt-4 text-balance font-display text-4xl font-medium leading-[1.1] tracking-tight text-theme-title sm:text-5xl">
            First analysis in <span className="not-italic text-[var(--tw-accent-text)]">minutes</span>, not months
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-theme-body">
            No consultants, no 60-page manuals. Three steps between your company and a fully assessed, action-planned, submission-ready bid.
          </p>
        </div>

        <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          {/* Connector line */}
          <div className="pointer-events-none absolute left-[16.6%] right-[16.6%] top-[52px] hidden border-t-2 border-dashed border-theme-border-strong md:block" aria-hidden="true" />
          {STEPS.map(({ Icon, step, time, title, body, points }, i) => (
            <div key={step} className="relative flex flex-col items-center text-center">
              <div className="relative">
                <span className="grid h-[104px] w-[104px] place-items-center rounded-2xl border border-stone-soft bg-theme-surface shadow-card">
                  <Icon className="h-11 w-11 text-theme-title" strokeWidth={1.35} />
                </span>
                <span className="theme-accent-btn absolute -right-2 -top-2 grid h-8 w-8 place-items-center rounded-full border-2 border-theme-surface font-display text-[14px] font-bold tabular shadow-sm">
                  {i + 1}
                </span>
              </div>
              <p className="mt-5 text-[9.5px] font-bold uppercase tracking-[0.22em] text-[var(--tw-accent-text)]">{step} · {time}</p>
              <h3 className="mt-1.5 font-display text-[22px] font-semibold text-theme-title">{title}</h3>
              <p className="mt-2 max-w-sm text-[13.5px] leading-relaxed text-theme-body">{body}</p>
              <ul className="mt-4 space-y-1.5">
                {points.map((p) => (
                  <li key={p} className="flex items-center justify-center gap-1.5 text-[11.5px] font-semibold text-theme-title">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-theme-success" strokeWidth={2} /> {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[var(--tw-accent-soft-border)] bg-[var(--tw-accent-soft)] px-6 py-5 sm:flex-row sm:px-8">
          <p className="text-center text-[14px] font-semibold text-theme-title sm:text-left">
            Average customer sees a <span className="font-display text-lg font-bold text-[var(--tw-accent-text)]">71% cut in preparation time</span> and ships <span className="font-display text-lg font-bold text-[var(--tw-accent-text)]">3.4× more bids</span> per year.
          </p>
          <a href="#cta" className="theme-accent-btn group inline-flex shrink-0 items-center gap-2 rounded-md px-5 py-3 text-[13px] font-bold">
            Start your Step 1 now
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.2} />
          </a>
        </div>
      </div>
    </section>
  );
}
