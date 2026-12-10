"use client";

import { useState } from "react";
import { type BodyRegion, regenerativeAnchors, regenerativeSelector, regenerativeWhatsapp } from "@/content/regenerative";
import { whatsappHref } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Check, WhatsApp } from "@/components/ui/icons";
import { BodyFigure, bodyPointPercent } from "./BodyFigure";

/** Lado do rótulo de cada ponto, para que nenhum se sobreponha. */
const LABEL_RIGHT = new Set<BodyRegion>(["coluna", "quadril", "joelho"]);

/**
 * Seção 3 — Onde a dor está limitando você?
 * Ferramenta de identificação e navegação (não é teste diagnóstico nem sugere procedimento).
 * Desktop: pontos clicáveis sobre a silhueta + painel ao lado.
 * Celular: botões por região (alvos grandes) + silhueta compacta ao lado da lista.
 */
export function PainSelector() {
  const s = regenerativeSelector;
  const [active, setActive] = useState<BodyRegion>(s.initial);
  const region = s.regions.find((r) => r.id === active) ?? s.regions[0];
  const ids = s.regions.map((r) => r.id);

  return (
    <section
      id={regenerativeAnchors.selector}
      aria-labelledby="selector-title"
      className="surface-light relative z-10 overflow-hidden bg-white text-ink"
    >
      <div className="container-x py-24 md:py-32">
        <div data-reveal className="max-w-[44rem]">
          <h2 id="selector-title" data-reveal-item className="display text-balance text-[clamp(2rem,4.4vw,3.6rem)]">
            {s.title}
          </h2>
          <p data-reveal-item className="mt-5 max-w-[36rem] text-[1.075rem] leading-relaxed text-ink-soft text-pretty">
            {s.lead}
          </p>
        </div>

        {/* Celular e tablet: escolha por botões */}
        <div role="group" aria-label="Regiões do corpo" className="mt-10 flex flex-wrap gap-2 lg:hidden">
          {s.regions.map((r) => (
            <button
              key={r.id}
              type="button"
              aria-pressed={active === r.id}
              aria-controls="selector-panel"
              onClick={() => setActive(r.id)}
              className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold transition-colors ${
                active === r.id
                  ? "border-accent-ink bg-accent-ink text-white"
                  : "border-ink/15 text-ink hover:border-ink/40"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <div data-reveal className="mt-8 grid grid-cols-[6.5rem_minmax(0,1fr)] items-start gap-6 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-8">
          {/* Silhueta */}
          <div data-reveal-item className="relative lg:col-span-5 lg:row-span-2">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 hidden aspect-square w-[95%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--color-mist)_0%,transparent_70%)] lg:block"
              aria-hidden="true"
            />
            <div className="relative mx-auto w-fit">
              <BodyFigure idPrefix="selector-body" tone="light" active={active} regions={ids} className="h-56 w-auto sm:h-72 lg:h-[34rem]" />

              {/* Desktop: pontos clicáveis sobre a figura */}
              <div role="group" aria-label="Regiões do corpo" className="hidden lg:block">
                {s.regions.map((r) => {
                  const on = active === r.id;
                  const pos = bodyPointPercent(r.id);
                  const right = LABEL_RIGHT.has(r.id);
                  return (
                    <button
                      key={r.id}
                      type="button"
                      aria-pressed={on}
                      aria-controls="selector-panel"
                      onClick={() => setActive(r.id)}
                      style={pos}
                      className="group absolute flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
                    >
                      <span
                        className={`size-3.5 rounded-full ring-4 transition-all duration-300 ${
                          on
                            ? "scale-125 bg-accent-ink ring-accent-ink/20"
                            : "bg-white ring-accent-ink/35 group-hover:ring-accent-ink/60"
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold shadow-sm transition-colors ${
                          right ? "left-full ml-1" : "right-full mr-1"
                        } ${on ? "bg-accent-ink text-white" : "bg-white text-ink ring-1 ring-ink/10 group-hover:ring-ink/30"}`}
                      >
                        {r.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Painel da região escolhida */}
          <div id="selector-panel" aria-live="polite" className="lg:col-span-7 lg:self-end">
            <div key={region.id} className="panel-in">
              <p className="eyebrow text-accent-ink">{region.label}</p>
              <h3 className="mt-3 font-display text-[1.35rem] font-semibold tracking-tight sm:text-2xl">{s.question}</h3>
              <ul className="mt-5 divide-y divide-ink/8 border-y border-ink/8">
                {region.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-3.5 text-[1rem] leading-snug sm:text-[1.05rem]">
                    <Check size={18} className="mt-0.5 shrink-0 text-accent-ink" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm font-semibold text-ink">{s.conditionsTitle}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {region.conditions.map((c) => (
                  <li key={c} className="rounded-full bg-mist px-3 py-1.5 text-[0.82rem] font-medium text-ink-soft ring-1 ring-ink/8">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="col-span-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8 lg:col-span-7 lg:col-start-6 lg:self-start">
          <Button href={whatsappHref(regenerativeWhatsapp.region(region.label))} icon={<WhatsApp size={18} />} className="shrink-0 whitespace-nowrap">
            {s.cta}
          </Button>
          <p className="max-w-[24rem] text-sm leading-relaxed text-ink-soft">{s.disclaimer}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
