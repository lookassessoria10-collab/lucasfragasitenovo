"use client";

import { useState } from "react";
import { regenerativeAnchors, regenerativeInsurance } from "@/content/regenerative";
import { site } from "@/content/site";
import { Pause, Play } from "@/components/ui/icons";

/**
 * Seção 2 — Faixa de convênios logo abaixo da primeira dobra.
 * Nomes em deslocamento contínuo e lento (CSS), com desvanecimento nas bordas.
 * Pausa ao passar o ponteiro, com foco dentro da faixa ou pelo botão; com
 * "reduzir movimento" vira uma lista estática. Leitores de tela leem a lista uma única vez.
 * Dados e aviso de cobertura vêm de `site` (fonte única).
 */
export function InsuranceMarquee() {
  const [stopped, setStopped] = useState(false);
  const names = site.insurance;

  return (
    <section
      id={regenerativeAnchors.insurance}
      aria-labelledby="insurance-title"
      className="relative z-10 border-y border-white/8 bg-navy-950/70"
    >
      <div className="container-x flex flex-col gap-4 py-6 md:flex-row md:items-center md:gap-8">
        <div className="flex shrink-0 items-center justify-between gap-4">
          <h2 id="insurance-title" className="eyebrow text-accent">
            {regenerativeInsurance.eyebrow}
          </h2>
          <button
            type="button"
            onClick={() => setStopped((s) => !s)}
            aria-pressed={stopped}
            aria-label={stopped ? "Retomar movimento da faixa de convênios" : "Pausar movimento da faixa de convênios"}
            className="marquee-toggle inline-flex size-9 items-center justify-center rounded-full border border-white/12 text-white/60 transition-colors hover:border-white/30 hover:text-white"
          >
            {stopped ? <Play size={14} /> : <Pause size={14} />}
          </button>
        </div>

        <div className="marquee min-w-0 flex-1" data-stopped={stopped || undefined}>
          <ul className="marquee-track" aria-label="Convênios atendidos">
            {names.map((n) => (
              <li key={n} className="marquee-item">
                {n}
              </li>
            ))}
            {/* cópia para o laço contínuo — ignorada por leitores de tela */}
            {names.map((n) => (
              <li key={`${n}-copy`} className="marquee-item marquee-copy" aria-hidden="true">
                {n}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="container-x pb-5 text-xs leading-relaxed text-on-dark/85">{site.insuranceNote}</p>
    </section>
  );
}
