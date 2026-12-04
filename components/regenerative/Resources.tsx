import type { ReactNode } from "react";
import { type Resource, regenerativeResources } from "@/content/regenerative";

/**
 * Seção 5 — Medicina regenerativa e possibilidades de tratamento.
 * Apresentada só depois da identificação com a dor, como possibilidade dentro do cuidado ortopédico.
 * Cada recurso mostra nome, ilustração, natureza (biológico × físico) e resumo; o texto completo
 * abre em "Saiba mais" (<details> nativo: clique, toque ou teclado, conteúdo já no HTML).
 * O aspirado de medula óssea aparece apenas como bloco educativo, "Em pesquisa".
 */
export function Resources() {
  const r = regenerativeResources;
  return (
    <section id={r.id} aria-labelledby="resources-title" className="surface-light relative z-10 bg-mist text-ink">
      <div className="container-x py-24 md:py-32">
        <div data-reveal className="max-w-[46rem]">
          <p data-reveal-item className="eyebrow tick text-accent-ink">
            {r.eyebrow}
          </p>
          <h2 id="resources-title" data-reveal-item className="display mt-6 text-balance text-[clamp(2rem,4.4vw,3.6rem)]">
            {r.title}
          </h2>
          <p data-reveal-item className="mt-6 max-w-[40rem] text-[1.075rem] leading-relaxed text-ink-soft text-pretty">
            {r.lead}
          </p>
        </div>

        <ul data-reveal className="mt-14 grid items-start gap-5 md:grid-cols-3">
          {r.items.map((item) => (
            <li
              data-reveal-item
              key={item.id}
              className="rounded-[1.5rem] bg-white p-6 shadow-[0_24px_50px_-35px_rgb(10_22_40/0.35)] ring-1 ring-ink/6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-mist text-accent-ink">
                  <ResourceIcon icon={item.icon} />
                </span>
                <span className="rounded-full px-3 py-1 text-[0.7rem] font-semibold tracking-wide text-ink-soft ring-1 ring-ink/12">
                  {item.kind}
                </span>
              </div>
              <h3 className="mt-6 font-display text-[1.2rem] font-semibold leading-snug tracking-tight">{item.title}</h3>
              <p className="mt-2 text-[0.97rem] leading-relaxed text-ink-soft">{item.summary}</p>
              <details className="disclosure group mt-4 border-t border-ink/8">
                <summary className="flex min-h-12 items-center justify-between gap-4 pt-3 text-sm font-semibold text-accent-ink">
                  {r.more}
                  <span
                    className="disclosure-icon inline-flex size-8 items-center justify-center rounded-full border border-ink/15 transition-colors group-hover:border-accent-ink"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                      <path d="M8 2.5v11M2.5 8h11" />
                    </svg>
                  </span>
                </summary>
                <p className="pt-3 text-[0.97rem] leading-relaxed text-ink-soft">{item.text}</p>
              </details>
            </li>
          ))}
        </ul>

        <div className="mt-8 grid gap-6 md:grid-cols-12 md:items-center">
          {r.research.published && (
            <aside
              aria-labelledby="research-title"
              className="rounded-[1.5rem] border border-dashed border-ink/20 p-6 sm:p-7 md:col-span-7"
            >
              <p className="eyebrow text-[0.64rem] text-ink-soft">{r.research.eyebrow}</p>
              <h3 id="research-title" className="mt-2.5 font-display text-lg font-semibold tracking-tight">
                {r.research.title}
              </h3>
              <p className="mt-1.5 leading-relaxed text-ink-soft">{r.research.text}</p>
            </aside>
          )}
          <p className="text-sm leading-relaxed text-ink-soft md:col-span-5">{r.note}</p>
        </div>
      </div>
    </section>
  );
}

const icons: Record<Resource["icon"], ReactNode> = {
  // PRP: tubo com camadas
  prp: (
    <>
      <path d="M10 3h4M11 3v14a1 1 0 0 0 2 0V3" />
      <path d="M11 9h2" opacity="0.55" />
      <path d="M18 9.5s2 2.3 2 3.6a2 2 0 0 1-4 0c0-1.3 2-3.6 2-3.6Z" />
      <path d="M4 20h16" opacity="0.4" />
    </>
  ),
  // Ondas de choque: arcos a partir de um ponto
  ondas: (
    <>
      <circle cx="5" cy="12" r="1.6" />
      <path d="M9 8.5a5 5 0 0 1 0 7" />
      <path d="M12.5 6a8.5 8.5 0 0 1 0 12" opacity="0.75" />
      <path d="M16 3.5a12 12 0 0 1 0 17" opacity="0.5" />
    </>
  ),
  // SIS: bobina com linhas de campo
  sis: (
    <>
      <rect x="8" y="9" width="8" height="6" rx="1.5" />
      <path d="M8 12c-5 0-5-7 4-7s9 7 4 7" opacity="0.6" />
      <path d="M8 12c-5 0-5 7 4 7s9-7 4-7" opacity="0.6" />
    </>
  ),
};

function ResourceIcon({ icon }: { icon: Resource["icon"] }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[icon]}
    </svg>
  );
}
