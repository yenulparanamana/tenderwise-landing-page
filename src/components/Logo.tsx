
type LogoProps = {
  variant?: "dark" | "light";
  className?: string;
};

export default function Logo({
  variant = "dark",
  className = "",
}: LogoProps) {
  const onDark = variant === "light";

  return (
    <a
      href="#top"
      className={`group inline-flex items-center ${className}`}
      aria-label="TenderWise - Back to top"
    >
      {/* TenderWise text logo */}
      <span className="leading-none">
        <span
          className={`block font-display text-[21px] font-semibold tracking-tight ${
            onDark ? "text-white" : "text-theme-title"
          }`}
        >
          Tender
          <span style={{ color: "var(--tw-logo-accent)" }}>
            Wise
          </span>
        </span>

        {/* Brand subtitle */}
        <span
          className={`mt-1 block text-[9px] font-semibold uppercase tracking-[0.18em] ${
            onDark ? "text-white/70" : "text-theme-muted"
          }`}
        >
          Tender Intelligence
        </span>
      </span>
    </a>
  );
}
