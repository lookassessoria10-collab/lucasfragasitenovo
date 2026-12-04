"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { isQA } from "@/lib/qa";
import { weave, type Fiber } from "./weave";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Coordenadas no viewBox 560 × 640 */
const W = 560;
const H = 640;
/** Área destacada: onde o paciente sente dor (linha articular lateral do joelho). */
const SPOT = { x: 350, y: 413 };
/** Centro da composição ampliada. */
const CENTER = { x: 280, y: 330 };
const LOUPE = { x: 462, y: 150, r: 80 };
const FIELD_R = 176;
const WEAVE_SIZE = 440;
const fibers = weave(WEAVE_SIZE);

const pct = (v: number, total: number) => `${((v / total) * 100).toFixed(2)}%`;

/** Trama posicionada no centro da composição. */
function Weave({ animated = false }: { animated?: boolean }) {
  const offset = `translate(${CENTER.x - WEAVE_SIZE / 2} ${CENTER.y - WEAVE_SIZE / 2})`;
  const stroke = (f: Fiber) =>
    f.cross
      ? { stroke: "#1A9BD7", strokeOpacity: 0.5, strokeWidth: 1.1 }
      : f.strong
        ? { stroke: "#00E5D3", strokeOpacity: 0.95, strokeWidth: 1.9 }
        : { stroke: "#7DF3E8", strokeOpacity: 0.55, strokeWidth: 1.4 };
  return (
    <g transform={offset} strokeLinecap="round" fill="none">
      <g transform={`rotate(-18 ${WEAVE_SIZE / 2} ${WEAVE_SIZE / 2})`}>
        {fibers.main.map((f, i) => (
          <path key={i} d={f.d} className={animated ? "jf-fiber" : undefined} {...stroke(f)} />
        ))}
      </g>
      <g transform={`rotate(16 ${WEAVE_SIZE / 2} ${WEAVE_SIZE / 2})`}>
        {fibers.cross.map((f, i) => (
          <path key={i} d={f.d} className={animated ? "jf-fiber" : undefined} {...stroke(f)} />
        ))}
      </g>
    </g>
  );
}

/**
 * Abertura da página: contorno de uma articulação com uma pequena área em turquesa.
 *
 * - Estado inicial (HTML do servidor, celular, movimento reduzido, sem JS): composição
 *   estática com a área destacada e uma lupa que mostra a trama de fibras.
 * - Desktop com movimento: ao rolar, o desenho se aproxima da área destacada e a trama
 *   se revela. O paciente chega sabendo onde dói; a consulta investiga a estrutura envolvida.
 *
 * Não simula tecido se reconstruindo nem lesão desaparecendo: só aproximação e leitura.
 */
export function JointFigure({
  figure,
  className = "",
}: {
  /** Legendas e descrição acessível (vêm de content/regenerative.ts). */
  figure: { where: string; what: string; description: string };
  className?: string;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (isQA()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)", () => {
        const trigger = root.current?.closest<HTMLElement>("[data-joint-scroll]");
        if (!trigger) return;
        const q = gsap.utils.selector(root);
        const paths = Array.from(trigger.querySelectorAll<SVGPathElement>(".jf-fiber"));
        for (const p of paths) {
          const length = p.getTotalLength();
          gsap.set(p, { strokeDasharray: length, strokeDashoffset: length });
        }
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger, start: "top top", end: "bottom bottom", scrub: 0.8 },
        });
        tl.to(q(".jf-loupe, .jf-where, .jf-loupe-caption"), { autoAlpha: 0, duration: 0.2 }, 0.02)
          .to(
            q(".jf-joint"),
            {
              scale: 3.3,
              x: CENTER.x - SPOT.x,
              y: CENTER.y - SPOT.y,
              svgOrigin: `${SPOT.x} ${SPOT.y}`,
              duration: 0.7,
              ease: "power2.inOut",
            },
            0,
          )
          .to(q(".jf-bones, .jf-soft"), { opacity: 0.2, duration: 0.4 }, 0.12)
          .to(q(".jf-field"), { autoAlpha: 1, duration: 0.2 }, 0.45)
          .to(paths, { strokeDashoffset: 0, duration: 0.42, stagger: 0.012, ease: "power1.out" }, 0.45)
          .to(q(".jf-end"), { autoAlpha: 1, duration: 0.15 }, 0.82);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const chip =
    "pointer-events-none absolute rounded-full border border-accent/40 bg-navy-900/80 px-3 py-1 font-display text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-[#e8fffc] backdrop-blur-sm lg:text-[0.68rem]";

  return (
    <figure ref={root} role="img" aria-label={figure.description} className={`relative aspect-[560/640] ${className}`}>
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="jf-bone" x1="0" y1="0" x2="0" y2={H} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#7DF3E8" />
            <stop offset="1" stopColor="#1A9BD7" />
          </linearGradient>
          <radialGradient id="jf-spot" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#00E5D3" stopOpacity="0.75" />
            <stop offset="0.55" stopColor="#00E5D3" stopOpacity="0.18" />
            <stop offset="1" stopColor="#00E5D3" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="jf-field-bg" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#0B2A4A" stopOpacity="0.55" />
            <stop offset="1" stopColor="#061429" stopOpacity="0.92" />
          </radialGradient>
          <filter id="jf-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <clipPath id="jf-loupe-clip">
            <circle cx={LOUPE.x} cy={LOUPE.y} r={LOUPE.r - 2} />
          </clipPath>
          <clipPath id="jf-field-clip">
            <circle cx={CENTER.x} cy={CENTER.y} r={FIELD_R} />
          </clipPath>
        </defs>

        {/* Articulação (joelho em vista frontal, estilizado) */}
        <g className="jf-joint">
          <g className="jf-bones" filter="url(#jf-glow)" stroke="url(#jf-bone)" strokeLinecap="round" strokeLinejoin="round">
            {/* fêmur e côndilos */}
            <path
              d="M 236 30 C 238 120 240 200 238 250 C 232 290 186 306 176 352 C 168 390 196 410 226 408 C 244 407 252 398 262 388 Q 280 372 298 388 C 308 398 318 407 336 408 C 366 410 392 392 386 354 C 380 310 334 290 326 250 C 324 200 326 120 328 30"
              strokeWidth="2.4"
              vectorEffect="non-scaling-stroke"
            />
            {/* patela */}
            <ellipse cx="282" cy="318" rx="40" ry="50" strokeWidth="1.6" strokeOpacity="0.35" strokeDasharray="3 7" vectorEffect="non-scaling-stroke" />
            {/* tíbia */}
            <path
              d="M 172 430 C 200 420 236 424 262 420 L 272 405 L 280 418 L 288 405 L 298 420 C 324 424 360 420 392 430 C 396 452 372 470 344 488 C 330 500 326 540 326 632"
              strokeWidth="2.4"
              vectorEffect="non-scaling-stroke"
            />
            <path d="M 172 430 C 166 452 190 472 218 488 C 232 500 236 540 236 632" strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
            {/* fíbula */}
            <path
              d="M 404 474 C 418 470 428 486 420 500 C 412 512 396 507 396 494 C 396 484 398 476 404 474 Z M 404 507 C 402 560 399 600 397 632 M 415 505 C 413 560 410 600 407 632"
              strokeWidth="2"
              strokeOpacity="0.7"
              vectorEffect="non-scaling-stroke"
            />
          </g>
          {/* meniscos e ligamentos colaterais */}
          <g className="jf-soft" stroke="#2FA8E8" strokeOpacity="0.42" strokeWidth="5" strokeLinecap="round">
            <path d="M 180 421 C 202 413 236 415 258 417" />
            <path d="M 302 417 C 326 415 362 413 384 421" />
            <path d="M 389 356 C 399 400 405 440 409 474" strokeOpacity="0.28" />
            <path d="M 175 354 C 169 400 171 440 184 472" strokeOpacity="0.28" />
          </g>
          {/* área destacada */}
          <circle cx={SPOT.x} cy={SPOT.y} r="34" fill="url(#jf-spot)" />
          <circle className="jf-pulse" cx={SPOT.x} cy={SPOT.y} r="20" stroke="#00E5D3" strokeOpacity="0.6" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          <circle cx={SPOT.x} cy={SPOT.y} r="6" fill="#00E5D3" />
        </g>

        {/* Lupa: detalhe da trama (composição estática) */}
        <g className="jf-loupe">
          <path
            d={`M ${SPOT.x + 10} ${SPOT.y - 24} L ${LOUPE.x - 34} ${LOUPE.y + 72}`}
            stroke="#00E5D3"
            strokeOpacity="0.55"
            strokeWidth="1.2"
            strokeDasharray="2 5"
            vectorEffect="non-scaling-stroke"
          />
          <circle cx={LOUPE.x} cy={LOUPE.y} r={LOUPE.r} fill="url(#jf-field-bg)" />
          <g clipPath="url(#jf-loupe-clip)">
            <g transform={`translate(${LOUPE.x} ${LOUPE.y}) scale(0.5) translate(${-CENTER.x} ${-CENTER.y})`}>
              <Weave />
            </g>
          </g>
          <circle cx={LOUPE.x} cy={LOUPE.y} r={LOUPE.r} stroke="#00E5D3" strokeOpacity="0.7" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
        </g>

        {/* Campo ampliado: revelado pela rolagem no desktop */}
        <g className="jf-field" style={{ opacity: 0, visibility: "hidden" }}>
          <circle cx={CENTER.x} cy={CENTER.y} r={FIELD_R} fill="url(#jf-field-bg)" />
          <g clipPath="url(#jf-field-clip)">
            <Weave animated />
          </g>
          <circle cx={CENTER.x} cy={CENTER.y} r={FIELD_R} stroke="#00E5D3" strokeOpacity="0.5" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>

      {/* Legendas (decorativas; o significado está no texto da página) */}
      <span aria-hidden="true" className={`jf-where ${chip}`} style={{ left: pct(SPOT.x + 28, W), top: pct(SPOT.y + 26, H) }}>
        {figure.where}
      </span>
      <span
        aria-hidden="true"
        className={`jf-loupe-caption ${chip} w-max max-w-[8.5rem] -translate-x-1/2 sm:max-w-[13rem] whitespace-normal text-center leading-snug`}
        style={{ left: pct(LOUPE.x, W), top: pct(LOUPE.y + LOUPE.r + 14, H) }}
      >
        {figure.what}
      </span>
      <span
        aria-hidden="true"
        className={`jf-end ${chip} invisible bottom-[6%] left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0`}
      >
        {figure.what}
      </span>
    </figure>
  );
}
