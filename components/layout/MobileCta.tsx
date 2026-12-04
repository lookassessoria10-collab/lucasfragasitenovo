"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site, whatsappHref, whatsappMessageFor } from "@/content/site";
import { WhatsApp } from "@/components/ui/icons";

/** Rotas que usam a barra inferior compacta no celular, no lugar do botão flutuante. */
const BAR_ROUTES = new Set(Object.keys(site.whatsapp.pages));

/**
 * Acesso ao WhatsApp em qualquer ponto da página e tamanho de tela.
 * A mensagem acompanha a página de entrada (ver `site.whatsapp.pages`).
 * Nas páginas de campanha, o celular mostra uma barra "Agendar avaliação" (um elemento só, nunca os dois);
 * ela aparece depois que os botões da primeira dobra (`[data-hero-cta]`) saem da tela.
 */
export function MobileCta() {
  const pathname = usePathname();
  const path = (pathname ?? "/").replace(/\/+$/, "") || "/";
  const href = whatsappHref(whatsappMessageFor(pathname));
  const withBar = BAR_ROUTES.has(path);
  const [heroVisible, setHeroVisible] = useState(true);

  useEffect(() => {
    if (!withBar) return;
    const cta = document.querySelector("[data-hero-cta]");
    if (!cta) {
      // página sem botões na primeira dobra: a barra fica visível desde o início
      const id = requestAnimationFrame(() => setHeroVisible(false));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(([e]) => setHeroVisible(e.isIntersecting));
    io.observe(cta);
    return () => io.disconnect();
  }, [withBar, path]);

  const fab = (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar consulta pelo WhatsApp"
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 size-14 items-center justify-center rounded-full bg-[#25D366] text-navy-900 shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:right-6 ${
        withBar ? "hidden md:flex" : "flex"
      }`}
    >
      <WhatsApp size={28} />
    </a>
  );

  if (!withBar) return fab;

  return (
    <>
      {fab}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy-950/92 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-500 ease-out-expo md:hidden ${
          heroVisible ? "pointer-events-none translate-y-full" : "translate-y-0"
        }`}
        aria-hidden={heroVisible}
      >
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={heroVisible ? -1 : undefined}
          className="flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] font-semibold text-navy-900"
        >
          <WhatsApp size={20} /> Agendar avaliação
        </a>
      </div>
    </>
  );
}
