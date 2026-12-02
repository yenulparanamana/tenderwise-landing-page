import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  IdCard, ScanSearch, Workflow, FileDiff, Gauge, Check, ArrowRight,
  FileText, FileCheck2, Building2, ScrollText, CircleCheck, Clock3,
  GitCompareArrows, UserRound, BellRing, Wallet,
} from "lucide-react";

/* ---------------- Module visuals (hand-built product mocks) ---------------- */

function EvidenceVisual() {
  const docs = [
    { name: "Business Registration — BRC", meta: "Expires 14 Nov 2027", ok: true },
    { name: "Audited Accounts FY22–FY25", meta: "ICAP certified · 4 files", ok: true },
    { name: "ISO 9001:2015 Certificate", meta: "Expires 02 Sep 2026", ok: true },
    { name: "Bank Turnover Confirmation", meta: "Requested 12 Mar — pending", ok: false },
  ];
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between rounded-xl border border-stone-soft bg-mist px-4 py-3">
        <div>
          <p className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-theme-muted">Evidence completeness</p>
          <p className="font-display text-2xl font-semibold text-theme-title tabular">92<span className="text-sm">%</span></p>
        </div>
        <div className="h-2 w-36 overflow-hidden rounded-full bg-stone-soft">
          <div
            className="h-full w-[92%] rounded-full"
            style={{ background: "linear-gradient(to right, var(--tw-accent-dark), var(--tw-accent-primary))" }}
          />
        </div>
      </div>
      {docs.map((d) => (
        <div key={d.name} className="flex items-center gap-3 rounded-xl border border-stone-soft bg-theme-surface px-4 py-3 shadow-sm">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-theme-title/[0.06]">
            <FileText className="h-4.5 w-4.5 text-theme-title" strokeWidth={1.7} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[11.5px] font-semibold text-theme-title">{d.name}</span>
            <span className="block text-[9.5px] font-medium text-theme-muted">{d.meta}</span>
          </span>
          {d.ok
            ? <span className="flex shrink-0 items-center gap-1 rounded-full bg-theme-success-soft px-2 py-1 text-[8px] font-bold uppercase tracking-wide text-theme-success"><CircleCheck className="h-3 w-3" />Verified</span>
            : <span className="flex shrink-0 items-center gap-1 rounded-full bg-theme-warning-soft px-2 py-1 text-[8px] font-bold uppercase tracking-wide text-theme-warning"><Clock3 className="h-3 w-3" />Pending</span>}
        </div>
      ))}
    </div>
  );
}

function EligibilityVisual() {
  const rows = [
    { clause: "§4.2 · FIN-01", text: "Turnover ≥ LKR 50M (3 yrs avg)", verdict: "Met", cls: "bg-theme-success-soft text-theme-success border-theme-success/20", why: "FY25 turnover LKR 84.6M · cited: audited accounts, p.14" },
    { clause: "§6.1 · TCH-03", text: "ISO 9001:2015 QMS certified", verdict: "Missing", cls: "bg-theme-danger-soft text-theme-danger border-theme-danger/20", why: "Certificate expired 30 Jan 2026 · renewal letter on file? No" },
    { clause: "§5.4 · EXP-02", text: "2 similar ICT contracts ≥ LKR 25M", verdict: "Review", cls: "bg-theme-warning-soft text-theme-warning border-theme-warning/20", why: "Contract A qualifies (LKR 31M) · Contract B value ambiguous — see annexure C" },
  ];
  return (
    <div className="flex h-full flex-col gap-2.5">
      {rows.map((r) => (
        <div key={r.clause} className="rounded-xl border border-stone-soft bg-theme-surface p-3.5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[8.5px] font-bold uppercase tracking-[0.14em] text-theme-muted">{r.clause}</span>
            <span className={`rounded-full border px-2.5 py-0.5 text-[8.5px] font-bold uppercase tracking-wide ${r.cls}`}>{r.verdict}</span>
          </div>
          <p className="mt-1.5 text-[12px] font-semibold leading-snug text-theme-title">{r.text}</p>
          <p className="mt-1.5 border-l-2 border-[var(--tw-accent-primary)] pl-2 text-[10px] leading-snug text-theme-muted">
            <span className="font-bold text-[var(--tw-accent-text)]">Why: </span>{r.why}
          </p>
        </div>
      ))}
    </div>
  );
}

function GapActionVisual() {
  const tasks = [
    { task: "Renew ISO 9001 certificate via SLSI", due: "Due 21 Mar", owner: "Ravindi (QA)", done: false, hot: true },
    { task: "Request turnover confirmation letter from Commercial Bank", due: "Due 18 Mar", owner: "Dilan (Finance)", done: true, hot: false },
    { task: "Clarify Contract B value with client — get completion cert", due: "Due 19 Mar", owner: "Nimal (MD)", done: false, hot: true },
    { task: "Upload bid security (2% of bid value)", due: "Due 27 Mar", owner: "Dilan (Finance)", done: false, hot: false },
  ];
  return (
    <div className="flex h-full flex-col gap-2.5">
      <div className="flex items-center justify-between rounded-xl border border-[var(--tw-accent-soft-border)] bg-[var(--tw-accent-soft)] px-4 py-2.5">
        <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--tw-accent-text)]">
          <BellRing className="h-3.5 w-3.5" />Action plan · auto-generated
        </span>
        <span className="rounded-full bg-theme-inverse px-2.5 py-0.5 text-[9px] font-bold text-white tabular">3 open</span>
      </div>
      {tasks.map((t) => (
        <div key={t.task} className="flex items-start gap-3 rounded-xl border border-stone-soft bg-theme-surface p-3.5 shadow-sm">
          <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-[5px] border ${t.done ? "border-theme-success-fill bg-theme-success-fill" : "border-theme-border-strong bg-theme-surface"}`}>
            {t.done && <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />}
          </span>
          <span className="min-w-0 flex-1">
            <span className={`block text-[11px] font-semibold leading-snug ${t.done ? "text-theme-muted line-through" : "text-theme-title"}`}>{t.task}</span>
            <span className="mt-1.5 flex flex-wrap items-center gap-2 text-[8.5px] font-semibold text-theme-muted">
              <span className="flex items-center gap-1"><Clock3 className="h-3 w-3" />{t.due}</span>
              <span className="flex items-center gap-1"><UserRound className="h-3 w-3" />{t.owner}</span>
              {t.hot && !t.done && <span className="rounded-full bg-theme-danger-soft px-1.5 py-0.5 text-[7.5px] font-bold uppercase tracking-wide text-theme-danger">Critical path</span>}
            </span>
          </span>
        </div>
      ))}
      <p className="text-center text-[9px] font-semibold uppercase tracking-[0.16em] text-theme-muted">Re-scored automatically on every upload</p>
    </div>
  );
}

function AmendmentVisual() {
  return (
    <div className="flex h-full flex-col gap-2.5">
      <div className="flex items-center justify-between rounded-xl border border-stone-soft bg-theme-surface px-4 py-2.5 shadow-sm">
        <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--tw-accent-text)]">
          <GitCompareArrows className="h-4 w-4" />Corrigendum No. 2 · v3 → v4
        </span>
        <span className="text-[9px] font-bold text-theme-muted tabular">14 Mar 2026</span>
      </div>
      <div className="overflow-hidden rounded-xl border border-stone-soft bg-theme-surface font-mono text-[10px] leading-relaxed shadow-sm">
        <div className="border-b border-stone-soft bg-mist px-4 py-1.5 text-[8.5px] font-bold uppercase tracking-[0.16em] text-theme-muted">§7.2 — Bid Security</div>
        <div className="bg-theme-danger-soft/70 px-4 py-2 text-theme-danger/90">- “…shall be 1% of the bid price, valid 90 days”</div>
        <div className="bg-theme-success-soft/80 px-4 py-2 text-theme-success">+ “…shall be 2% of the bid price, valid 120 days”</div>
        <div className="border-t border-stone-soft bg-mist px-4 py-1.5 text-[8.5px] font-bold uppercase tracking-[0.16em] text-theme-muted">§12.1 — Submission Deadline</div>
        <div className="bg-theme-danger-soft/70 px-4 py-2 text-theme-danger/90">- “…no later than 25 March 2026, 10:00 hrs”</div>
        <div className="bg-theme-success-soft/80 px-4 py-2 text-theme-success">+ “…no later than 28 March 2026, 10:00 hrs”</div>
      </div>
      <div className="rounded-xl border border-theme-warning/25 bg-theme-warning-soft px-4 py-3">
        <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-theme-warning">Impact on your assessment</p>
        <ul className="mt-1.5 space-y-1 text-[10.5px] font-medium leading-snug text-theme-warning">
          <li>• Bid-security amount rises by LKR 480,000 — refresh your financing letter</li>
          <li>• 3 extra days extend your ISO renewal runway — expedites TCH-03 closure</li>
        </ul>
      </div>
    </div>
  );
}

function DashboardVisual() {
  const bars = [34, 41, 38, 52, 61, 58, 66, 74, 71, 78, 84, 92];
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-end justify-between rounded-xl border border-stone-soft bg-theme-surface p-4 shadow-sm">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-theme-muted">Readiness · IT-2026-014</p>
          <p className="mt-1 font-display text-3xl font-semibold text-theme-title tabular">78<span className="text-base text-theme-muted">/100</span></p>
          <p className="mt-0.5 text-[9.5px] font-semibold text-theme-success">▲ 14 pts since first analysis</p>
        </div>
        <svg viewBox="0 0 150 64" className="h-16 w-40" role="img" aria-label="Readiness trend rising over 12 weeks">
          {bars.map((v, i) => (
            <rect
              key={i}
              x={i * 12.5 + 1}
              y={64 - (v / 100) * 58}
              width="8.5"
              rx="1.5"
              height={(v / 100) * 58}
              fill={i >= 9 ? "var(--tw-accent-primary)" : "var(--tw-inverse-bg)"}
              opacity={i >= 9 ? 1 : 0.28 + (v / 100) * 0.6}
            />
          ))}
        </svg>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          { Icon: Wallet, l: "Bid value", v: "LKR 96M" },
          { Icon: Clock3, l: "Deadline", v: "11 days" },
          { Icon: FileCheck2, l: "Docs ready", v: "17 / 21" },
        ].map(({ Icon, l, v }) => (
          <div key={l} className="rounded-xl border border-stone-soft bg-theme-surface p-3 text-center shadow-sm">
            <Icon className="mx-auto h-4 w-4 text-[var(--tw-accent-text)]" strokeWidth={1.8} />
            <p className="mt-1.5 text-[13px] font-bold text-theme-title tabular">{v}</p>
            <p className="text-[8px] font-bold uppercase tracking-wider text-theme-muted">{l}</p>
          </div>
        ))}
      </div>
      <div className="flex-1 rounded-xl border border-stone-soft bg-theme-surface p-4 shadow-sm">
        <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-theme-muted">Submission checklist</p>
        {[
          ["Technical proposal — drafted", true],
          ["Financial proposal — figures verified", true],
          ["Bid security — pending bank issue", false],
          ["Bidder declaration — signed by MD", false],
        ].map(([t, done]) => (
          <div key={t as string} className="mt-2 flex items-center gap-2 text-[10.5px] font-medium text-theme-body">
            {done
              ? <CircleCheck className="h-3.5 w-3.5 shrink-0 text-theme-success" />
              : <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-theme-border-strong" />}
            <span className={done ? "text-theme-muted line-through" : ""}>{t as string}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Module definitions ---------------- */

const MODULES = [
  {
    id: "evidence",
    num: "01",
    tab: "Evidence Passport",
    Icon: IdCard,
    title: "A single source of truth for every document your company owns",
    body: "Upload once — reuse forever. TenderWise organises registrations, financials, certificates and bid security into a structured Evidence Passport, flags expiries before they bite, and keeps every file audit-ready.",
    bullets: ["Smart document vault with expiry & version tracking", "Auto-tagged to tender requirement categories", "One-click evidence packs for submission", "Reuse across unlimited tenders — never re-gather"],
    Visual: EvidenceVisual,
  },
  {
    id: "eligibility",
    num: "02",
    tab: "Eligibility Checker",
    Icon: ScanSearch,
    title: "Every requirement, extracted — and every verdict, explained",
    body: "Upload the tender pack and TenderWise extracts financial, technical and experience criteria, then cross-checks them against your Passport. Each verdict — Met, Not Met, Missing Evidence or Needs Review — cites the exact clause and evidence behind it.",
    bullets: ["Full requirement extraction in under 5 minutes", "Verdicts tied to source clause + your evidence", "Financial, technical & experience thresholds parsed", "Needs-Review flags route to your team, not a black box"],
    Visual: EligibilityVisual,
  },
  {
    id: "gap-to-action",
    num: "03",
    tab: "Gap-to-Action Engine",
    Icon: Workflow,
    title: "Missing something? Get a plan, not a dead end",
    body: "Every gap becomes a concrete, owned, dated task. TenderWise recommends how to close it — renew the certificate, request the letter, clarify the clause — assigns it to your team, and re-scores your eligibility automatically as evidence changes.",
    bullets: ["Gaps converted to tasks with owners & due dates", "AI-recommended corrective actions per gap", "Continuous reassessment on every evidence update", "Critical-path view: what blocks submission most"],
    Visual: GapActionVisual,
  },
  {
    id: "amendment",
    num: "04",
    tab: "Amendment Analyzer",
    Icon: FileDiff,
    title: "Corrigenda don't stand a chance against version intelligence",
    body: "Tender documents change. TenderWise diffs every version, isolates what actually changed — clauses, criteria, deadlines, bid security — and explains precisely how each amendment affects your existing assessment and preparation.",
    bullets: ["Side-by-side clause-level diffing of any two versions", "Deadline & bid-security change alerts, instantly", "Impact narrative: what it means for your bid", "Full amendment history attached to each tender"],
    Visual: AmendmentVisual,
  },
  {
    id: "dashboard",
    num: "05",
    tab: "Readiness Dashboard",
    Icon: Gauge,
    title: "Your entire bid, one living dashboard",
    body: "Readiness scores, outstanding tasks, deadline countdowns, document checklists and submission packs — tracked per tender, per member, per deadline. Owners, managers and directors see exactly what is blocking the bid and when it lands.",
    bullets: ["Live readiness score per tender opportunity", "Deadline countdowns with milestone tracking", "Bid-pack checklist mapped to the BOQ & forms", "Notifications for tasks, expiries & amendments"],
    Visual: DashboardVisual,
  },
];

export default function Capabilities() {
  const [active, setActive] = useState(1);
  const mod = MODULES[active];

  return (
    <section id="platform" className="relative scroll-mt-24 bg-mist py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--tw-accent-text)]">
            <span className="h-px w-8 bg-[var(--tw-accent-primary)]" /> The platform · Five modules <span className="h-px w-8 bg-[var(--tw-accent-primary)]" />
          </p>
          <h2 className="mt-4 text-balance font-display text-4xl font-medium leading-[1.1] tracking-tight text-theme-title sm:text-5xl">
            One intelligent desk, from <span className="not-italic text-[var(--tw-accent-text)]">upload</span> to <span className="not-italic text-[var(--tw-accent-text)]">submission</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-theme-body">
            Each module is powerful alone — together they form a closed loop: evidence in, understanding out, gaps into tasks, readiness re-scored continuously.
          </p>
        </div>

        {/* Tab bar */}
        <div className="mt-10 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Platform modules">
          {MODULES.map((m, i) => {
            const selected = i === active;
            return (
              <button
                key={m.id}
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(i)}
                className={`group flex shrink-0 items-center gap-2.5 rounded-xl border px-4 py-3 text-left transition-all duration-300 ${
                  selected
                    ? "border-[var(--tw-accent-primary)] bg-theme-surface shadow-card ring-1 ring-[var(--tw-accent-primary)]/20"
                    : "border-stone-soft bg-theme-surface/60 hover:border-theme-border-strong hover:bg-theme-surface hover:shadow-card"
                }`}
              >
                <m.Icon className={`h-5 w-5 transition-colors ${selected ? "text-[var(--tw-accent-text)]" : "text-theme-title"}`} strokeWidth={1.7} />
                <span>
                  <span className={`block text-[8px] font-bold uppercase tracking-[0.18em] ${selected ? "text-[var(--tw-accent-text)]" : "text-theme-muted"}`}>Module {m.num}</span>
                  <span className={`block whitespace-nowrap text-[12.5px] font-semibold ${selected ? "text-theme-title" : "text-theme-title/80"}`}>{m.tab}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Panel */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-stone-soft bg-theme-surface shadow-lift">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mod.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="grid lg:grid-cols-2"
            >
              {/* Copy side */}
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--tw-accent-text)]">Module {mod.num} — {mod.tab}</p>
                <h3 className="mt-3 text-balance font-display text-[26px] font-semibold leading-[1.2] text-theme-title sm:text-[30px]">{mod.title}</h3>
                <p className="mt-4 text-[14.5px] leading-relaxed text-theme-body">{mod.body}</p>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 sm:gap-x-4">
                  {mod.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-[12px] font-medium leading-snug text-theme-body">
                      <span className="mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-[var(--tw-accent-soft)]">
                        <Check className="h-3 w-3 text-[var(--tw-accent-text)]" strokeWidth={3} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
                <a href="#cta" className="group mt-7 inline-flex w-fit items-center gap-2 border-b-2 border-[var(--tw-accent-primary)] pb-1 text-[13px] font-bold text-theme-title transition-colors hover:text-[var(--tw-accent-text)]">
                  See {mod.tab} in a live demo
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.2} />
                </a>
              </div>
              {/* Visual side */}
              <div className="relative border-t border-stone-soft bg-mist/60 p-6 sm:p-8 lg:border-l lg:border-t-0">
                <div className="absolute right-6 top-6 flex items-center gap-1.5 rounded-full border border-stone-soft bg-theme-surface px-3 py-1.5 text-[8.5px] font-bold uppercase tracking-[0.16em] text-theme-muted shadow-sm">
                  <Building2 className="h-3 w-3 text-[var(--tw-accent-text)]" /> Live product view
                </div>
                <div className="mx-auto flex h-full max-w-md flex-col pt-8">
                  <mod.Visual />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Assurance strip */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-theme-muted">
          <span className="flex items-center gap-2"><ScrollText className="h-4 w-4 text-[var(--tw-accent-text)]" /> 100% explainable verdicts</span>
          <span className="flex items-center gap-2"><FileCheck2 className="h-4 w-4 text-[var(--tw-accent-text)]" /> Evidence-cited decisions</span>
          <span className="flex items-center gap-2"><Wallet className="h-4 w-4 text-[var(--tw-accent-text)]" /> Priced in LKR for Sri Lankan SMEs</span>
        </div>
      </div>
    </section>
  );
}
