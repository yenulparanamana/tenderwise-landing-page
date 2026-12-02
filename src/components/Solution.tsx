import { ScanText, ClipboardCheck, Rocket } from "lucide-react";

const STEPS = [
  { Icon: ScanText, word: "Understand", note: "Every clause, criterion and deadline — extracted & explained in plain English" },
  { Icon: ClipboardCheck, word: "Assess", note: "Your evidence checked against each requirement — with reasons, not guesses" },
  { Icon: Rocket, word: "Act", note: "Gaps become owned tasks; readiness re-scored as you close them" },
];

export default function Solution() {
  return (
    <section className="relative overflow-hidden border-y border-stone-soft bg-mist">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-grid-light opacity-60" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--tw-accent-primary)]/60 to-transparent" />
        <div className="absolute left-1/2 top-0 h-[260px] w-[620px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_top,var(--tw-glow),transparent_70%)]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-center text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--tw-accent-text)]">The TenderWise way</p>
        <p className="mx-auto mt-4 max-w-3xl text-balance text-center font-display text-2xl font-medium leading-snug text-theme-title sm:text-[34px]">
          Not a tender listing site. <span className="not-italic text-[var(--tw-accent-text)]">An intelligent desk</span> that carries you from first page to final submission.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-3 sm:gap-6">
          {STEPS.map(({ Icon, word, note }, i) => (
            <div key={word} className="group flex items-start gap-4 rounded-2xl border border-stone-soft bg-theme-surface p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[var(--tw-accent-primary)]/45">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-theme-inverse transition-colors duration-300 group-hover:bg-theme-inverse-hover">
                <Icon className="h-5.5 w-5.5 text-white" strokeWidth={1.7} />
              </span>
              <span>
                <span className="flex items-baseline gap-2">
                  <span className="text-[10px] font-bold text-theme-muted tabular">0{i + 1}</span>
                  <span className="font-display text-lg font-semibold text-theme-title">{word}</span>
                </span>
                <span className="mt-1.5 block text-[12px] leading-relaxed text-theme-body">{note}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
