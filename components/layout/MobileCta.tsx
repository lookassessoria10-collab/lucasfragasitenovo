"use client";

import { usePathname } from "next/navigation";
import { whatsappHref, whatsappMessageFor } from "@/content/site";
import { WhatsApp } from "@/components/ui/icons";

/**
 * Acesso ao WhatsApp em qualquer ponto da página e tamanho de tela.
 * A mensagem acompanha a página de entrada (ver `site.whatsapp.pages`).
 */
export function MobileCta() {
  const pathname = usePathname();
  return (
    <a
      href={whatsappHref(whatsappMessageFor(pathname))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar consulta pelo WhatsApp"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-navy-900 shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:right-6"
    >
      <WhatsApp size={28} />
    </a>
  );
}
