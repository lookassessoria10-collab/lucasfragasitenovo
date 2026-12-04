import Image from "next/image";
import { about } from "@/content/home";
import { regenerativeDoctor, regenerativeWhatsapp } from "@/content/regenerative";
import { site, whatsappHref } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { WhatsApp } from "@/components/ui/icons";

/**
 * Seção 6 — Quem vai avaliar a sua dor?
 * Foto real em destaque, texto curto e próximo do paciente; a formação completa
 * (mesmos dados da home: `about.timeline` e `about.memberships`) fica em um bloco expansível.
 * Sem números de pacientes, anos de experiência, resultados ou depoimentos.
 */
export function DoctorIntro() {
  const d = regenerativeDoctor;
  return (
    <section id="sobre" aria-labelledby="doctor-title" className="surface-light relative z-10 overflow-hidden bg-white text-ink">
      <div className="container-x grid items-center gap-12 py-24 md:py-32 lg:grid-cols-12 lg:gap-16">
        <div data-reveal className="lg:col-span-6">
          <div data-reveal-item className="relative mx-auto max-w-[34rem]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-navy-850">
              <Image
                src="/images/dr-lucas-fraga-editorial.jpg"
                alt="Dr. Lucas Fraga, ortopedista e traumatologista"
                fill
                sizes="(max-width: 1024px) 90vw, 540px"
                className="object-cover object-[50%_22%]"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-navy-950/75 to-transparent" aria-hidden="true" />
              <div className="absolute inset-x-6 bottom-6 flex flex-wrap items-end justify-between gap-3 text-white">
                <div>
                  <p className="font-display text-lg font-semibold">{site.name}</p>
                  <p className="text-sm text-white/80">{site.role}</p>
                </div>
                <p className="rounded-full bg-white/12 px-3 py-1.5 text-xs font-semibold backdrop-blur">
                  {site.crm}
                  {site.rqe ? ` · ${site.rqe}` : ""}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div data-reveal className="lg:col-span-6">
          <p data-reveal-item className="eyebrow tick text-accent-ink">
            {d.eyebrow}
          </p>
          <h2 id="doctor-title" data-reveal-item className="display mt-6 text-balance text-[clamp(2rem,4.4vw,3.6rem)]">
            {d.title}
          </h2>
          <div data-reveal-item className="mt-7 max-w-[36rem] space-y-4 text-[1.075rem] leading-relaxed text-ink-soft">
            {d.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <details data-reveal-item className="disclosure group mt-8 max-w-[36rem] border-y border-ink/10">
            <summary className="flex min-h-14 items-center justify-between gap-4 font-display font-semibold tracking-tight transition-colors hover:text-accent-ink">
              {d.education}
              <span
                className="disclosure-icon inline-flex size-9 items-center justify-center rounded-full border border-ink/15 text-accent-ink transition-colors group-hover:border-accent-ink"
                aria-hidden="true"
              >
                <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M8 2.5v11M2.5 8h11" />
                </svg>
              </span>
            </summary>
            <ol className="relative mb-6 ml-1 mt-2 border-l border-ink/10">
              {about.timeline.map((t) => (
                <li key={`${t.title}-${t.where}`} className="relative pb-5 pl-6 last:pb-0">
                  <span
                    className="absolute -left-[5px] top-1.5 size-[9px] rounded-full border-2 border-white bg-accent-ink ring-1 ring-accent-ink/30"
                    aria-hidden="true"
                  />
                  <p className="eyebrow text-[0.62rem] text-accent-ink">{t.when}</p>
                  <p className="mt-1 font-semibold">{t.title}</p>
                  <p className="text-sm text-ink-soft">{t.where}</p>
                </li>
              ))}
            </ol>
            <ul className="mb-6 space-y-2 text-sm leading-relaxed text-ink-soft">
              {about.memberships.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </details>

          <div data-reveal-item className="mt-9">
            <Button href={whatsappHref(regenerativeWhatsapp.general)} icon={<WhatsApp size={18} />}>
              {d.cta}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
