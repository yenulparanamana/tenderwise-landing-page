import { useState } from "react";
import { ArrowLeft, CheckCircle2, CircleCheck, Eye, EyeOff, Lock } from "lucide-react";
import ThemeToggle from "../ThemeToggle";
import { loginUser, registerUser } from "../../utils/demoAuth";

type Mode = "login" | "signup";

type AuthPageProps = {
  mode: Mode;
};

const POINTS = [
  "See every tender requirement, with the page it came from",
  "Know exactly why you are eligible – or why not",
  "Turn missing evidence into a clear task list",
];

const inputClass =
  "w-full rounded-xl border border-stone-soft bg-theme-surface px-4 py-3 text-[14px] text-theme-title " +
  "placeholder:text-theme-muted outline-none transition-colors " +
  "focus:border-[var(--tw-accent-primary)] focus:ring-2 focus:ring-[var(--tw-accent-soft-border)]";

const labelClass = "mb-1.5 block text-[13px] font-semibold text-theme-title";

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z" />
    </svg>
  );
}

export default function AuthPage({ mode }: AuthPageProps) {
  const isLogin = mode === "login";

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const switchMode = (next: Mode) => {
    setError("");
    setNotice("");
    setPassword("");
    setConfirm("");
    window.location.hash = next === "login" ? "#/login" : "#/signup";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (isLogin) {
      if (!password) {
        setError("Please enter your password.");
        return;
      }
      setBusy(true);
      try {
        await loginUser(email, password);
        window.location.hash = "#/dashboard";
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setBusy(false);
      }
      return;
    }

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    setBusy(true);
    try {
      await registerUser({ name, company, email, password });
      // Account created: go to the log in form with the email filled in
      setPassword("");
      setConfirm("");
      window.location.hash = "#/login";
      setNotice("Account created. Log in with your email and password.");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper font-sans text-theme-title antialiased lg:flex-row">
      {/* Left brand panel */}
      <aside className="relative flex flex-col justify-between overflow-hidden border-b border-stone-soft bg-[linear-gradient(160deg,var(--tw-accent-soft)_0%,var(--tw-bg-subtle)_100%)] px-6 py-8 sm:px-12 lg:w-[43%] lg:border-b-0 lg:border-r lg:px-14 lg:py-14">
        <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-40" aria-hidden="true" />

        <div className="relative">
          <a href="#top" className="inline-block leading-none" aria-label="TenderWise - Back to home">
            <span className="block font-display text-[26px] font-semibold tracking-tight text-theme-title">
              Tender<span style={{ color: "var(--tw-logo-accent)" }}>Wise</span>
            </span>
            <span className="mt-1.5 block text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--tw-accent-text)]">
              Tender Intelligence
            </span>
          </a>
        </div>

        <div className="relative mt-10 lg:mt-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--tw-accent-text)]">
            AI tender intelligence · Built for Sri Lanka
          </p>
          <h1 className="mt-3 font-display text-4xl font-normal leading-[1.08] text-theme-title sm:text-5xl">
            Know if you qualify
            <br />
            <span style={{ color: "var(--tw-accent-primary)" }}>before you bid.</span>
          </h1>

          <ul className="mt-10 hidden space-y-4 sm:block">
            {POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3 text-[14px] text-theme-body">
                <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--tw-accent-primary)]" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative mt-10 hidden text-[12px] text-theme-muted lg:block">
          Your documents are private to your company and never shared.
        </p>
      </aside>

      {/* Right form panel */}
      <main className="relative flex flex-1 flex-col bg-theme-surface">
        <div className="flex items-center justify-between px-6 pt-6 sm:px-10">
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-theme-muted transition-colors hover:text-theme-title"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </a>
          <ThemeToggle />
        </div>

        <div className="flex flex-1 items-center justify-center px-6 py-10 sm:px-10">
          <div className="w-full max-w-[400px]">
            <h2 className="font-display text-[34px] font-normal leading-tight text-theme-title">
              {isLogin ? "Welcome back" : "Create your account"}
            </h2>
            <p className="mt-2 text-[14px] text-theme-muted">
              {isLogin
                ? "Log in to check your tenders and tasks."
                : "Start your free tender assessment in under a minute."}
            </p>

            <button
              type="button"
              onClick={() => {
                setError("");
                setNotice("Google sign-in is not available in this demo. Please use email and password.");
              }}
              className="mt-7 flex w-full items-center justify-center gap-2.5 rounded-full border border-stone-soft bg-theme-surface px-4 py-3 text-[13px] font-semibold text-theme-title transition-colors hover:border-[var(--tw-accent-primary)] hover:bg-mist"
            >
              <GoogleIcon />
              Continue with Google
            </button>

            <div className="my-6 flex items-center gap-4 text-[12px] text-theme-muted">
              <span className="h-px flex-1 bg-[var(--tw-border-color)]" />
              or
              <span className="h-px flex-1 bg-[var(--tw-border-color)]" />
            </div>

            {notice && (
              <div
                role="status"
                className="mb-5 flex items-start gap-2 rounded-xl border border-theme-success/25 bg-theme-success-soft px-4 py-3 text-[13px] text-theme-success"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                {notice}
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mb-5 rounded-xl border border-theme-danger/25 bg-theme-danger-soft px-4 py-3 text-[13px] text-theme-danger"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {!isLogin && (
                <>
                  <div>
                    <label htmlFor="auth-name" className={labelClass}>Full name</label>
                    <input
                      id="auth-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Nimal Perera"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="auth-company" className={labelClass}>
                      Company <span className="font-normal text-theme-muted">(optional)</span>
                    </label>
                    <input
                      id="auth-company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Perera Constructions (Pvt) Ltd"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </>
              )}

              <div>
                <label htmlFor="auth-email" className={labelClass}>Email</label>
                <input
                  id="auth-email"
                  type="email"
                  autoComplete="email"
                  placeholder="nimal.perera@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="auth-password" className={labelClass}>Password</label>
                <div className="relative">
                  <input
                    id="auth-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete={isLogin ? "current-password" : "new-password"}
                    placeholder={isLogin ? "Enter your password" : "At least 6 characters"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`${inputClass} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-theme-muted transition-colors hover:text-theme-title"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {isLogin && (
                  <div className="mt-2 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setError("");
                        setNotice("Password reset is not available in this demo.");
                      }}
                      className="text-[12px] font-semibold text-[var(--tw-accent-text)] hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}
              </div>

              {!isLogin && (
                <div>
                  <label htmlFor="auth-confirm" className={labelClass}>Confirm password</label>
                  <input
                    id="auth-confirm"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Re-enter your password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    className={inputClass}
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={busy}
                className="!mt-6 w-full rounded-full px-4 py-3.5 text-[14px] font-bold text-[var(--tw-btn-text)] shadow-[0_12px_30px_-12px_var(--tw-glow)] transition-all hover:brightness-105 disabled:opacity-60"
                style={{
                  backgroundImage:
                    "linear-gradient(100deg, var(--tw-accent-light) -40%, var(--tw-accent-primary) 45%, var(--tw-accent-hover) 100%)",
                }}
              >
                {busy ? "Please wait…" : isLogin ? "Log in" : "Create account"}
              </button>
            </form>

            <p className="mt-5 flex items-center justify-center gap-1.5 text-[12px] text-theme-muted">
              <Lock className="h-3.5 w-3.5" />
              Secured with encrypted connection
            </p>

            <p className="mt-3 text-center text-[13px] text-theme-body">
              {isLogin ? "New to TenderWise? " : "Already have an account? "}
              <button
                type="button"
                onClick={() => switchMode(isLogin ? "signup" : "login")}
                className="font-semibold text-[var(--tw-accent-text)] hover:underline"
              >
                {isLogin ? "Create an account" : "Log in"}
              </button>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
