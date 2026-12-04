import type { ReactNode } from "react";
import { finalCta } from "@/content/home";
import { site, whatsappHref } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Phone, WhatsApp } from "@/components/ui/icons";

type FinalCtaProps = {
  eyebrow?: string;
  title?: string;
  lead?: string;
  /** Mensagem do WhatsApp. */
  message?: string;
  ctaLabel?: string;
  /** Keyframe do palco 3D (somente na home). */
  scene?: string;
  /** Composição visual opcional à direita do texto (desktop) ou abaixo dele (celular). */
  visual?: ReactNode;
};

/** Seção 11 — Encerramento. O modelo 3D volta com um gesto de alcance. */
export function FinalCta({
  eyebrow = finalCta.eyebrow,
  title = finalCta.title,
  lead = finalCta.lead,
  message,
  ctaLabel = "Agendar pelo WhatsApp",
  scene = finalCta.scene,
  visual,
}: FinalCtaProps = {}) {
  return (
    <section
      data-scene={scene || undefined}
      aria-labelledby="final-title"
      className="relative flex items-center py-16 md:py-20"
    >
      <div className={visual ? "container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-10" : "container-x"}>
        <div data-reveal className={visual ? "max-w-[40rem] lg:col-span-7" : "max-w-[40rem]"}>
          <p data-reveal-item className="eyebrow tick text-accent">
            {eyebrow}
          </p>
          <h2 id="final-title" data-reveal-item className="display mt-6 text-balance text-[clamp(2.2rem,4.4vw,3.9rem)]">
            {title}
          </h2>
          <p data-reveal-item className="mt-6 max-w-[32rem] text-lg leading-relaxed text-on-dark">
            {lead}
          </p>
          <div data-reveal-item className="mt-9 flex flex-wrap gap-3">
            <Button href={whatsappHref(message)} icon={<WhatsApp size={18} />}>
              {ctaLabel}
            </Button>
            <Button href={site.phone.href} variant="ghost" icon={<Phone size={18} />}>
              {site.phone.display}
            </Button>
          </div>
        </div>
        {visual && <div className="lg:col-span-5">{visual}</div>}
      </div>
    </section>
  );
}
