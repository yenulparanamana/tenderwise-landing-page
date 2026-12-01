import Logo from "./Logo";
import { Globe, AtSign, Rss, Mail, MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Platform",
    links: [
      { label: "Evidence Passport", href: "#platform" },
      { label: "AI Eligibility Checker", href: "#platform" },
      { label: "Gap-to-Action Engine", href: "#platform" },
      { label: "Amendment Analyzer", href: "#platform" },
      { label: "Readiness Dashboard", href: "#platform" },
    ],
  },
  {
    title: "Visual Themes",
    links: [
      { label: "Warm Editorial (Paper)", href: "#themes" },
      { label: "Nordic Tech (Azure)", href: "#themes" },
      { label: "Ceylon Sovereign (Sage)", href: "#themes" },
      { label: "Modern Studio (Amber)", href: "#themes" },
      { label: "Compare All Options", href: "#themes" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "SME tender-readiness guide", href: "#faq" },
      { label: "Procurement calendar 2026", href: "#faq" },
      { label: "Bid-security calculator", href: "#faq" },
      { label: "Responsible AI & security", href: "#trust" },
      { label: "Help center & FAQs", href: "#faq" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-stone-soft bg-mist text-theme-body">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top grid */}
        <div className="grid gap-12 py-14 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Logo variant="dark" />
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-theme-body">
              The AI-powered tender intelligence platform for Sri Lankan SMEs — understand every requirement, assess your eligibility, close the gaps, and bid with confidence.
            </p>
            <div className="mt-5 flex gap-2.5">
              {[
                { Icon: Globe, label: "TenderWise website" },
                { Icon: AtSign, label: "TenderWise on social media" },
                { Icon: Rss, label: "TenderWise procurement insights feed" },
                { Icon: Mail, label: "Email TenderWise" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#top"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-lg border border-stone-soft bg-theme-surface text-theme-muted transition-all duration-300 hover:border-[var(--tw-accent-primary)] hover:text-[var(--tw-accent-text)]"
                >
                  <Icon className="h-4.5 w-4.5" strokeWidth={1.7} />
                </a>
              ))}
            </div>
            <div className="mt-6 rounded-xl border border-[var(--tw-accent-soft-border)] bg-[var(--tw-accent-soft)] px-4 py-3">
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--tw-accent-text)]">
                Made in Sri Lanka, for Sri Lanka
              </p>
              <p className="mt-1 text-[11px] leading-snug text-theme-body">
                Aligned with Government Procurement Guidelines, ICTAD standards and the e-Procurement (eFM) ecosystem.
              </p>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} className="lg:col-span-2" aria-label={col.title}>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-theme-muted">{col.title}</p>
              <ul className="mt-3.5 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-[13px] font-medium text-theme-body transition-colors hover:text-[var(--tw-accent-text)]">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contact */}
          <div className="lg:col-span-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-theme-muted">Talk to us</p>
            <ul className="mt-3.5 space-y-3 text-[13px]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--tw-accent-text)]" strokeWidth={1.8} />
                <span className="text-theme-body">Level 14, West Tower,<br />World Trade Center,<br />Echelon Square, Colombo 01</span>
              </li>
              <li>
                <a href="tel:+94117542090" className="flex items-center gap-2.5 text-theme-body transition-colors hover:text-[var(--tw-accent-text)]">
                  <Phone className="h-4 w-4 shrink-0 text-[var(--tw-accent-text)]" strokeWidth={1.8} /> +94 11 754 2090
                </a>
              </li>
              <li>
                <a href="mailto:hello@tenderwise.lk" className="flex items-center gap-2.5 text-theme-body transition-colors hover:text-[var(--tw-accent-text)]">
                  <Mail className="h-4 w-4 shrink-0 text-[var(--tw-accent-text)]" strokeWidth={1.8} /> hello@tenderwise.lk
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--tw-accent-text)]" strokeWidth={1.8} />
                <span className="text-theme-body">Mon–Sat, 8:00–19:00 IST<br /><span className="text-theme-muted">24/7 priority line for Enterprise</span></span>
              </li>
            </ul>
            <a href="#cta" className="group mt-5 inline-flex items-center gap-1.5 text-[12px] font-bold text-[var(--tw-accent-text)] transition-colors hover:opacity-80">
              Book a free 20-minute platform walkthrough
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2.2} />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-stone-soft py-6 text-[11px] text-theme-muted sm:flex-row">
          <p>© 2026 TenderWise (Pvt) Ltd. All rights reserved. · Registered in Sri Lanka · BRC 00284713</p>
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2" aria-label="Legal">
            {["Terms of Service", "Privacy Policy", "Security & Responsible AI", "Data Processing"].map((l) => (
              <a key={l} href="#trust" className="transition-colors hover:text-[var(--tw-accent-text)]">{l}</a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
