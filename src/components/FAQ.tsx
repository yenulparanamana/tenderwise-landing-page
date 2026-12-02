import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";

const FAQS = [
  {
    q: "Is TenderWise a tender listing website?",
    a: "No — and deliberately so. Listing portals show you opportunities; TenderWise helps you actually win them. We analyse the tender document itself, assess your preliminary eligibility against your own evidence, explain every verdict, and drive your preparation from gap analysis to submission. It is preparation intelligence, not aggregation.",
  },
  {
    q: "How accurate is the AI eligibility assessment?",
    a: "TenderWise delivers a high-quality preliminary assessment, not a legal opinion. Every verdict is explainable — tied to the exact source clause and your exact evidence — which is precisely so your team can verify it quickly. In our benchmarks on Sri Lankan tender packs, requirement extraction matches expert review on 96% of mandatory criteria. Where the AI is uncertain, we flag 'Needs Review' rather than guess.",
  },
  {
    q: "Will my company's documents be used to train AI models?",
    a: "Never. Your Evidence Passport is encrypted at rest and in transit (AES-256 / TLS 1.3), stored in-region, and accessed only to serve you. We do not use customer documents to train public models, and we never share your data with other bidders, government agencies or third parties. You can export or permanently delete everything at any time.",
  },
  {
    q: "Do I need technical or tendering expertise to use it?",
    a: "No. If you can upload a PDF, you can run TenderWise. It was designed for businesses without a dedicated tender team — owners, managers, finance and compliance officers. The platform explains requirements in plain English, assigns gaps automatically, and guides you to submission. Help is always one click away: in-app chat, tender playbooks, and (on Growth and above) priority human support.",
  },
  {
    q: "How does continuous reassessment work?",
    a: "Your evidence is a living asset. When you upload a renewed certificate, a new audit report or a completion letter, TenderWise re-evaluates every open tender that depends on it — within seconds. Gaps that are closed automatically turn into verified-met verdicts, owners get notified, and your readiness scores update wherever that evidence is referenced.",
  },
  {
    q: "What happens when a corrigendum or amendment is issued?",
    a: "Upload the new version and TenderWise produces a clause-level diff against the previous one: what changed, what it means for your eligibility, bid security, deadlines and required actions. You receive an impact briefing — not just a red-lined PDF — and your preparation plan is adjusted automatically.",
  },
  {
    q: "Does TenderWise cover Sri Lankan government procurement procedures?",
    a: "Yes. TenderWise is tuned for Sri Lanka's procurement landscape — National Competitive Bidding (NCB), Shopping, Limited/International Competitive Bidding, and Cabinet-Appointed Procurement Guidelines, plus the e-Procurement (eFM) ecosystem. Financial thresholds, bid-security conventions and form requirements reflect local practice, and we update coverage as guidelines evolve.",
  },
  {
    q: "Can I cancel anytime? What about pricing in LKR?",
    a: "Absolutely — monthly plans cancel any month, and annual plans are prorated. All invoices are in LKR with VAT handling, and we offer meaningful discounts for government departments, universities, co-operatives and non-profits. Start with Starter (free) or a 14-day Growth trial; upgrade only when you are winning more bids.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="scroll-mt-24 bg-paper py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--tw-accent-text)]">
              <span className="h-px w-8 bg-[var(--tw-accent-primary)]" /> FAQ
            </p>
            <h2 className="mt-4 text-balance font-display text-4xl font-medium leading-[1.1] tracking-tight text-theme-title">
              Asked by Sri Lanka&rsquo;s <span className="not-italic text-[var(--tw-accent-text)]">most careful bidders</span>
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-theme-body">
              Everything about security, accuracy, LKR pricing and local procurement practice. Still curious? Our team answers within one business day.
            </p>
            <a
              href="#cta"
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[var(--tw-accent-soft-border)] bg-[var(--tw-accent-soft)] px-5 py-3.5 text-[13px] font-bold text-theme-title transition-all hover:bg-theme-surface"
            >
              <MessageCircleQuestion className="h-5 w-5 text-[var(--tw-accent-text)]" strokeWidth={1.8} />
              Chat with a tender specialist
            </a>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-stone-soft overflow-hidden rounded-2xl border border-stone-soft bg-theme-surface shadow-card">
              {FAQS.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={i}>
                    <button
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-button-${i}`}
                      className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left transition-colors hover:bg-mist/60 sm:px-7"
                    >
                      <span className={`text-[15px] font-semibold leading-snug transition-colors ${isOpen ? "text-theme-title" : "text-theme-body"}`}>{item.q}</span>
                      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${isOpen ? "rotate-180 border-[var(--tw-accent-primary)] bg-[var(--tw-accent-primary)] text-[var(--tw-btn-text)]" : "border-stone-soft text-theme-muted"}`}>
                        <ChevronDown className="h-4 w-4" strokeWidth={2.2} />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${i}`}
                          role="region"
                          aria-labelledby={`faq-button-${i}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-stone-soft bg-mist/40 px-6 pb-6 pt-4 text-[13.5px] leading-relaxed text-theme-body sm:px-7">{item.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
