import Image from "next/image";
import { regenerativeExplainer, regenerativeHero, regenerativeWhatsapp } from "@/content/regenerative";
import { site, whatsappHref } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { ArrowDown, WhatsApp } from "@/components/ui/icons";
import { JointFigure } from "./JointFigure";

/**
 * Seção 1 — A dor do paciente.
 * Desktop: texto à esquerda, ilustração à direita; a seção é mais alta que a tela e o
 * conteúdo fica fixo enquanto a ilustração se aproxima (ver `.joint-scroll` em globals.css).
 * Celular: título, explicação e botão antes da ilustração.
 */
export function RegenHero() {
  const h = regenerativeHero;
  return (
    <section data-joint-scroll aria-labelledby="regen-title" className="joint-scroll relative">
      <div className="joint-sticky relative overflow-hidden lg:flex lg:min-h-svh lg:items-center">
        <div className="stage-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />
        {/* Desktop: protege a leitura do texto quando a articulação ampliada passa por trás dele */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-[1] hidden w-[62%] bg-gradient-to-r from-navy-900 from-35% via-navy-900/80 to-transparent lg:block"
          aria-hidden="true"
        />

        <div className="container-x relative grid gap-12 pb-20 pt-32 lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-12 lg:pt-28 short:pb-8 short:pt-24">
          <div className="relative z-[2] lg:col-span-6 xl:col-span-6">
            <h1 id="regen-title">
              <span className="eyebrow tick block text-accent">{h.eyebrow}</span>
              <span className="display mt-6 block text-balance text-[clamp(2.4rem,4.5vw,4.3rem)] text-white short:mt-4 short:text-[clamp(2.2rem,min(4.5vw,6.4svh),3.8rem)]">
                {h.title}
              </span>
            </h1>
            <p className="mt-6 max-w-[34rem] text-[1.075rem] leading-relaxed text-on-dark text-pretty md:text-lg short:mt-4 short:text-base">
              {h.lead}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4 short:mt-6">
              <Button href={whatsappHref(regenerativeWhatsapp.general)} icon={<WhatsApp size={18} />}>
                {h.primaryCta}
              </Button>
              <a
                href={`#${regenerativeExplainer.id}`}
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

          <div className="lg:col-span-6 xl:col-span-6">
            <JointFigure figure={h.figure} className="mx-auto w-full max-w-[21rem] sm:max-w-[25rem] lg:max-w-[min(100%,calc(74svh*0.875))]" />
          </div>
        </div>
      </div>
    </section>
  );
}
