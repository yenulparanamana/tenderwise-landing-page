import Logo from "./Logo";
import { Mail, MapPin } from "lucide-react";

// Same sections as the navbar, so clicking scrolls to that part of the page
const EXPLORE_LINKS = [
  { label: "Platform", href: "#platform" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Showcase", href: "#showcase" },
  { label: "Team", href: "#team" },
  { label: "FAQ", href: "#faq" },
];

// TODO: replace with the real TenderWise Instagram profile URL
const INSTAGRAM_URL = "https://www.instagram.com/your-instagram-handle/";

// lucide-react v1 no longer ships brand icons, so the Instagram logo is drawn here
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-stone-soft bg-mist text-theme-body">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top grid */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-5">
            <Logo variant="dark" />
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-theme-body">
              The AI-powered tender intelligence platform for Sri Lankan SMEs — understand every requirement, assess your eligibility, close the gaps, and bid with confidence.
            </p>
            <div className="mt-6 max-w-xs rounded-xl border border-[var(--tw-accent-soft-border)] bg-[var(--tw-accent-soft)] px-4 py-3">
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--tw-accent-text)]">
                Made in Sri Lanka, for Sri Lanka
              </p>
              <p className="mt-1 text-[11px] leading-snug text-theme-body">
                Aligned with Government Procurement Guidelines, ICTAD standards and the e-Procurement (eFM) ecosystem.
              </p>
            </div>
          </div>

          {/* Explore */}
          <nav className="lg:col-span-3" aria-label="Explore">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-theme-muted">Explore</p>
            <ul className="mt-3.5 space-y-2.5">
              {EXPLORE_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[13px] font-medium text-theme-body transition-colors hover:text-[var(--tw-accent-text)]">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact us */}
          <div className="lg:col-span-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-theme-muted">Contact us</p>
            <ul className="mt-3.5 space-y-3 text-[13px]">
              <li>
                <a href="mailto:tenderwise.team@gmail.com" className="flex items-center gap-2.5 text-theme-body transition-colors hover:text-[var(--tw-accent-text)]">
                  <Mail className="h-4 w-4 shrink-0 text-[var(--tw-accent-text)]" strokeWidth={1.8} /> tenderwise.team@gmail.com
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-theme-body transition-colors hover:text-[var(--tw-accent-text)]">
                  <InstagramIcon className="h-4 w-4 shrink-0 text-[var(--tw-accent-text)]" /> Instagram
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--tw-accent-text)]" strokeWidth={1.8} />
                <span className="text-theme-body">Colombo, Sri Lanka</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex items-center justify-center border-t border-stone-soft py-6 text-[11px] text-theme-muted sm:justify-start">
          <p>© 2026 TenderWise. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
