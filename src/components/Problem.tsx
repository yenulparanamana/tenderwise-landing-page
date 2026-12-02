import { motion } from "framer-motion";
import {
  FileText, ShieldQuestion, FolderOpen, CalendarClock, ArrowRight, TrendingDown,
} from "lucide-react";

const PAINS = [
  {
    Icon: FileText,
    title: "200-page packs, one disqualifying clause",
    body: "Eligibility conditions hide inside legalese, annexures and corrigenda. One overlooked mandatory requirement — and months of work are void before price comparison even begins.",
    tag: "Complexity",
  },
  {
    Icon: ShieldQuestion,
    title: "Eligibility is a guessing game",
    body: "Most SMEs bid first and ask questions later — unable to say with confidence whether they meet the financial, technical and experience thresholds.",
    tag: "Uncertainty",
  },
  {
    Icon: FolderOpen,
    title: "Evidence lives in five different drawers",
    body: "Certificates expire, audited accounts scatter across email and WhatsApp, and nobody remembers which version is on the shared drive — until the bid deadline looms.",
    tag: "Evidence chaos",
  },
  {
    Icon: CalendarClock,
    title: "Amendments & deadlines slip through",
    body: "A corrigendum moves Clause 7.2 and the submission date changes overnight. Miss the update and even a perfect bid is rejected as non-responsive.",
    tag: "Volatility",
  },
];

export default function Problem() {
  return (
    <section id="problem" className="relative overflow-hidden bg-paper bg-grid-light py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left intro */}
          <div className="lg:col-span-5">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--tw-accent-text)]">
              <span className="h-px w-8 bg-[var(--tw-accent-primary)]" /> The problem
            </p>
            <h2 className="mt-4 text-balance font-display text-4xl font-medium leading-[1.12] tracking-tight text-theme-title sm:text-5xl">
              Tenders shouldn&rsquo;t feel like <span className="not-italic text-[var(--tw-accent-text)]">decoding a foreign language.</span>
            </h2>
            <p className="mt-5 max-w-md text-[16px] leading-relaxed text-theme-body">
              Sri Lanka&rsquo;s public and institutional procurement market is worth <strong className="font-semibold text-theme-title">over LKR 1.4 trillion a year</strong> —
              yet most SMEs approach each tender the same way: print the documents, highlight what they can, and hope for the best.
            </p>

            <div className="mt-8 rounded-2xl border border-stone-soft bg-theme-surface p-5 shadow-card">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-theme-danger-soft">
                  <TrendingDown className="h-5 w-5 text-theme-danger" strokeWidth={1.9} />
                </span>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-theme-muted">The cost of getting it wrong</p>
              </div>
              <p className="mt-3 font-display text-[44px] font-semibold leading-none text-theme-title tabular">63<span className="text-2xl align-top">%</span></p>
              <p className="mt-1.5 text-[13px] leading-snug text-theme-body">
                of SME submissions are rejected on <strong>eligibility or documentation grounds</strong> — before technical and price bids are ever opened.
              </p>
              <p className="mt-3 border-t border-stone-soft pt-2.5 text-[9.5px] font-medium uppercase tracking-wider text-theme-muted">
                Industry estimate · Govt. procurement &amp; ICTAD award data, 2023–25
              </p>
            </div>
          </div>

          {/* Right pain list */}
          <div className="lg:col-span-7">
            <ul className="grid gap-4 sm:grid-cols-2">
              {PAINS.map(({ Icon, title, body, tag }, i) => (
                <motion.li
                  key={tag}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex flex-col rounded-2xl border border-stone-soft bg-theme-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--tw-accent-primary)]/50 hover:shadow-lift"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-theme-inverse transition-colors duration-300 group-hover:bg-theme-inverse-hover">
                      <Icon className="h-6 w-6 text-white" strokeWidth={1.6} />
                    </span>
                    <span className="rounded-full border border-stone-soft bg-mist px-2.5 py-1 text-[8.5px] font-bold uppercase tracking-[0.14em] text-theme-muted">{tag}</span>
                  </div>
                  <h3 className="mt-4 font-display text-[19px] font-semibold leading-snug text-theme-title">{title}</h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-theme-body">{body}</p>
                </motion.li>
              ))}
            </ul>

            <a href="#platform" className="group mt-6 inline-flex items-center gap-2 text-[13px] font-bold text-theme-title transition-colors hover:text-[var(--tw-accent-text)]">
              There is a smarter way to handle all four
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" strokeWidth={2.2} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
