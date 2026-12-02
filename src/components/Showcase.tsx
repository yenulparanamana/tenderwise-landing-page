import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Lock, LayoutDashboard, ScanSearch, IdCard, Workflow, FileDiff, Package, Check,
  CheckCircle2, CircleAlert, Eye, CalendarClock, BellRing, ChevronRight, RotateCcw,
} from "lucide-react";

type Tab = "overview" | "requirements" | "gaps";

const SIDEBAR = [
  { label: "Overview", Icon: LayoutDashboard, tab: "overview" as Tab, badge: null },
  { label: "Requirements", Icon: ScanSearch, tab: "requirements" as Tab, badge: "42" },
  { label: "Evidence Passport", Icon: IdCard, tab: "overview" as Tab, badge: null },
  { label: "Gap-to-Action", Icon: Workflow, tab: "gaps" as Tab, badge: "3" },
  { label: "Amendments", Icon: FileDiff, tab: "overview" as Tab, badge: "2" },
  { label: "Bid Pack", Icon: Package, tab: "overview" as Tab, badge: null },
];

const REQUIREMENTS = [
  { c: "§4.2 · FIN-01", t: "Avg annual turnover ≥ LKR 50M (last 3 FYs)", s: "Met" },
  { c: "§4.3 · FIN-02", t: "Positive net worth at 31 Dec 2025", s: "Met" },
  { c: "§4.7 · FIN-04", t: "Bank confirmation of credit facilities", s: "Review" },
  { c: "§5.4 · EXP-02", t: "2 comparable ICT contracts ≥ LKR 25M each", s: "Review" },
  { c: "§6.1 · TCH-03", t: "ISO 9001:2015 quality certification", s: "Missing" },
  { c: "§6.4 · TCH-06", t: "10 ICT engineers with NVQ Level 7+", s: "Met" },
  { c: "§8.1 · LEG-01", t: "Bid security — 2% of bid price, 120 days", s: "Missing" },
];

const REQ_STYLE: Record<string, string> = {
  Met: "bg-theme-success-soft text-theme-success border-theme-success/25",
  Missing: "bg-theme-warning-soft text-theme-warning border-theme-warning/25",
  Review: "bg-theme-info-soft text-theme-info border-theme-info/25",
};

const INITIAL_TASKS = [
  { id: "t1", task: "Renew ISO 9001:2015 certificate (SLSI audit booked)", owner: "Ravindi · QA Manager", due: "21 Mar", weight: 6, done: false, critical: true },
  { id: "t2", task: "Turnover confirmation letter — Commercial Bank", owner: "Dilan · Finance Officer", due: "18 Mar", weight: 4, done: true, critical: false },
  { id: "t3", task: "Clarify Contract B value — obtain completion certificate", owner: "Nimal · Managing Director", due: "19 Mar", weight: 5, done: false, critical: true },
  { id: "t4", task: "Bid security 2% — LKR 1,920,000, valid 120 days", owner: "Dilan · Finance Officer", due: "26 Mar", weight: 6, done: false, critical: true },
  { id: "t5", task: "MD-signed bidder declaration (Form Bid-1)", owner: "Nimal · Managing Director", due: "27 Mar", weight: 3, done: false, critical: false },
];

const BASE_SCORE = 66;

function Ring({ score }: { score: number }) {
  const R = 56, C = 2 * Math.PI * R;
  const offset = C * (1 - score / 100);
  return (
    <div className="relative h-40 w-40" role="img" aria-label={`Bid readiness ${score} out of 100`}>
      <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
        <circle cx="80" cy="80" r={R} fill="none" stroke="var(--tw-score-track)" strokeWidth="13" />
        <motion.circle
          cx="80" cy="80" r={R} fill="none" stroke="url(#showcaseScoreGrad)" strokeWidth="13" strokeLinecap="round"
          strokeDasharray={C} animate={{ strokeDashoffset: offset }} transition={{ type: "spring", stiffness: 60, damping: 16 }}
        />
        <defs>
          <linearGradient id="showcaseScoreGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--tw-accent-light)" />
            <stop offset="55%" stopColor="var(--tw-accent-primary)" />
            <stop offset="100%" stopColor="var(--tw-accent-dark)" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span key={score} initial={{ scale: 1.25, opacity: 0.4 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.35 }} className="font-display text-[44px] font-semibold leading-none text-theme-title tabular">{score}</motion.span>
        <span className="mt-1 text-[8px] font-bold uppercase tracking-[0.2em] text-[var(--tw-accent-text)]">Readiness</span>
      </div>
    </div>
  );
}

export default function Showcase() {
  const [tab, setTab] = useState<Tab>("gaps");
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  const score = useMemo(() => BASE_SCORE + tasks.filter((t) => t.done).reduce((acc, t) => acc + t.weight, 0), [tasks]);
  const openCount = tasks.filter((t) => !t.done).length;

  const toggle = (id: string) =>
    setTasks((ts) => ts.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  return (
    <section id="showcase" className="scroll-mt-24 overflow-hidden bg-gradient-to-b from-mist via-mist/50 to-paper py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--tw-accent-text)]">
            <span className="h-px w-8 bg-[var(--tw-accent-primary)]" /> Product showcase <span className="h-px w-8 bg-[var(--tw-accent-primary)]" />
          </p>
          <h2 className="mt-4 text-balance font-display text-4xl font-medium leading-[1.1] tracking-tight text-theme-title sm:text-5xl">
            Touch it — <span className="not-italic text-[var(--tw-accent-text)]">this is the real workspace</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-theme-body">
            Tick off the gap tasks below and watch the bid readiness re-score live — exactly how TenderWise behaves when your team closes a gap.
          </p>
        </div>

        {/* Browser frame */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-stone-soft bg-theme-surface shadow-[0_40px_90px_-36px_rgba(8,26,46,0.22)]">
          {/* Chrome */}
          <div className="flex items-center gap-3 border-b border-stone-soft bg-mist px-4 py-2.5 sm:px-5">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-[#FF5F57]" /><span className="h-3 w-3 rounded-full bg-[#FEBC2E]" /><span className="h-3 w-3 rounded-full bg-[#28C840]" />
            </div>
            <div className="mx-auto flex min-w-0 items-center gap-1.5 rounded-md border border-stone-soft bg-theme-surface px-3 py-1.5 text-[10px] font-medium text-theme-muted">
              <Lock className="h-3 w-3 text-theme-success" />
              <span className="truncate">app.tenderwise.lk/tenders/<span className="font-semibold text-[var(--tw-accent-text)]">IT-2026-014</span></span>
            </div>
            <div className="w-14" aria-hidden="true" />
          </div>

          <div className="flex min-h-[480px]">
            {/* Sidebar */}
            <aside className="hidden w-56 shrink-0 flex-col border-r border-stone-soft bg-mist/60 p-3 sm:flex" aria-label="App navigation preview">
              <p className="px-2 pb-2 text-[8px] font-bold uppercase tracking-[0.22em] text-theme-muted">IT-2026-014 · ICT Infrastructure</p>
              {SIDEBAR.map(({ label, Icon, badge, tab: target }) => {
                const isMain = ["Overview", "Requirements", "Gap-to-Action"].includes(label);
                const active = isMain && ((tab === "overview" && label === "Overview") || (tab === "requirements" && label === "Requirements") || (tab === "gaps" && label === "Gap-to-Action"));
                const inner = (
                  <>
                    <Icon className="h-4 w-4 shrink-0" strokeWidth={1.7} />
                    <span className="flex-1 truncate">{label}</span>
                    {badge && <span className={`rounded-full px-1.5 py-0.5 text-[8.5px] font-bold tabular ${active ? "bg-[var(--tw-accent-primary)]/20 text-[var(--tw-accent-text)]" : "bg-theme-title/8 text-theme-muted"}`}>{badge}</span>}
                  </>
                );
                return isMain ? (
                  <button
                    key={label}
                    onClick={() => setTab(target)}
                    aria-pressed={active}
                    className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] font-medium transition-colors ${
                      active ? "border border-[var(--tw-accent-soft-border)] bg-[var(--tw-accent-soft)] text-[var(--tw-accent-text)]" : "text-theme-body hover:bg-theme-surface hover:text-theme-title"
                    }`}
                  >
                    {inner}
                  </button>
                ) : (
                  <span key={label} className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[11px] font-medium text-theme-muted">
                    {inner}
                  </span>
                );
              })}
              <div className="mt-auto rounded-xl border border-stone-soft bg-theme-surface p-3 shadow-sm">
                <p className="flex items-center gap-1.5 text-[8.5px] font-bold uppercase tracking-[0.18em] text-[var(--tw-accent-text)]"><CalendarClock className="h-3.5 w-3.5" /> Deadline</p>
                <p className="mt-1 font-display text-lg font-semibold text-theme-title tabular">11 days <span className="text-[10px] font-sans font-medium text-theme-muted">· 28 Mar, 10:00</span></p>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-stone-soft">
                  <div
                    className="h-full w-[62%] rounded-full"
                    style={{ background: "linear-gradient(to right, var(--tw-accent-dark), var(--tw-accent-primary))" }}
                  />
                </div>
              </div>
            </aside>

            {/* Main panel */}
            <div className="min-w-0 flex-1 bg-theme-surface p-4 sm:p-6">
              {/* Panel tabs (mobile-friendly) */}
              <div className="flex items-center gap-2 border-b border-stone-soft pb-3" role="tablist" aria-label="Demo views">
                {([
                  ["overview", "Overview"],
                  ["requirements", "Requirements"],
                  ["gaps", `Gap-to-Action · ${openCount} open`],
                ] as [Tab, string][]).map(([key, label]) => (
                  <button
                    key={key}
                    role="tab"
                    aria-selected={tab === key}
                    onClick={() => setTab(key)}
                    className={`rounded-md px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider transition-all sm:text-[10.5px] ${
                      tab === key ? "bg-theme-inverse text-theme-on-inverse shadow-sm" : "text-theme-muted hover:bg-theme-title/5 hover:text-theme-title"
                    }`}
                  >
                    {label}
                  </button>
                ))}
                <button onClick={() => setTasks(INITIAL_TASKS)} title="Reset demo" aria-label="Reset demo" className="ml-auto grid h-8 w-8 place-items-center rounded-md text-theme-muted transition-colors hover:bg-mist hover:text-theme-title">
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {/* ------- Overview ------- */}
                {tab === "overview" && (
                  <motion.div key="overview" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} className="grid gap-4 pt-4 sm:grid-cols-[auto_1fr] sm:gap-6">
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-stone-soft bg-mist/40 p-5 shadow-sm">
                      <Ring score={score} />
                      <p className="mt-3 max-w-[170px] text-center text-[10px] leading-snug text-theme-muted">Preliminarily eligible · <span className="font-semibold text-theme-warning">{openCount} gap{openCount === 1 ? "" : "s"} remaining</span></p>
                    </div>
                    <div className="flex flex-col gap-3">
                      <div className="grid grid-cols-3 gap-2">
                        {[["29", "Met", "text-theme-success"], ["07", "Missing", "text-theme-warning"], ["06", "Review", "text-theme-info"]].map(([n, l, c]) => (
                          <div key={l as string} className="rounded-xl border border-stone-soft bg-mist/30 px-3 py-2.5 text-center shadow-sm">
                            <p className={`text-xl font-bold tabular ${c}`}>{n}</p>
                            <p className="text-[8px] font-bold uppercase tracking-wider text-theme-muted">{l}</p>
                          </div>
                        ))}
                      </div>
                      <div className="rounded-2xl border border-stone-soft bg-mist/20 p-4 shadow-sm">
                        <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-theme-muted">Readiness trend · 12 weeks</p>
                        <svg viewBox="0 0 240 72" className="mt-2 h-[72px] w-full" role="img" aria-label="Readiness rose from 44 to current score">
                          <polyline points="0,64 22,60 44,62 66,52 88,48 110,44 132,36 154,30 176,26 198,18 220,12 240,8" fill="none" stroke="var(--tw-accent-primary)" strokeWidth="2.5" strokeLinecap="round" />
                          <polyline points="0,64 22,60 44,62 66,52 88,48 110,44 132,36 154,30 176,26 198,18 220,12 240,8 240,72 0,72" fill="url(#showcaseAreaFill)" stroke="none" opacity="0.35" />
                          <defs>
                            <linearGradient id="showcaseAreaFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="var(--tw-accent-primary)" />
                              <stop offset="100%" stopColor="var(--tw-accent-primary)" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                        </svg>
                      </div>
                      <div className="flex items-center gap-2 rounded-xl border border-[var(--tw-accent-soft-border)] bg-[var(--tw-accent-soft)] px-3.5 py-2.5">
                        <BellRing className="h-4 w-4 shrink-0 text-[var(--tw-accent-text)]" />
                        <p className="text-[10px] leading-snug text-theme-title">
                          <strong className="text-[var(--tw-accent-text)]">Amendment v4 detected.</strong> Deadline moved to 28 Mar · bid security doubled — your plan has been adjusted.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ------- Requirements ------- */}
                {tab === "requirements" && (
                  <motion.div key="reqs" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} className="pt-3">
                    <ul className="divide-y divide-stone-soft rounded-xl border border-stone-soft bg-theme-surface px-4 shadow-sm">
                      {REQUIREMENTS.map((r) => (
                        <li key={r.c} className="flex items-center gap-3 py-2.5">
                          <span className="w-16 shrink-0 text-[8px] font-bold uppercase leading-tight tracking-wide text-theme-muted">{r.c}</span>
                          <span className="min-w-0 flex-1 truncate text-[10.5px] font-medium text-theme-title sm:text-[11px]">{r.t}</span>
                          <span className={`flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[7.5px] font-bold uppercase tracking-wide ${REQ_STYLE[r.s]}`}>
                            {r.s === "Met" ? <CheckCircle2 className="h-3 w-3" /> : r.s === "Missing" ? <CircleAlert className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                            <span className="hidden sm:inline">{r.s}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                    <button className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-theme-border-strong bg-theme-surface py-2 text-[9.5px] font-bold uppercase tracking-[0.18em] text-theme-muted transition-colors hover:border-[var(--tw-accent-primary)]/40 hover:text-[var(--tw-accent-text)]">
                      View all 42 requirements with clause citations <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </motion.div>
                )}

                {/* ------- Gap-to-Action (interactive) ------- */}
                {tab === "gaps" && (
                  <motion.div key="gaps" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} className="grid gap-4 pt-4 lg:grid-cols-[1fr_auto]">
                    <ul className="space-y-2">
                      {tasks.map((t) => (
                        <li key={t.id}>
                          <button
                            onClick={() => toggle(t.id)}
                            aria-pressed={t.done}
                            className="group flex w-full items-start gap-3 rounded-xl border border-stone-soft bg-theme-surface px-3.5 py-3 text-left shadow-sm transition-all duration-300 hover:border-[var(--tw-accent-primary)]/45 hover:shadow-card"
                          >
                            <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-all duration-300 ${t.done ? "border-theme-success-fill bg-theme-success-fill" : "border-theme-border-strong bg-theme-surface group-hover:border-[var(--tw-accent-primary)]"}`}>
                              {t.done && <Check className="h-3.5 w-3.5 text-white" strokeWidth={3.2} />}
                            </span>
                            <span className="min-w-0">
                              <span className={`block text-[11px] font-semibold leading-snug transition-colors ${t.done ? "text-theme-muted line-through" : "text-theme-title"}`}>{t.task}</span>
                              <span className="mt-1 flex flex-wrap items-center gap-2 text-[8.5px] font-semibold text-theme-muted">
                                <span>{t.owner}</span><span>·</span><span>Due {t.due}</span>
                                {t.critical && !t.done && <span className="rounded-full bg-theme-danger-soft px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wider text-theme-danger">Critical path</span>}
                              </span>
                            </span>
                            <span className="ml-auto shrink-0 self-center text-[9px] font-bold text-[var(--tw-accent-text)] tabular">+{t.weight} pts</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[var(--tw-accent-soft-border)] bg-[var(--tw-accent-soft)]/50 px-5 py-4">
                      <Ring score={score} />
                      <p className="text-[8.5px] font-bold uppercase tracking-[0.18em] text-[var(--tw-accent-text)]">Live re-score</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
        <p className="mt-4 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-theme-muted">Interactive demo · Sample workspace — no real data</p>
      </div>
    </section>
  );
}
