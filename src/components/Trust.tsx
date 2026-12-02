import { Microscope, LockKeyhole, UserCheck, FileLock2, BadgeCheck } from "lucide-react";

const PILLARS = [
  {
    Icon: Microscope,
    title: "Explainable by design",
    body: "No black boxes. Every eligibility verdict links back to the exact clause in the tender pack and the exact document in your Evidence Passport — with the reasoning in plain English.",
  },
  {
    Icon: FileLock2,
    title: "Your data stays yours",
    body: "Your documents are encrypted at rest and in transit (AES-256 / TLS 1.3), stored in-region, and never used to train public AI models. Export or delete everything, anytime.",
  },
  {
    Icon: UserCheck,
    title: "Human-in-the-loop, always",
    body: "TenderWise delivers a preliminary, AI-assisted assessment — never a legal or compliance verdict. Final submission decisions stay with your qualified team. Decisions carry receipts.",
  },
  {
    Icon: LockKeyhole,
    title: "Security without compromise",
    body: "Role-based access, full audit trails, SSO/SAML for enterprise, and least-privilege infrastructure — aligned to Sri Lanka's PDPA principles and ISO/IEC 27001 controls.",
  },
];

const BADGES = ["ISO/IEC 27001 aligned", "PDPA (Sri Lanka) conscious", "TLS 1.3 · AES-256", "Role-based access & audit logs", "99.9% uptime SLA · Enterprise"];

export default function Trust() {
  return (
    <section id="trust" className="border-b border-stone-soft bg-paper py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--tw-accent-text)]">
              <span className="h-px w-8 bg-[var(--tw-accent-primary)]" /> Trust & responsible AI
            </p>
            <h2 className="mt-4 text-balance font-display text-4xl font-medium leading-[1.1] tracking-tight text-theme-title">
              AI you can defend in <span className="not-italic text-[var(--tw-accent-text)]">the boardroom</span>
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-theme-body">
              Government tenders demand accountability. TenderWise is engineered so every recommendation is traceable, every verdict is explainable, and every human stays in charge.
            </p>
            <div className="mt-6 rounded-2xl border border-stone-soft bg-mist p-4">
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-theme-muted">Our responsible-AI pledge</p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-theme-body">TenderWise assists judgement — it does not replace it. Where confidence is low, we say so, route to a human, and show our work.</p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="grid gap-4 sm:grid-cols-2">
              {PILLARS.map(({ Icon, title, body }) => (
                <div key={title} className="group rounded-2xl border border-stone-soft bg-theme-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[var(--tw-accent-primary)]/50 hover:shadow-lift">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-theme-inverse">
                    <Icon className="h-5.5 w-5.5 text-white" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-4 font-display text-[18px] font-semibold text-theme-title">{title}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-theme-body">{body}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {BADGES.map((b) => (
                <span key={b} className="inline-flex items-center gap-1.5 rounded-full border border-stone-soft bg-theme-surface px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-theme-body">
                  <BadgeCheck className="h-3.5 w-3.5 text-[var(--tw-accent-text)]" strokeWidth={2} /> {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
