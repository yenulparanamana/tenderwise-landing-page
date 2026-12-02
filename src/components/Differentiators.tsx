import { motion } from "framer-motion";
import { Quote, RefreshCcw, FileDiff, ShieldCheck, ArrowRight } from "lucide-react";

const DIFFS = [
  {
    n: "01",
    Icon: ShieldCheck,
    title: "Explainable, evidence-aware verdicts",
    body: "TenderWise never answers with a bare pass or fail. Every requirement verdict is tied to the exact source clause and the exact company evidence behind it — so your directors can see the reasoning, challenge it, and trust it.",
    motif: (
      <div className="space-y-2 font-mono text-[9px] leading-relaxed">
        <div className="flex items-center justify-between rounded-lg border border-theme-success/20 bg-theme-success-soft px-3 py-2">
          <span className="text-theme-success">§6.1 TCH-03 · Bid security 2%</span>
          <span className="text-theme-muted">→ FIN-ST-01 · LKR 1.92M ✓</span>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-theme-warning/20 bg-theme-warning-soft px-3 py-2">
          <span className="text-theme-warning">§4.2 FIN-01 · Avg turnover ≥ 50M</span>
          <span className="text-theme-muted">→ FY25 audit · p.14 ✓</span>
        </div>
        <div className="flex items-center gap-2 px-1 pt-0.5 text-[8px] uppercase tracking-[0.2em] text-[var(--tw-accent-text)]">
          <Quote className="h-3 w-3" /> Every verdict cites its source
        </div>
      </div>
    ),
  },
  {
    n: "02",
    Icon: RefreshCcw,
    title: "Gap-to-Action & continuous reassessment",
    body: "A gap is not a red mark — it is a plan. Each unmet requirement becomes an owned, dated task with an AI-recommended fix. Upload the renewed certificate and your eligibility re-scores itself, instantly and automatically.",
    motif: (
      <div className="flex items-center justify-center gap-3 py-1">
        {["Gap found", "Action assigned", "Evidence updated", "Re-scored"].map((s, i) => (
          <div key={s} className="flex items-center gap-3">
            <div className="flex flex-col items-center gap-1.5">
              <span
                className={`grid h-9 w-9 place-items-center rounded-full border text-[9px] font-bold ${
                  i === 3
                    ? "theme-accent-btn"
                    : "border-theme-border-strong bg-theme-surface text-theme-title"
                }`}
              >
                {i + 1}
              </span>
              <span className="w-16 text-center text-[7.5px] font-bold uppercase leading-tight tracking-wide text-theme-muted">{s}</span>
            </div>
            {i < 3 && <span className="mb-4 text-theme-muted">→</span>}
          </div>
        ))}
      </div>
    ),
  },
  {
    n: "03",
    Icon: FileDiff,
    title: "Amendment impact intelligence",
    body: "When a corrigendum lands, TenderWise tells you what moved, what it means for your bid security and eligibility, and what to redo — before you discover it the hard way at the bid box.",
    motif: (
      <div className="overflow-hidden rounded-lg border border-stone-soft font-mono text-[9px]">
        <div className="flex items-center justify-between border-b border-stone-soft bg-mist px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.18em] text-theme-muted">
          <span>v3 → v4 · Corrigendum 2</span><span className="text-[var(--tw-accent-text)]">Auto-detected</span>
        </div>
        <div className="border-b border-stone-soft bg-theme-danger-soft px-3 py-1.5 text-theme-danger">- Deadline: 25 Mar 2026</div>
        <div className="border-b border-stone-soft bg-theme-success-soft px-3 py-1.5 text-theme-success">+ Deadline: 28 Mar 2026 · Bid security 1% → 2%</div>
        <div className="px-3 py-1.5 text-theme-body">Impact: ISO runway +3 days · financing letter to refresh</div>
      </div>
    ),
  },
];

export default function Differentiators() {
  return (
    <section id="differentiators" className="relative overflow-hidden border-b border-stone-soft bg-paper py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-grid-light opacity-50" />
        <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_top,var(--tw-glow),transparent_65%)]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--tw-accent-text)]">
              <span className="h-px w-8 bg-[var(--tw-accent-primary)]" /> Why TenderWise is different
            </p>
            <h2 className="mt-4 text-balance font-display text-4xl font-medium leading-[1.08] tracking-tight text-theme-title sm:text-5xl">
              Three advantages <span className="not-italic text-[var(--tw-accent-text)]">no listing site</span> can offer
            </h2>
          </div>
          <p className="max-w-sm text-[14.5px] leading-relaxed text-theme-body lg:col-span-4 lg:justify-self-end">
            Anyone can aggregate tender PDFs. Only TenderWise understands them — and understands <em className="not-italic text-theme-title">your company</em> well enough to judge, plan and adapt.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {DIFFS.map(({ n, Icon, title, body, motif }, i) => (
            <motion.article
              key={n}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.65, delay: i * 0.13, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-stone-soft bg-theme-surface p-6 shadow-card transition-all duration-500 hover:-translate-y-2 hover:border-[var(--tw-accent-primary)]/45 hover:shadow-lift"
            >
              <div className="pointer-events-none absolute -right-8 -top-10 select-none font-display text-[120px] font-semibold leading-none text-theme-title/[0.04] transition-colors duration-500 group-hover:text-[var(--tw-accent-primary)]/[0.14]" aria-hidden="true">{n}</div>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-theme-inverse">
                  <Icon className="h-5.5 w-5.5 text-white" strokeWidth={1.6} />
                </span>
                <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-theme-muted">Advantage {n}</span>
              </div>
              <h3 className="mt-5 font-display text-[21px] font-semibold leading-snug text-theme-title">{title}</h3>
              <p className="mt-2.5 text-[12.5px] leading-relaxed text-theme-body">{body}</p>
              <div className="mt-5 rounded-xl border border-stone-soft bg-mist p-4">{motif}</div>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a href="#cta" className="group inline-flex items-center gap-2 text-[13px] font-bold text-[var(--tw-accent-text)] transition-colors hover:opacity-80">
            Experience explainable AI on your own tender
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.2} />
          </a>
        </div>
      </div>
    </section>
  );
}
