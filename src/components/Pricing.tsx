import { useState } from "react";
import { Check, Minus, Sparkles, ArrowRight, PhoneCall } from "lucide-react";

const TIERS = [
  {
    name: "Starter",
    tagline: "For first-time bidders",
    monthly: 0,
    annual: 0,
    cta: "Start free forever",
    featured: false,
    features: [
      ["1 active tender analysis", true],
      ["Evidence Passport — up to 15 documents", true],
      ["Basic eligibility verdict (Met / Missing)", true],
      ["Document expiry reminders", true],
      ["Gap-to-Action automation", false],
      ["Amendment tracking & impact", false],
      ["Bid-pack checklist & submission prep", false],
      ["Support", false],
    ] as [string, boolean][],
  },
  {
    name: "Growth",
    tagline: "For SMEs bidding every quarter",
    monthly: 9500,
    annual: 7600,
    cta: "Start 14-day free trial",
    featured: true,
    features: [
      ["Unlimited tender analyses", true],
      ["Unlimited Evidence Passport & packs", true],
      ["Explainable verdicts — all 4 states, with citations", true],
      ["Gap-to-Action engine with task assignment", true],
      ["Amendment analyzer — up to 20 versions per tender", true],
      ["Readiness dashboard & deadline notifications", true],
      ["3 team seats · role-based access", true],
      ["Priority support — 4 business hours", true],
    ] as [string, boolean][],
  },
  {
    name: "Enterprise",
    tagline: "For groups, JVs & contractors",
    monthly: -1,
    annual: -1,
    cta: "Talk to our team",
    featured: false,
    features: [
      ["Everything in Growth, unlimited seats", true],
      ["Unlimited versions & amendment history", true],
      ["JV / consortium evidence pooling", true],
      ["SSO/SAML, dedicated VPC or on-prem option", true],
      ["API access & ERP / e-Procurement integration", true],
      ["Dedicated success manager & bid playbooks", true],
      ["99.9% uptime SLA · quarterly security reviews", true],
      ["24/7 priority support line", true],
    ] as [string, boolean][],
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="scroll-mt-24 border-b border-stone-soft bg-theme-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--tw-accent-text)]">
            <span className="h-px w-8 bg-[var(--tw-accent-primary)]" /> Pricing <span className="h-px w-8 bg-[var(--tw-accent-primary)]" />
          </p>
          <h2 className="mt-4 text-balance font-display text-4xl font-medium leading-[1.1] tracking-tight text-theme-title sm:text-5xl">
            Less than <span className="not-italic text-[var(--tw-accent-text)]">one hour</span> of a consultant&rsquo;s fee
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-theme-body">
            Transparent LKR pricing. No setup fees, no seat traps, cancel anytime. A single disqualification avoided pays for a decade of Growth.
          </p>

          {/* Toggle */}
          <div className="mt-7 inline-flex items-center rounded-full border border-stone-soft bg-mist p-1.5" role="group" aria-label="Billing period">
            {([["Monthly", false], ["Annual · save 20%", true]] as [string, boolean][]).map(([label, value]) => (
              <button
                key={label}
                onClick={() => setAnnual(value)}
                aria-pressed={annual === value}
                className={`rounded-full px-5 py-2 text-[12px] font-bold transition-all duration-300 ${
                  annual === value ? "bg-theme-surface text-theme-title shadow-sm" : "text-theme-muted hover:text-theme-title"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:gap-7">
          {TIERS.map((tier) => {
            const price = tier.monthly === -1 ? null : annual ? tier.annual : tier.monthly;
            const featured = tier.featured;
            return (
              <div
                key={tier.name}
                className={`relative flex flex-col rounded-3xl p-7 transition-all duration-300 sm:p-8 ${
                  featured
                    ? "border-2 border-[var(--tw-accent-primary)] bg-theme-surface shadow-[0_30px_70px_-28px_rgba(8,26,46,0.25)] ring-2 ring-[var(--tw-accent-primary)]/20 lg:-my-4 lg:py-12"
                    : "border border-stone-soft bg-theme-surface shadow-card hover:-translate-y-1.5 hover:shadow-lift"
                }`}
              >
                {featured && (
                  <span
                    className="theme-accent-btn absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em]"
                  >
                    <Sparkles className="h-3.5 w-3.5" strokeWidth={2.2} /> Most popular
                  </span>
                )}
                <h3 className="font-display text-[22px] font-semibold text-theme-title">{tier.name}</h3>
                <p className={`mt-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] ${featured ? "text-[var(--tw-accent-text)]" : "text-theme-muted"}`}>{tier.tagline}</p>
                <div className="mt-5 flex items-end gap-2">
                  {price === null ? (
                    <span className="font-display text-[44px] font-semibold leading-none text-theme-title">Custom</span>
                  ) : price === 0 ? (
                    <>
                      <span className="font-display text-[52px] font-semibold leading-none text-theme-title">Free</span>
                      <span className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-theme-muted">forever</span>
                    </>
                  ) : (
                    <>
                      <span className="font-display text-[46px] font-semibold leading-none text-theme-title tabular">
                        <span className="align-top text-[18px]">LKR</span> {price.toLocaleString()}
                      </span>
                      <span className="mb-1.5 text-[11px] font-semibold leading-tight text-theme-muted">/ seat-pool<br />per month</span>
                    </>
                  )}
                </div>
                {price !== null && price > 0 && (
                  <p className="mt-1.5 text-[10px] font-semibold text-[var(--tw-accent-text)]">
                    {annual ? `Billed annually (LKR ${(price * 12).toLocaleString()}/yr)` : "Billed monthly · switch to annual & save 20%"}
                  </p>
                )}
                <ul className="mt-6 flex-1 space-y-2.5 border-t border-stone-soft pt-6">
                  {tier.features.map(([feat, included]) => (
                    <li key={feat} className="flex items-start gap-2.5 text-[12px] leading-snug">
                      {included
                        ? <Check className={`mt-0.5 h-4 w-4 shrink-0 ${featured ? "text-[var(--tw-accent-primary)]" : "text-theme-success"}`} strokeWidth={2.6} />
                        : <Minus className="mt-0.5 h-4 w-4 shrink-0 text-theme-muted" strokeWidth={2.2} />}
                      <span className={included ? "text-theme-body" : "text-theme-muted"}>{feat}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#cta"
                  className={`group mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-md text-[13.5px] font-bold transition-all duration-300 ${
                    featured
                      ? "theme-accent-btn"
                      : "border border-theme-border-strong bg-theme-inverse text-theme-on-inverse hover:bg-theme-inverse-hover"
                  }`}
                >
                  {tier.cta}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.3} />
                </a>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-8">
          <p className="text-[11px] font-medium text-theme-muted">All prices exclude VAT · Government &amp; non-profit discounts available · LKR invoicing</p>
          <a href="#cta" className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-theme-title underline decoration-[var(--tw-accent-primary)] decoration-2 underline-offset-4 hover:text-[var(--tw-accent-text)]">
            <PhoneCall className="h-3.5 w-3.5" /> Prefer to talk first? +94 11 754 2090
          </a>
        </div>
      </div>
    </section>
  );
}
