import { regenerativeExplainer } from "@/content/regenerative";
import { weave } from "./weave";

const fibers = weave(200);

/** Miniaturas da passagem "articulação → tecido", no mesmo traço da abertura (versão para fundo claro). */
function JointMini() {
  return (
    <svg viewBox="0 0 120 120" className="size-full" fill="none" aria-hidden="true">
      <g stroke="#1A9BD7" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 46 6 C 47 26 47 38 46 46 C 44 54 34 58 32 66 C 30 74 37 78 43 77 C 47 77 49 75 51 73 Q 55 70 59 73 C 61 75 63 77 67 77 C 73 78 80 74 78 66 C 76 58 66 54 64 46 C 63 38 63 26 64 6" />
        <path d="M 30 82 C 40 79 50 81 55 80 L 60 76 L 65 80 C 70 81 80 79 90 82 C 91 88 84 92 77 96 C 73 99 72 106 72 116 M 30 82 C 29 88 36 92 43 96 C 47 99 48 106 48 116" />
      </g>
      <circle cx="72" cy="79" r="11" fill="#00E5D3" fillOpacity="0.18" />
      <circle cx="72" cy="79" r="3.5" fill="#00756c" />
    </svg>
  );
}

function FiberMini() {
  return (
    <svg viewBox="0 0 120 120" className="size-full" fill="none" aria-hidden="true">
      <defs>
        <clipPath id="explainer-fiber-clip">
          <circle cx="60" cy="60" r="56" />
        </clipPath>
      </defs>
      <circle cx="60" cy="60" r="56" fill="#f2f5f8" />
      <g clipPath="url(#explainer-fiber-clip)" strokeLinecap="round">
        <g transform="translate(-40 -40) rotate(-18 100 100)">
          {fibers.main.map((f, i) => (
            <path key={i} d={f.d} stroke={f.strong ? "#00756c" : "#1A9BD7"} strokeOpacity={f.strong ? 0.9 : 0.45} strokeWidth={f.strong ? 1.6 : 1.1} />
          ))}
        </g>
        <g transform="translate(-40 -40) rotate(16 100 100)">
          {fibers.cross.map((f, i) => (
            <path key={i} d={f.d} stroke="#1A9BD7" strokeOpacity="0.3" strokeWidth="1" />
          ))}
        </g>
      </g>
      <circle cx="60" cy="60" r="56" stroke="#00756c" strokeOpacity="0.55" strokeWidth="1.2" />
    </svg>
  );
}

/** Seção 2 — Como a medicina regenerativa entra no tratamento. Superfície clara, largura de leitura. */
export function Explainer() {
  const e = regenerativeExplainer;
  return (
    <section id={e.id} aria-labelledby="explainer-title" className="surface-light relative z-10 bg-white text-ink">
      <div className="container-x grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:gap-16">
        <div data-reveal className="lg:col-span-7">
          <p data-reveal-item className="eyebrow tick text-accent-ink">
            {e.eyebrow}
          </p>
          <h2 id="explainer-title" data-reveal-item className="display mt-6 text-balance text-[clamp(2.1rem,4.6vw,3.7rem)]">
            {e.title}
          </h2>
          <div data-reveal-item className="mt-8 max-w-[38rem] space-y-5 text-[1.075rem] leading-relaxed text-ink-soft text-pretty">
            {e.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        {/* Ligação visual com a abertura: do ponto onde dói ao detalhe do tecido */}
        <div data-reveal className="lg:col-span-5 lg:pt-20">
          <ol className="relative mx-auto max-w-[24rem] lg:mx-0">
            {e.steps.map((s, i) => (
              <li data-reveal-item key={s.label} className="relative flex items-center gap-6 pb-10 last:pb-0">
                {i < e.steps.length - 1 && (
                  <span
                    className="absolute left-[3.25rem] top-[6.5rem] h-[calc(100%-6.5rem)] w-px bg-linear-to-b from-accent-ink/60 to-accent-ink/0"
                    aria-hidden="true"
                  />
                )}
                <div className="size-[6.5rem] shrink-0 rounded-full border border-ink/8 bg-mist/70 p-2">
                  {i === 0 ? <JointMini /> : <FiberMini />}
                </div>
                <div>
                  <p className="eyebrow text-[0.64rem] text-accent-ink">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-1.5 font-display text-lg font-semibold tracking-tight">{s.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
