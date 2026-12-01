import type { Metadata } from "next";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Explainer } from "@/components/regenerative/Explainer";
import { Moments } from "@/components/regenerative/Moments";
import { RegenHero } from "@/components/regenerative/RegenHero";
import { Resources } from "@/components/regenerative/Resources";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { FinalCta } from "@/components/sections/FinalCta";
import {
  regenerativeAbout,
  regenerativeContact,
  regenerativeFinal,
  regenerativePath,
  regenerativeSeo,
  regenerativeWhatsapp,
} from "@/content/regenerative";
import { site } from "@/content/site";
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
 * Medicina regenerativa em ortopedia.
 *   1 A dor do paciente (escuro, ilustração)  → 2 Como entra no tratamento (claro)
 *   3 Recursos (claro)  → 4 Quando procurar (escuro) → 5 Dr. Lucas (claro)
 *   6 Locais (escuro)   → 7 Chamada final (escuro profundo)
 * Header, Footer e WhatsApp flutuante vêm do layout raiz.
 */
export default function RegenerativeMedicinePage() {
  return (
    <>
      <RevealOnScroll />
      <main id="conteudo" className="relative z-10">
        <RegenHero />
        <Explainer />
        <Resources />
        <Moments />
        <About
          eyebrow={regenerativeAbout.eyebrow}
          subtitle={regenerativeAbout.subtitle}
          paragraphs={regenerativeAbout.paragraphs}
          editorial={false}
        />
        <Contact
          eyebrow={regenerativeContact.eyebrow}
          title={regenerativeContact.title}
          lead={regenerativeContact.lead}
          note={regenerativeContact.note}
          message={regenerativeWhatsapp.general}
          cityMessage={regenerativeWhatsapp.city}
          ctaLabel={regenerativeContact.ctaLabel}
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
