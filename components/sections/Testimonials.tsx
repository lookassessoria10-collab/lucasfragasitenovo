"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { testimonials, testimonialsSection } from "@/content/testimonials";
import { ArrowRight, Pause, Play } from "@/components/ui/icons";

const INTERVAL = 6500;

const initials = (name: string) =>
  name
    .split(" ")
    .filter((p) => p.length > 2)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();

/**
 * Avaliações de pacientes em carrossel (1 card no celular, 2 no tablet, 3 no desktop).
 * Avança sozinho devagar; pausa com ponteiro, foco ou toque, pelo botão de pausa,
 * fora da tela e com "reduzir movimento". Setas e indicadores permitem navegar manualmente.
 * A data das avaliações não é exibida.
 */
export function Testimonials() {
  const s = testimonialsSection;
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setAuto(!reduce.matches);
    sync();
    reduce.addEventListener("change", sync);
    return () => reduce.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /** Card mais à esquerda visível → indicador ativo. */
  const onScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const left = el.scrollLeft;
    let best = 0;
    const pos = (it: HTMLElement) => it.offsetLeft - items[0].offsetLeft;
    items.forEach((it, i) => {
      if (Math.abs(pos(it) - left) < Math.abs(pos(items[best]) - left)) best = i;
    });
    setActive(best);
  }, []);

  const goTo = useCallback((i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const maxScroll = el.scrollWidth - el.clientWidth;
    const target = items[(i + items.length) % items.length];
    el.scrollTo({ left: Math.min(target.offsetLeft - items[0].offsetLeft, maxScroll), behavior: "smooth" });
  }, []);

  const step = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
    if (dir === 1 && atEnd) goTo(0);
    else if (dir === -1 && el.scrollLeft <= 4) goTo(testimonials.length - 1);
    else goTo(active + dir);
  };

  const running = auto && !userPaused && !hover && visible;
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => {
      const el = trackRef.current;
      if (!el) return;
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
      goTo(atEnd ? 0 : active + 1);
    }, INTERVAL);
    return () => window.clearTimeout(id);
  }, [running, active, goTo]);

  return (
    <section
      aria-labelledby="testimonials-title"
      aria-roledescription="carrossel"
      className="surface-light relative z-10 overflow-hidden bg-mist text-ink"
    >
      <div className="container-x py-24 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div data-reveal className="max-w-[40rem]">
            <p data-reveal-item className="eyebrow tick text-accent-ink">
              {s.eyebrow}
            </p>
            <h2 id="testimonials-title" data-reveal-item className="display mt-6 text-balance text-[clamp(2rem,4.2vw,3.4rem)]">
              {s.title}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {auto && (
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-pressed={userPaused}
                aria-label={userPaused ? "Retomar troca automática das avaliações" : "Pausar troca automática das avaliações"}
                className="inline-flex size-11 items-center justify-center rounded-full border border-ink/15 text-ink-soft transition-colors hover:border-ink/40 hover:text-ink"
              >
                {userPaused ? <Play size={16} /> : <Pause size={16} />}
              </button>
            )}
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Avaliação anterior"
              className="inline-flex size-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-accent-ink hover:text-accent-ink"
            >
              <ArrowRight size={18} className="rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Próxima avaliação"
              className="inline-flex size-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-accent-ink hover:text-accent-ink"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <ul
          ref={trackRef}
          onScroll={onScroll}
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
          onFocus={() => setHover(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHover(false);
          }}
          aria-label="Avaliações"
          className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-4 md:-mx-8 md:scroll-px-8 md:px-8"
        >
          {testimonials.map((t, i) => (
            <li
              key={t.name}
              role="group"
              aria-roledescription="avaliação"
              aria-label={`${i + 1} de ${testimonials.length}`}
              className="flex w-[86%] shrink-0 snap-start flex-col rounded-[1.5rem] bg-white p-7 shadow-[0_24px_50px_-35px_rgb(10_22_40/0.35)] ring-1 ring-ink/6 sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.84rem)]"
            >
              <div className="flex items-center gap-1 text-[#f5b301]" aria-label={`${t.rating} de 5 estrelas`} role="img">
                {Array.from({ length: t.rating }).map((_, k) => (
                  <svg key={k} viewBox="0 0 20 20" className="size-[18px]" fill="currentColor" aria-hidden="true">
                    <path d="M10 1.8l2.5 5.1 5.6.8-4 3.9.9 5.6L10 14.6l-5 2.6.9-5.6-4-3.9 5.6-.8L10 1.8Z" />
                  </svg>
                ))}
              </div>
              <blockquote className="mt-5 flex-1 text-[1.02rem] leading-relaxed text-ink">“{t.text}”</blockquote>
              <div className="mt-7 flex items-center gap-3 border-t border-ink/8 pt-5">
                <span
                  className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-navy-850 font-display text-sm font-semibold text-accent"
                  aria-hidden="true"
                >
                  {initials(t.name)}
                </span>
                <div className="text-sm leading-snug">
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-ink-soft">{s.source}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex justify-center gap-2" role="group" aria-label="Escolher avaliação">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Ir para a avaliação ${i + 1}`}
              aria-current={i === active}
              className="flex size-6 items-center justify-center"
            >
              <span className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-accent-ink" : "w-1.5 bg-ink/20"}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
