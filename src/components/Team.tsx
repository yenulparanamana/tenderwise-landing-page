const MEMBERS = [
  { name: "Vathishi Kiyara", initials: "VK" },
  { name: "Dulina Hesara", initials: "DH" },
  { name: "Kushan Hewavitharana", initials: "KH" },
  { name: "Yenul Paranamana", initials: "YP" },
];

export default function Team() {
  return (
    <section id="team" className="scroll-mt-24 border-b border-stone-soft bg-mist py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--tw-accent-text)]">
            <span className="h-px w-8 bg-[var(--tw-accent-primary)]" /> Our team <span className="h-px w-8 bg-[var(--tw-accent-primary)]" />
          </p>
          <h2 className="mt-4 text-balance font-display text-4xl font-medium leading-[1.1] tracking-tight text-theme-title">
            Minds behind <span className="not-italic text-[var(--tw-accent-text)]">TenderWise</span>
          </h2>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-5 lg:grid-cols-4">
          {MEMBERS.map((m) => (
            <div key={m.name} className="group flex flex-col items-center rounded-2xl border border-stone-soft bg-theme-surface px-4 py-8 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[var(--tw-accent-primary)]/50 hover:shadow-lift">
              <span className="grid h-24 w-24 place-items-center rounded-full border-2 border-[var(--tw-accent-soft-border)] bg-[var(--tw-accent-soft)] font-display text-2xl font-semibold tracking-wide text-[var(--tw-accent-text)] sm:h-28 sm:w-28 sm:text-3xl">
                {m.initials}
              </span>
              <h3 className="mt-5 font-display text-[16px] font-semibold leading-snug text-theme-title sm:text-[18px]">{m.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
