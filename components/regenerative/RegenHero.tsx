"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { regenerativeAnchors, regenerativeHero, regenerativeWhatsapp } from "@/content/regenerative";
import { site, whatsappHref } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { ArrowDown, WhatsApp } from "@/components/ui/icons";
import { BodyFigure } from "./BodyFigure";

const INTERVAL = 5200;

/**
 * Seção 1 — Primeira dobra.
 * Texto e botões à esquerda (posição fixa); à direita, a silhueta destaca em sequência
 * joelho, ombro, quadril e coluna, com uma frase de identificação para cada situação.
 * A sequência pausa com o ponteiro ou o foco sobre a ilustração, para quando o visitante
 * escolhe uma região e não roda com "reduzir movimento" ativo.
 */
export function RegenHero() {
  const h = regenerativeHero;
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const visualRef = useRef<HTMLDivElement>(null);

  // A sequência automática só começa no cliente e sem preferência por movimento reduzido.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setAuto(!reduce.matches);
    sync();
    reduce.addEventListener("change", sync);
    return () => reduce.removeEventListener("change", sync);
  }, []);

  // Fora da tela, a sequência não avança.
  useEffect(() => {
    const el = visualRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = auto && !paused && visible;
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % h.situations.length), INTERVAL);
    return () => window.clearTimeout(id);
  }, [running, index, h.situations.length]);

  const current = h.situations[index];

  return (
    <section aria-labelledby="regen-title" className="relative overflow-hidden">
      <div className="stage-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />

      <div className="container-x relative grid gap-12 pb-16 pt-32 lg:min-h-[calc(100svh-5.5rem)] lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-12 lg:pt-28 short:pb-8 short:pt-24">
        <div className="lg:col-span-7 xl:col-span-6">
          <h1 id="regen-title">
            <span className="eyebrow tick block text-accent">{h.eyebrow}</span>
            <span className="display mt-6 block text-balance text-[clamp(2.4rem,4.6vw,4.4rem)] text-white short:mt-4 short:text-[clamp(2.2rem,min(4.4vw,6.6svh),3.9rem)]">
              {h.title.before}
              <span className="text-accent">{h.title.routine}</span>
              {h.title.middle}
              <span className="text-accent">{h.title.pain}</span>
              {h.title.after}
            </span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-[1.075rem] leading-relaxed text-on-dark text-pretty md:text-lg short:mt-4 short:text-base">
            {h.lead}
          </p>
          <div data-hero-cta className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4 short:mt-6">
            <Button href={whatsappHref(regenerativeWhatsapp.general)} icon={<WhatsApp size={18} />}>
              {h.primaryCta}
            </Button>
            <a
              href={`#${regenerativeAnchors.resources}`}
              className="group inline-flex min-h-12 items-center gap-2 rounded-full text-[0.95rem] font-semibold text-white/85 transition-colors hover:text-white"
            >
              <ArrowDown size={18} className="text-accent transition-transform duration-300 ease-out-expo group-hover:translate-y-0.5" />
              <span className="underline decoration-white/25 underline-offset-[6px] group-hover:decoration-accent">
                {h.secondaryCta}
              </span>
            </a>
          </div>

          <div className="mt-10 flex items-center gap-4 short:mt-6">
            <Image
              src="/images/dr-lucas-fraga-avatar.jpg"
              alt=""
              width={56}
              height={56}
              className="size-14 shrink-0 rounded-full border border-white/15 object-cover"
            />
            <div className="text-sm leading-snug">
              <p className="font-semibold text-white">{site.name}</p>
              <p className="text-on-dark">
                {site.role} · {site.crm}
                {site.rqe ? ` · ${site.rqe}` : ""}
              </p>
            </div>
          </div>
        </div>

        {/* Ilustração: situações de dor por região */}
        <div
          ref={visualRef}
          className="lg:col-span-5 xl:col-span-6"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
          }}
        >
          <div className="relative mx-auto grid max-w-[30rem] grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] items-center gap-4 sm:gap-8 lg:max-w-none">
            <div className="relative">
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/6"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[110%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/10"
                aria-hidden="true"
              />
              <BodyFigure
                idPrefix="hero-body"
                active={current.region}
                regions={h.situations.map((s) => s.region)}
                className="relative mx-auto h-[19rem] w-auto sm:h-[24rem] lg:h-[min(30rem,58svh)]"
              />
            </div>

            <div>
              {/* Frases empilhadas no mesmo espaço: a troca não move nada na página */}
              <div className="grid" aria-live={auto ? "off" : "polite"}>
                {h.situations.map((s, i) => (
                  <p
                    key={s.region}
                    aria-hidden={i !== index}
                    className={`col-start-1 row-start-1 transition-all duration-700 ease-out-expo ${
                      i === index ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
                    }`}
                  >
                    <span className="eyebrow block text-[0.68rem] text-accent">{s.label}</span>
                    <span className="mt-3 block font-display text-[1.35rem] font-semibold leading-snug tracking-tight text-white text-balance sm:text-[1.6rem]">
                      {s.phrase}
                    </span>
                  </p>
                ))}
              </div>

              <div role="group" aria-label="Escolha uma região" className="mt-7 flex flex-wrap gap-2">
                {h.situations.map((s, i) => {
                  const on = i === index;
                  return (
                    <button
                      key={s.region}
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        setIndex(i);
                        setAuto(false);
                      }}
                      className={`relative inline-flex min-h-10 items-center overflow-hidden rounded-full border px-3.5 text-[0.8rem] font-semibold transition-colors ${
                        on
                          ? "border-accent/60 bg-accent/10 text-white"
                          : "border-white/12 text-white/65 hover:border-white/30 hover:text-white"
                      }`}
                    >
                      {s.label}
                      {on && running && (
                        <span
                          key={index}
                          aria-hidden="true"
                          className="hero-progress absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
                          style={{ animationDuration: `${INTERVAL}ms` }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
