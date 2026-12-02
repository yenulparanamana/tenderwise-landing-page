
import {
  Building2,
  Wheat,
  Ship,
  Layers,
  Anchor,
  Mountain,
  Factory,
  Hammer,
  Zap,
  Sun,
} from "lucide-react";

const CLIENTS = [
  { name: "Serendib Engineering", Icon: Building2 },
  { name: "Lanka Agro Foods", Icon: Wheat },
  { name: "Ceylon Bay Exports", Icon: Ship },
  { name: "Kandurata Textiles", Icon: Layers },
  { name: "Galle Maritime", Icon: Anchor },
  { name: "Uva Highlands Plantations", Icon: Mountain },
  { name: "Rohan Industries", Icon: Factory },
  { name: "Malwa Constructions", Icon: Hammer },
  { name: "Taprobane Renewables", Icon: Zap },
  { name: "Sunera Ceramics", Icon: Sun },
];

const STATS = [
  { value: "2,400+", label: "SMEs onboard across Sri Lanka" },
  { value: "18,500", label: "tender documents analysed by AI" },
  { value: "LKR 38B+", label: "in bid value assessed on-platform" },
  { value: "71%", label: "average reduction in bid prep time" },
];

export default function LogoMarquee() {
  const loop = [...CLIENTS, ...CLIENTS];

  return (
    <section
      aria-label="Trusted by Sri Lankan enterprises"
      className="relative w-full max-w-full overflow-x-clip border-b border-stone-soft bg-white pb-10 pt-8"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-[10.5px] font-semibold uppercase tracking-[0.22em] text-slate-400">
          Powering bid-readiness for 2,400+ Sri Lankan SMEs
        </p>

        {/* Scrolling client logos */}
        <div className="mt-6 w-full overflow-hidden">
          <div
            className="mask-fade-x animate-marquee flex w-max items-center gap-14 whitespace-nowrap"
            aria-hidden="true"
          >
            {loop.map(({ name, Icon }, i) => (
              <span
                key={i}
                className="flex items-center gap-2 text-navy-900/40 transition-colors duration-300 hover:text-gold-700"
              >
                <Icon className="h-4.5 w-4.5" strokeWidth={1.6} />
                <span className="font-display text-[15px] font-medium tracking-tight">
                  {name}
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-10 grid grid-cols-2 gap-y-6 border-t border-stone-soft pt-8 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center sm:text-left">
              <p className="font-display text-2xl font-semibold text-gold-700 tabular sm:text-[28px]">
                {s.value}
              </p>
              <p className="mx-auto mt-1 max-w-[150px] text-[10px] font-medium leading-snug text-slate-500 sm:mx-0">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
