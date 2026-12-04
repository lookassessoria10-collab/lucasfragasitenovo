import Image from "next/image";
import type { ReactNode } from "react";
import { type ImpactScene, regenerativeImpact } from "@/content/regenerative";

/**
 * Seção 4 — A dor não interfere apenas no movimento.
 * Quatro situações do dia a dia. Cada uma aceita uma fotografia (`image` no conteúdo);
 * sem foto, mostra uma ilustração em traço na linguagem visual da página.
 */
export function DailyImpact() {
  const d = regenerativeImpact;
  return (
    <section aria-labelledby="impact-title" className="relative z-10 overflow-hidden bg-navy-850">
      <div
        className="pointer-events-none absolute -left-40 top-10 size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(26_155_215/0.12),transparent_65%)]"
        aria-hidden="true"
      />
      <div className="container-x relative py-24 md:py-32">
        <div data-reveal className="max-w-[44rem]">
          <h2 id="impact-title" data-reveal-item className="display text-balance text-[clamp(2rem,4.4vw,3.6rem)]">
            {d.title}
          </h2>
          <p data-reveal-item className="mt-5 max-w-[34rem] text-[1.075rem] leading-relaxed text-on-dark text-pretty md:text-lg">
            {d.lead}
          </p>
        </div>

        <ul data-reveal className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {d.items.map((item) => (
            <li data-reveal-item key={item.id}>
              <div className="group relative aspect-[5/4] overflow-hidden rounded-[1.5rem] bg-navy-900 ring-1 ring-white/8">
                {item.image ? (
                  <>
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 22vw"
                      className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-navy-950/70 via-transparent to-transparent" aria-hidden="true" />
                  </>
                ) : (
                  <SceneIllustration scene={item.id} />
                )}
              </div>
              <h3 className="eyebrow mt-6 text-accent">{item.label}</h3>
              <p className="mt-2.5 text-[1.05rem] leading-relaxed text-white/90 text-pretty">{item.text}</p>
            </li>
          ))}
        </ul>

        <p
          data-reveal
          className="display mt-20 max-w-[46rem] border-l-2 border-accent pl-6 text-balance text-[clamp(1.4rem,2.6vw,2.1rem)] leading-snug text-white md:pl-8"
        >
          {d.closing}
        </p>
      </div>
    </section>
  );
}

/* Ilustrações (decorativas). Traço único em ciano sobre o fundo escuro, sem dramatizar. */
const scenes: Record<ImpactScene, ReactNode> = {
  // Descanso: cama, travesseiro, pessoa deitada de lado e a lua
  descanso: (
    <>
      <path d="M150 52a16 16 0 1 0 14 22 13 13 0 0 1-14-22Z" />
      <path d="M30 196v-46M30 170h140v26M170 196v-38" />
      <path d="M30 150h28a10 10 0 0 1 10 10v10" />
      <circle cx="64" cy="142" r="11" />
      <path d="M76 150c18-6 40-6 60 0 10 3 22 6 34 8" />
      <path d="M90 148c6-8 16-12 26-12" opacity="0.6" />
      <path d="M118 98h10l-10 10h10M134 82h7l-7 7h7" opacity="0.5" />
    </>
  ),
  // Atividade física: pessoa correndo e linha do chão
  atividade: (
    <>
      <circle cx="112" cy="64" r="11" />
      <path d="M108 78 96 122" />
      <path d="M104 92 124 104 138 96M104 92l-18 4-10 14" />
      <path d="M96 122l22 18 2 30M96 122l-16 22-22 4" />
      <path d="M30 186h140" opacity="0.5" />
      <path d="M140 150h20M150 136h14M146 164h18" opacity="0.4" />
    </>
  ),
  // Autonomia: subir degraus carregando uma sacola
  autonomia: (
    <>
      <path d="M30 196h36v-26h36v-26h36v-26h32" />
      <circle cx="88" cy="70" r="11" />
      <path d="M86 84 82 124" />
      <path d="M82 124l16 20v26M82 124l-12 22" />
      <path d="M84 96l-14 14 4 16M84 96l16 12" />
      <path d="M64 124h18l-2 22H66l-2-22Z" />
    </>
  ),
  // Convívio: três pessoas lado a lado
  convivio: (
    <>
      <circle cx="62" cy="96" r="13" />
      <path d="M38 160c0-20 10-34 24-34s24 14 24 34" />
      <circle cx="100" cy="84" r="14" />
      <path d="M74 150c0-22 12-38 26-38s26 16 26 38" />
      <circle cx="140" cy="100" r="11" />
      <path d="M120 160c0-18 8-30 20-30s20 12 20 30" />
      <path d="M30 186h140" opacity="0.5" />
    </>
  ),
};

function SceneIllustration({ scene }: { scene: ImpactScene }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_45%,rgb(0_229_211/0.10),transparent_65%)]">
      <div className="dot-grid absolute inset-0 opacity-20" aria-hidden="true" />
      <svg
        viewBox="0 0 200 240"
        className="relative h-[82%] w-auto text-accent transition-transform duration-700 ease-out-expo group-hover:-translate-y-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {scenes[scene]}
      </svg>
    </div>
  );
}
