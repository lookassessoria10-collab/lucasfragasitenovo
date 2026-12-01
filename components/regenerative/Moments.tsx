import { regenerativeMoments } from "@/content/regenerative";

/**
 * Seção 4 — Quando procurar avaliação.
 * Quatro blocos curtos: a situação vivida no título, o termo médico no apoio.
 * Leitura vertical no celular (sem carrossel); grade 2 × 2 a partir do tablet.
 */
export function Moments() {
  const m = regenerativeMoments;
  return (
    <section id={m.id} aria-labelledby="moments-title" className="relative z-10 overflow-hidden bg-navy-850">
      <div
        className="pointer-events-none absolute -left-48 bottom-0 size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(0_229_211/0.08),transparent_65%)]"
        aria-hidden="true"
      />
      <div className="container-x relative py-24 md:py-32">
        <div data-reveal className="max-w-[40rem]">
          <p data-reveal-item className="eyebrow tick text-accent">
            {m.eyebrow}
          </p>
          <h2 id="moments-title" data-reveal-item className="display mt-6 text-balance text-[clamp(2rem,4.4vw,3.6rem)] text-white">
            {m.title}
          </h2>
          <p data-reveal-item className="mt-6 text-lg leading-relaxed text-on-dark text-pretty">
            {m.lead}
          </p>
        </div>

        <ul data-reveal className="mt-14 grid gap-4 md:grid-cols-2 md:gap-5">
          {m.items.map((item, i) => (
            <li data-reveal-item key={item.title} className="frame bg-navy-900/60 p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="font-display text-sm font-semibold tracking-[0.2em] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="h-px w-6 bg-white/15" aria-hidden="true" />
                <span className="eyebrow text-[0.64rem] text-white/55">{item.region}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-white md:text-[1.4rem]">
                {item.title}
              </h3>
              <p className="mt-3 leading-relaxed text-on-dark">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
