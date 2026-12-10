import type { Metadata } from "next";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { ActivityPath } from "@/components/regenerative/ActivityPath";
import { DailyImpact } from "@/components/regenerative/DailyImpact";
import { DoctorIntro } from "@/components/regenerative/DoctorIntro";
import { InsuranceMarquee } from "@/components/regenerative/InsuranceMarquee";
import { PainSelector } from "@/components/regenerative/PainSelector";
import { RegenHero } from "@/components/regenerative/RegenHero";
import { Resources } from "@/components/regenerative/Resources";
import { Contact } from "@/components/sections/Contact";
import { FinalCta } from "@/components/sections/FinalCta";
import {
  regenerativeAnchors,
  regenerativeContact,
  regenerativeFinal,
  regenerativePath,
  regenerativeSeo,
  regenerativeWhatsapp,
} from "@/content/regenerative";
import { site } from "@/content/site";
import { Testimonials } from "@/components/sections/Testimonials";
import { jsonLdScript, medicalPageJsonLd } from "@/lib/seo";

const shareTitle = `${regenerativeSeo.title} | ${site.name}`;

export const metadata: Metadata = {
  // o template do layout acrescenta " | Dr. Lucas Fraga"
  title: regenerativeSeo.title,
  description: regenerativeSeo.description,
  alternates: { canonical: regenerativePath },
  // substitui o Open Graph da raiz (ombro e cotovelo); a imagem vem de ./opengraph-image.png
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    url: regenerativePath,
    title: shareTitle,
    description: regenerativeSeo.description,
  },
  twitter: { card: "summary_large_image", title: shareTitle, description: regenerativeSeo.description },
};

/**
 * Medicina regenerativa em ortopedia — narrativa do paciente:
 *   1 Primeira dobra (sinto essa dor)       → 2 Convênios (faixa)
 *   3 Onde a dor limita você (seletor)      → 4 Impacto na rotina
 *   5 Possibilidades de tratamento          → 6 Quem vai avaliar
 *   7 Locais de atendimento                 → 8 Encerramento
 * Header, rodapé e WhatsApp (barra inferior no celular nesta rota) vêm do layout raiz.
 */
export default function RegenerativeMedicinePage() {
  return (
    <>
      <RevealOnScroll />
      <main id="conteudo" className="relative z-10">
        <RegenHero />
        <InsuranceMarquee />
        <PainSelector />
        <DailyImpact />
        <Resources />
        <DoctorIntro />
        <Testimonials />
        <Contact
          eyebrow={regenerativeContact.eyebrow}
          title={regenerativeContact.title}
          lead={regenerativeContact.lead}
          message={regenerativeWhatsapp.general}
          cityMessage={regenerativeWhatsapp.city}
          ctaLabel={regenerativeContact.ctaLabel}
          insuranceLink={{ href: `#${regenerativeAnchors.insurance}`, label: regenerativeContact.insuranceLink }}
        />
        <div className="relative overflow-hidden border-t border-white/8 bg-navy-950">
          <div
            className="pointer-events-none absolute -right-32 top-1/2 size-[32rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(0_229_211/0.10),transparent_65%)]"
            aria-hidden="true"
          />
          <FinalCta
            eyebrow={regenerativeFinal.eyebrow}
            title={regenerativeFinal.title}
            lead={regenerativeFinal.lead}
            message={regenerativeWhatsapp.general}
            ctaLabel={regenerativeFinal.cta}
            scene=""
            visual={<ActivityPath />}
          />
        </div>
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          medicalPageJsonLd({ path: regenerativePath, title: shareTitle, description: regenerativeSeo.description }),
        )}
      />
    </>
  );
}
