
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  CircleAlert,
  Eye,
  FileSearch,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  FileDiff,
  ListChecks,
  Star,
} from "lucide-react";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

function ScoreRing() {
  const R = 52;
  const C = 2 * Math.PI * R;

  return (
    <div
      className="relative h-[112px] w-[112px] shrink-0 sm:h-[132px] sm:w-[132px]"
      role="img"
      aria-label="Bid readiness score: 78 out of 100"
    >
      <svg viewBox="0 0 132 132" className="h-full w-full -rotate-90">
        <circle
          cx="66"
          cy="66"
          r={R}
          fill="none"
          stroke="var(--tw-score-track)"
          strokeWidth="11"
        />
        <circle
          cx="66"
          cy="66"
          r={R}
          fill="none"
          stroke="url(#heroScoreGrad)"
          strokeWidth="11"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * 0.22}
          className="animate-dash-draw"
        />
        <defs>
          <linearGradient id="heroScoreGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--tw-accent-light)" />
            <stop offset="55%" stopColor="var(--tw-accent-primary)" />
            <stop offset="100%" stopColor="var(--tw-accent-dark)" />
          </linearGradient>
        </defs>
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-[30px] font-semibold leading-none text-theme-title tabular sm:text-[34px]">
          78
        </span>
        <span className="mt-1 text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[var(--tw-accent-text)]">
          Ready
        </span>
      </div>
    </div>
  );
}

const REQ_ROWS = [
  {
    text: "Audited financials — last 3 years",
    ref: "§4.2 · FIN-01",
    status: "met" as const,
  },
  {
    text: "ISO 9001:2015 certification",
    ref: "§6.1 · TCH-03",
    status: "missing" as const,
  },
  {
    text: "Similar contracts ≥ LKR 25M (×2)",
    ref: "§5.4 · EXP-02",
    status: "review" as const,
  },
];

const STATUS = {
  met: {
    label: "Met",
    cls: "text-theme-success bg-theme-success-soft border-theme-success/25",
    icon: "text-theme-success",
    Icon: CheckCircle2,
  },
  missing: {
    label: "Evidence missing",
    cls: "text-theme-warning bg-theme-warning-soft border-theme-warning/25",
    icon: "text-theme-warning",
    Icon: CircleAlert,
  },
  review: {
    label: "Needs review",
    cls: "text-theme-info bg-theme-info-soft border-theme-info/25",
    icon: "text-theme-info",
    Icon: Eye,
  },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[linear-gradient(180deg,var(--tw-hero-gradient-1)_0%,var(--tw-hero-gradient-2)_58%,var(--tw-hero-gradient-3)_100%)]"
    >
      {/* Ambient background */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-grid-light opacity-60" />
        <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,var(--tw-glow),transparent_65%)]" />
        <div className="absolute -left-40 top-40 h-[480px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(90,130,190,0.12),transparent_65%)]" />
        <div className="absolute -right-44 bottom-0 h-[480px] w-[560px] rounded-full bg-[radial-gradient(ellipse_at_center,var(--tw-glow),transparent_70%)]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-12 pt-[120px] sm:px-6 sm:pb-16 sm:pt-[150px] lg:px-8 lg:pt-[124px] lg:pb-24">
        <div className="grid min-w-0 items-center gap-10 lg:grid-cols-[1.02fr_1fr] lg:gap-14">
          {/* ---------- Copy ---------- */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="min-w-0 w-full max-w-2xl"
          >
            {/* Hero badge */}
            <motion.div
              variants={item}
              className="mb-6 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-stone-soft bg-theme-surface/85 py-1.5 pl-2 pr-3 shadow-sm backdrop-blur sm:gap-2.5 sm:pr-4"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping-dot rounded-full bg-[var(--tw-accent-primary)]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--tw-accent-primary)]" />
              </span>

              <span className="min-w-0 text-[10px] font-semibold uppercase leading-relaxed tracking-[0.10em] text-[var(--tw-accent-text)] sm:text-[11px] sm:tracking-[0.14em]">
                AI Tender Intelligence · Built for Sri Lanka
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              variants={item}
              className="max-w-full text-balance font-display text-[clamp(34px,9vw,42px)] font-medium leading-[1.08] tracking-[-0.01em] text-navy-900 dark:text-white sm:text-5xl lg:text-6xl xl:text-[66px]"
            >
              Read every requirement.
              <br />
              <span
                className="not-not-italic text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(115deg, var(--tw-accent-dark) 0%, var(--tw-accent-primary) 45%, var(--tw-accent-light) 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                }}
              >
                Bid with confidence.
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={item}
              className="mt-5 max-w-xl text-[15px] leading-relaxed text-theme-body sm:mt-6 sm:text-[17px]"
            >
              TenderWise reads tender documents like a bid manager who never
              sleeps — extracting eligibility criteria, checking them against
              your company evidence, exposing what&rsquo;s missing, and turning
              every gap into an action plan. In minutes, not weeks.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              variants={item}
              className="mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:items-center"
            >
              <a
                href="#cta"
                className="theme-accent-btn group inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-md px-4 text-center text-[14px] font-bold sm:w-auto sm:px-6 sm:text-[15px]"
              >
                Analyse my first tender — free
                <ArrowRight
                  className="h-4.5 w-4.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2.4}
                />
              </a>

              <a
                href="#showcase"
                className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-md border border-theme-border-strong bg-theme-surface px-4 text-[14px] font-semibold text-theme-title shadow-sm transition-all duration-300 hover:border-theme-border-strong hover:bg-mist sm:w-auto sm:px-6 sm:text-[15px]"
              >
                <PlayCircle
                  className="h-5 w-5 shrink-0 text-[var(--tw-accent-text)]"
                  strokeWidth={1.8}
                />
                See the platform
              </a>
            </motion.div>

            {/* Trust points */}
            <motion.div
              variants={item}
              className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-medium text-theme-muted sm:gap-x-5 sm:text-[12px]"
            >
              {[
                "14-day free trial",
                "No credit card required",
                "Your data is never used to train public AI",
              ].map((t) => (
                <span key={t} className="inline-flex items-start gap-1.5">
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tw-accent-primary)]"
                    strokeWidth={2.2}
                  />
                  <span>{t}</span>
                </span>
              ))}
            </motion.div>

            {/* Social proof */}
            <motion.div
              variants={item}
              className="mt-9 flex flex-wrap items-center gap-4 border-t border-stone-soft pt-6 sm:gap-5"
            >
              <div className="flex shrink-0 -space-x-2.5" aria-hidden="true">
                {[
                  { i: "NP", c: "#1f4061" },
                  { i: "FR", c: "#3d2f5a" },
                  { i: "DA", c: "#0f3a3a" },
                  { i: "SK", c: "#4a2c2c" },
                  { i: "+", c: "var(--tw-accent-primary)" },
                ].map((a, idx) => (
                  <span
                    key={idx}
                    className={`grid h-9 w-9 place-items-center rounded-full border-2 border-theme-surface text-[10px] font-bold shadow-sm ${
                      idx === 4
                        ? "text-[var(--tw-btn-text)]"
                        : "text-white"
                    }`}
                    style={{ background: a.c }}
                  >
                    {a.i}
                  </span>
                ))}
              </div>

              <div className="min-w-0 text-[12px] leading-snug">
                <span className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 shrink-0"
                      style={{
                        fill: "var(--tw-accent-primary)",
                        color: "var(--tw-accent-primary)",
                      }}
                      strokeWidth={0}
                    />
                  ))}

                  <span className="ml-1 font-bold text-theme-title">
                    4.9/5
                  </span>
                </span>

                <span className="mt-0.5 block text-theme-muted">
                  from 480+ SME reviewers across Sri Lanka
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* ---------- Product mock ---------- */}
          <div className="relative mx-auto w-full min-w-0 max-w-[520px] lg:max-w-none">
            <div
              className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--tw-glow),transparent_65%)] blur-2xl"
              aria-hidden="true"
            />

            {/* Floating chip: Gap-to-Action */}
            <div
              className="animate-float absolute -right-2 -top-6 z-20 hidden items-center gap-2.5 rounded-xl border border-stone-soft bg-theme-surface/95 px-3.5 py-2.5 shadow-lift backdrop-blur sm:flex"
              aria-hidden="true"
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--tw-accent-soft)]">
                <ListChecks
                  className="h-4.5 w-4.5 text-[var(--tw-accent-text)]"
                  strokeWidth={1.8}
                />
              </span>

              <span>
                <span className="block text-[10.5px] font-bold text-theme-title">
                  Gap-to-Action
                </span>
                <span className="block text-[9.5px] font-medium text-[var(--tw-accent-text)]">
                  3 tasks auto-created · owners assigned
                </span>
              </span>
            </div>

            {/* Floating chip: Amendment */}
            <div
              className="animate-float-soft absolute -left-2 bottom-24 z-20 hidden max-w-[210px] items-start gap-2.5 rounded-xl border border-stone-soft bg-theme-surface/95 px-3.5 py-2.5 shadow-lift backdrop-blur md:flex"
              aria-hidden="true"
            >
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-theme-info-soft">
                <FileDiff
                  className="h-4.5 w-4.5 text-theme-info"
                  strokeWidth={1.8}
                />
              </span>

              <span>
                <span className="block text-[10.5px] font-bold text-theme-title">
                  Amendment v3 → v4
                </span>
                <span className="block text-[9.5px] font-medium leading-snug text-theme-info">
                  Clause 7.2 changed · deadline moved to 28 Mar
                </span>
              </span>
            </div>

            {/* Main analysis card */}
            <div className="relative z-10 w-full min-w-0 overflow-hidden rounded-2xl border border-stone-soft bg-theme-surface shadow-[0_36px_80px_-32px_rgba(8,26,46,0.25)]">
              {/* Card header */}
              <div className="flex min-w-0 items-center justify-between gap-2 border-b border-stone-soft bg-mist px-3 py-3.5 sm:gap-3 sm:px-5">
                <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-stone-soft bg-theme-surface">
                    <FileSearch
                      className="h-4 w-4 text-[var(--tw-accent-text)]"
                      strokeWidth={1.8}
                    />
                  </span>

                  <div className="min-w-0">
                    <p className="truncate text-[10px] font-bold text-theme-title sm:text-[11px]">
                      IT-2026-014 · ICT Infrastructure Upgrade
                    </p>
                    <p className="truncate text-[8px] font-medium uppercase tracking-wider text-theme-muted sm:text-[9px]">
                      Govt. e-Procurement · NCB · v4
                    </p>
                  </div>
                </div>

                <span className="flex shrink-0 items-center gap-1 rounded-full border border-theme-success/25 bg-theme-success-soft px-1.5 py-1 text-[7px] font-bold uppercase tracking-wide text-theme-success sm:gap-1.5 sm:px-2 sm:text-[8.5px]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  Analysed
                </span>
              </div>

              {/* Score + summary */}
              <div className="flex flex-col items-center gap-4 border-b border-stone-soft px-3 py-4 sm:flex-row sm:items-center sm:gap-5 sm:px-5">
                <ScoreRing />

                <div className="w-full min-w-0 flex-1">
                  <p className="text-center text-[9px] font-bold uppercase tracking-[0.12em] text-theme-muted sm:text-left sm:text-[10px] sm:tracking-[0.14em]">
                    Eligibility assessment
                  </p>

                  <p className="mt-1 text-center font-display text-[16px] font-medium leading-snug text-theme-title sm:text-left sm:text-[17px]">
                    Preliminarily eligible — 2 gaps to close
                  </p>

                  <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-center">
                    {[
                      { n: "29", l: "Met", c: "text-theme-success" },
                      { n: "07", l: "Missing", c: "text-theme-warning" },
                      { n: "06", l: "Review", c: "text-theme-info" },
                    ].map((s) => (
                      <div
                        key={s.l}
                        className="min-w-0 rounded-lg border border-stone-soft bg-mist px-1.5 py-1.5 sm:px-2"
                      >
                        <p
                          className={`text-[15px] font-bold leading-none tabular ${s.c}`}
                        >
                          {s.n}
                        </p>
                        <p className="mt-1 text-[7px] font-semibold uppercase tracking-wide text-theme-muted sm:text-[8px] sm:tracking-wider">
                          {s.l}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Requirements with scan line */}
              <div className="relative min-w-0 px-3 py-4 sm:px-5">
                <div className="animate-scan pointer-events-none absolute inset-x-4 h-16 bg-gradient-to-b from-transparent via-[var(--tw-accent-primary)]/15 to-transparent" />

                <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.14em] text-theme-muted sm:text-[9.5px] sm:tracking-[0.16em]">
                  Explainable verdicts
                </p>

                <ul className="space-y-2">
                  {REQ_ROWS.map((r) => {
                    const S = STATUS[r.status];

                    return (
                      <li
                        key={r.text}
                        className="flex min-w-0 flex-wrap items-center gap-2 rounded-lg border border-stone-soft bg-theme-surface px-2.5 py-2 transition-colors hover:border-[var(--tw-accent-primary)]/40 sm:flex-nowrap sm:gap-2.5 sm:px-3"
                      >
                        <S.Icon
                          className={`h-4 w-4 shrink-0 ${S.icon}`}
                          strokeWidth={1.9}
                        />

                        <span className="min-w-0 flex-1 basis-[130px]">
                          <span className="block truncate text-[10px] font-semibold text-theme-title sm:text-[11px]">
                            {r.text}
                          </span>
                          <span className="block text-[8px] font-medium tracking-wide text-theme-muted sm:text-[8.5px]">
                            {r.ref}
                          </span>
                        </span>

                        <span
                          className={`shrink-0 rounded-full border px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide sm:px-2 sm:text-[8px] ${S.cls}`}
                        >
                          {S.label}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                {/* Evidence citation */}
                <div className="mt-3 flex min-w-0 items-start justify-between gap-2 rounded-lg border border-[var(--tw-accent-soft-border)] bg-[var(--tw-accent-soft)] px-2.5 py-2 sm:px-3">
                  <span className="flex min-w-0 items-start gap-1.5 break-words text-[8.5px] font-semibold leading-relaxed text-[var(--tw-accent-text)] sm:text-[9.5px]">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
                    <span>
                      Evidence cited: FIN-ST-01 → bank statements FY22/23–FY24/25 ✓
                    </span>
                  </span>

                  <span className="hidden shrink-0 items-center gap-1 text-[8.5px] font-bold uppercase text-theme-muted sm:flex">
                    <ShieldCheck className="h-3 w-3" />
                    Explainable AI
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
