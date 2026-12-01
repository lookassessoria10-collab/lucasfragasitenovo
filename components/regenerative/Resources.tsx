import { regenerativeResources } from "@/content/regenerative";

/**
 * Seção 3 — Procedimentos e recursos.
 * Lista editorial com divisórias finas e <details> nativo: abre por clique, toque ou teclado,
 * o texto já está no HTML e o título faz sentido com a lista recolhida.
 * Recursos biológicos e tecnologias físicas ficam em grupos separados;
 * o aspirado de medula óssea aparece apenas como bloco educativo.
 */
export function Resources() {
  const r = regenerativeResources;
  return (
    <section id={r.id} aria-labelledby="resources-title" className="surface-light relative z-10 bg-mist text-ink">
      <div className="container-x grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:gap-16">
        <div data-reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p data-reveal-item className="eyebrow tick text-accent-ink">
              {r.eyebrow}
            </p>
            <h2 id="resources-title" data-reveal-item className="display mt-6 text-balance text-[clamp(2rem,4.2vw,3.4rem)]">
              {r.title}
            </h2>
            <p data-reveal-item className="mt-6 max-w-[30rem] text-[1.075rem] leading-relaxed text-ink-soft text-pretty">
              {r.lead}
            </p>
          </div>
        </div>

        <div className="space-y-14 lg:col-span-7">
          {r.groups.map((g) => (
            <div key={g.id} data-reveal>
              <div data-reveal-item className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="eyebrow text-ink">{g.label}</h3>
                <p className="text-sm text-ink-soft">{g.description}</p>
              </div>
              <ul data-reveal-item className="mt-5 border-t border-ink/12">
                {g.items.map((item) => (
                  <li key={item.id} className="border-b border-ink/12">
                    <details className="disclosure group">
                      <summary className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 rounded-md py-6 transition-colors hover:text-accent-ink">
                        <span className="font-display text-[1.2rem] font-semibold tracking-tight md:text-[1.35rem]">
                          {item.title}
                        </span>
                        <span
                          className="disclosure-icon row-span-2 inline-flex size-10 items-center justify-center rounded-full border border-ink/15 text-accent-ink transition-colors group-hover:border-accent-ink"
                          aria-hidden="true"
                        >
                          <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                            <path d="M8 2.5v11M2.5 8h11" />
                          </svg>
                        </span>
                        <span className="text-[0.95rem] text-ink-soft">{item.summary}</span>
                      </summary>
                      <p className="max-w-[36rem] pb-7 pr-16 text-[1.02rem] leading-relaxed text-ink-soft">{item.text}</p>
                    </details>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {r.research.published && (
            <aside data-reveal aria-labelledby="research-title" className="rounded-[1.5rem] border border-dashed border-ink/20 bg-white/60 p-6 sm:p-8">
              <p data-reveal-item className="eyebrow text-[0.64rem] text-ink-soft">
                {r.research.eyebrow}
              </p>
              <h3 id="research-title" data-reveal-item className="mt-3 font-display text-lg font-semibold tracking-tight">
                {r.research.title}
              </h3>
              <p data-reveal-item className="mt-2 max-w-[36rem] leading-relaxed text-ink-soft">
                {r.research.text}
              </p>
            </aside>
          )}

          <p className="text-sm leading-relaxed text-ink-soft">{r.note}</p>
        </div>
      </div>
    </section>
  );
}
