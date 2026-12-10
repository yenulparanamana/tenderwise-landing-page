import { FileSearch, ListChecks, LogOut, ShieldCheck, Upload } from "lucide-react";
import ThemeToggle from "../ThemeToggle";
import type { DemoUser } from "../../utils/demoAuth";
import { logoutUser } from "../../utils/demoAuth";

type DashboardProps = {
  user: DemoUser;
};

const STATS = [
  { label: "Tenders analysed", value: "0", icon: FileSearch },
  { label: "Eligibility checks", value: "0", icon: ShieldCheck },
  { label: "Open tasks", value: "0", icon: ListChecks },
];

export default function Dashboard({ user }: DashboardProps) {
  const firstName = user.name.split(" ")[0] || user.name;

  const handleLogout = () => {
    logoutUser();
    window.location.hash = "#/login";
  };

  return (
    <div className="min-h-screen bg-paper font-sans text-theme-title antialiased">
      <header className="border-b border-stone-soft bg-theme-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <a href="#top" className="leading-none" aria-label="TenderWise - Back to home">
            <span className="block font-display text-[21px] font-semibold tracking-tight text-theme-title">
              Tender<span style={{ color: "var(--tw-logo-accent)" }}>Wise</span>
            </span>
            <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.18em] text-theme-muted">
              Tender Intelligence
            </span>
          </a>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-soft px-4 py-2.5 text-[12px] font-semibold text-theme-title transition-colors hover:bg-mist"
            >
              <LogOut className="h-4 w-4" />
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--tw-accent-text)]">
          Your workspace
        </p>
        <h1 className="mt-2 font-display text-4xl font-normal text-theme-title">
          Welcome, {firstName}.
        </h1>
        <p className="mt-2 text-[14px] text-theme-body">
          You are logged in as <span className="font-semibold text-theme-title">{user.email}</span>
          {user.company && <> · {user.company}</>}
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {STATS.map(({ label, value, icon: Icon }) => (
            <div key={label} className="rounded-2xl border border-stone-soft bg-theme-surface p-6 shadow-card">
              <Icon className="h-5 w-5 text-[var(--tw-accent-primary)]" />
              <p className="mt-4 font-display text-3xl text-theme-title">{value}</p>
              <p className="mt-1 text-[13px] text-theme-muted">{label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-dashed border-[var(--tw-accent-soft-border)] bg-[var(--tw-accent-soft)] p-10 text-center">
          <Upload className="mx-auto h-8 w-8 text-[var(--tw-accent-text)]" />
          <h2 className="mt-4 font-display text-2xl text-theme-title">Upload your first tender pack</h2>
          <p className="mx-auto mt-2 max-w-md text-[14px] text-theme-body">
            TenderWise will read the requirements, check your eligibility and build your task list.
            This feature is coming in the next release.
          </p>
          <button
            type="button"
            disabled
            className="theme-accent-btn mt-6 rounded-full px-6 py-3 text-[13px] font-bold opacity-60"
          >
            Upload tender (coming soon)
          </button>
        </div>
      </main>
    </div>
  );
}
