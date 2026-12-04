import { regenerativeFinal } from "@/content/regenerative";

/** Posições (em %) das atividades ao longo do traçado. */
const SPOTS = [
  { left: "16%", top: "72%" },
  { left: "30%", top: "40%" },
  { left: "52%", top: "63%" },
  { left: "66%", top: "25%" },
  { left: "82%", top: "54%" },
  { left: "76%", top: "87%" },
];

/**
 * Composição do encerramento: atividades do dia a dia ligadas por um traçado em movimento.
 * Evoca autonomia e rotina sem sugerir resultado de tratamento. Decorativa para leitores de tela.
 */
export function ActivityPath() {
  const items = regenerativeFinal.activities.slice(0, SPOTS.length);
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-[30rem]" aria-hidden="true">
      <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgb(0_229_211/0.10),transparent_68%)]" />
      <svg viewBox="0 0 500 400" className="absolute inset-0 h-full w-full" fill="none">
        <path
          d="M40 290 C110 250 90 160 150 160 C220 160 210 260 260 250 C310 240 280 110 330 100 C390 90 430 200 400 220 C370 240 330 300 380 340"
          stroke="#00e5d3"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          strokeDasharray="4 10"
          strokeLinecap="round"
          className="activity-dash"
        />
      </svg>
      {items.map((label, i) => (
        <span
          key={label}
          className="activity-chip absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/12 bg-navy-850/90 px-4 py-2 text-sm font-semibold text-white/90 shadow-[0_12px_30px_-18px_rgb(0_0_0/0.8)] backdrop-blur"
          style={{ ...SPOTS[i], animationDelay: `${i * -1.3}s` }}
        >
          <span className="mr-2 inline-block size-1.5 -translate-y-px rounded-full bg-accent align-middle" />
          {label}
        </span>
      ))}
    </div>
  );
}
