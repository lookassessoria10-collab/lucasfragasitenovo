import type { BodyRegion } from "@/content/regenerative";

/**
 * Silhueta humana estilizada (vetorial, sem traços anatômicos detalhados).
 * Usada na primeira dobra (destaque que alterna entre regiões) e no seletor "Onde a dor está limitando você?".
 * Os pontos de cada região estão em `BODY_POINTS`, no mesmo sistema de coordenadas do viewBox,
 * para que botões HTML possam ser posicionados por porcentagem sobre a figura.
 */
export const BODY_VIEWBOX = { w: 200, h: 460 };

export const BODY_POINTS: Record<BodyRegion, { x: number; y: number }> = {
  ombro: { x: 61, y: 95 },
  cotovelo: { x: 43, y: 172 },
  coluna: { x: 100, y: 170 },
  quadril: { x: 131, y: 222 },
  joelho: { x: 121, y: 334 },
  pe: { x: 78, y: 430 },
};

/** Posição do ponto em % da largura/altura da figura. */
export function bodyPointPercent(region: BodyRegion) {
  const p = BODY_POINTS[region];
  return { left: `${(p.x / BODY_VIEWBOX.w) * 100}%`, top: `${(p.y / BODY_VIEWBOX.h) * 100}%` };
}

type Props = {
  /** Região em destaque (ou nenhuma). */
  active?: BodyRegion | null;
  /** Regiões que podem receber destaque (as demais não desenham brilho). */
  regions?: readonly BodyRegion[];
  tone?: "dark" | "light";
  className?: string;
  /** Prefixo dos ids de gradiente (evita colisão quando há duas figuras na página). */
  idPrefix: string;
};

const mirror = (d: string) =>
  d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x: string, y: string) => `${200 - Number(x)} ${y}`);

const ARM = "M58 97 C49 121 45 147 43 172 C41 198 39 221 37 246";
const THIGH = "M83 222 C81 258 80 296 80 332";
const SHIN = "M80 332 C81 366 80 398 79 430";

export function BodyFigure({ active = null, regions, tone = "dark", className = "", idPrefix }: Props) {
  const fill = `${idPrefix}-fill`;
  const glow = `${idPrefix}-glow`;
  const list = regions ?? (Object.keys(BODY_POINTS) as BodyRegion[]);
  const dark = tone === "dark";

  return (
    <svg
      viewBox={`0 0 ${BODY_VIEWBOX.w} ${BODY_VIEWBOX.h}`}
      className={`overflow-visible ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={fill} x1="0" y1="0" x2="0" y2="460" gradientUnits="userSpaceOnUse">
          {dark ? (
            <>
              <stop offset="0" stopColor="#1d4f80" />
              <stop offset="0.55" stopColor="#123a63" />
              <stop offset="1" stopColor="#0b2444" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#d9e4ee" />
              <stop offset="1" stopColor="#c3d2e0" />
            </>
          )}
        </linearGradient>
        <radialGradient id={glow}>
          <stop offset="0" stopColor={dark ? "#00e5d3" : "#00a395"} stopOpacity={dark ? 0.55 : 0.35} />
          <stop offset="1" stopColor={dark ? "#00e5d3" : "#00a395"} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Silhueta: todas as formas com o mesmo preenchimento formam um único corpo */}
      <g
        className={dark ? "[filter:drop-shadow(0_0_1px_rgb(127_245_234/0.55))_drop-shadow(0_0_18px_rgb(26_155_215/0.25))]" : ""}
      >
        <ellipse cx="100" cy="40" rx="21" ry="25" fill={`url(#${fill})`} />
        <path d="M90 58 H110 L112 82 H88 Z" fill={`url(#${fill})`} />
        <path
          d="M60 84 C76 76 124 76 140 84 C152 88 155 100 153 114 L145 168 C142 188 138 204 136 226 L64 226 C62 204 58 188 55 168 L47 114 C45 100 48 88 60 84 Z"
          fill={`url(#${fill})`}
        />
        {[ARM, mirror(ARM)].map((d) => (
          <path key={d} d={d} stroke={`url(#${fill})`} strokeWidth="19" strokeLinecap="round" />
        ))}
        <ellipse cx="36" cy="256" rx="9" ry="13" fill={`url(#${fill})`} />
        <ellipse cx="164" cy="256" rx="9" ry="13" fill={`url(#${fill})`} />
        {[THIGH, mirror(THIGH)].map((d) => (
          <path key={d} d={d} stroke={`url(#${fill})`} strokeWidth="33" strokeLinecap="round" />
        ))}
        {[SHIN, mirror(SHIN)].map((d) => (
          <path key={d} d={d} stroke={`url(#${fill})`} strokeWidth="23" strokeLinecap="round" />
        ))}
        <ellipse cx="76" cy="440" rx="14" ry="7" fill={`url(#${fill})`} />
        <ellipse cx="124" cy="440" rx="14" ry="7" fill={`url(#${fill})`} />
      </g>

      {/* Linha discreta da coluna: aparece só quando a coluna está em destaque */}
      <path
        d="M100 84 C98 120 102 150 100 186 C99 200 100 212 100 222"
        stroke={dark ? "#7ff5ea" : "#00756c"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 7"
        className="transition-opacity duration-700"
        style={{ opacity: active === "coluna" ? 0.9 : 0 }}
      />

      {/* Destaques por região */}
      {list.map((r) => {
        const p = BODY_POINTS[r];
        const on = active === r;
        return (
          <g
            key={r}
            className="transition-opacity duration-700 ease-out-expo"
            style={{ opacity: on ? 1 : 0 }}
          >
            <circle cx={p.x} cy={p.y} r="40" fill={`url(#${glow})`} />
            {on && (
              <circle
                cx={p.x}
                cy={p.y}
                r="11"
                stroke={dark ? "#00e5d3" : "#00756c"}
                strokeWidth="1.5"
                className="region-pulse"
              />
            )}
            <circle cx={p.x} cy={p.y} r="4.5" fill={dark ? "#00e5d3" : "#00756c"} />
          </g>
        );
      })}
    </svg>
  );
}
