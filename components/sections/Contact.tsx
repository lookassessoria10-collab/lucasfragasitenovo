import { contact } from "@/content/home";
import { mapsSearchHref, serviceCities } from "@/content/locations";
import { site, whatsappHref } from "@/content/site";
import { ArrowUp, Instagram, Mail, Phone, Pin, Smartphone, WhatsApp } from "@/components/ui/icons";
import { ServiceMap } from "./ServiceMap";

type ContactProps = {
  eyebrow?: string;
  title?: string;
  lead?: string;
  /** Observação exibida abaixo da lista de locais. */
  note?: string;
  /** Mensagem do botão geral de WhatsApp. */
  message?: string;
  /** Mensagem do WhatsApp para cada cidade. */
  cityMessage?: (city: string) => string;
  /** Rótulo do botão geral de WhatsApp. */
  ctaLabel?: string;
  /**
   * Quando a página já mostra os convênios em outro ponto, troca o bloco por um link discreto.
   * Ex.: { href: "#convenios", label: "Consultar convênios" }.
   */
  insuranceLink?: { href: string; label: string };
};

const defaultCityMessage = (city: string) => `Olá! Gostaria de agendar uma consulta com o Dr. Lucas Fraga em ${city}.`;

/** Seção 9 — Locais de atendimento e contato. Conversão em primeiro plano. */
export function Contact({
  eyebrow = contact.eyebrow,
  title = contact.title,
  lead = contact.lead,
  note,
  message,
  cityMessage = defaultCityMessage,
  ctaLabel = "Agendar pelo WhatsApp",
  insuranceLink,
}: ContactProps = {}) {
  return (
    <section id="contato" aria-labelledby="contact-title" className="relative z-10 overflow-clip bg-navy-900">
      <div
        className="pointer-events-none absolute -right-40 -top-40 size-[36rem] rounded-full bg-[radial-gradient(circle,rgb(0_229_211/0.10),transparent_65%)]"
        aria-hidden="true"
      />
      <div className="container-x relative grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <div data-reveal>
            <p data-reveal-item className="eyebrow tick text-accent">
              {eyebrow}
            </p>
            <h2 id="contact-title" data-reveal-item className="display mt-6 text-balance text-[clamp(2rem,4.6vw,3.7rem)]">
              {title}
            </h2>
            <p data-reveal-item className="mt-6 max-w-xl text-lg leading-relaxed text-on-dark text-pretty">
              {lead}
            </p>
          </div>

          {/* Um bloco por cidade: nome e agendamento no topo, unidades em linhas simples */}
          <ul data-reveal className="mt-12 space-y-4">
            {serviceCities.map((c) => (
              <li data-reveal-item key={c.city} className="frame bg-navy-850/60 p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
                  <div className="flex items-baseline gap-3">
                    <h3 className="display text-[1.6rem] leading-tight md:text-[1.85rem]">{c.city}</h3>
                    <span className="text-sm text-on-dark">
                      {c.clinics.length} {c.clinics.length === 1 ? "local" : "locais"}
                    </span>
                  </div>
                  <a
                    href={whatsappHref(cityMessage(c.city))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-accent/45 px-4 text-sm font-semibold text-accent transition-colors hover:border-accent hover:bg-accent hover:text-navy-900"
                  >
                    <WhatsApp size={16} /> Agendar em {c.city}
                  </a>
                </div>
                <ul className="mt-5 divide-y divide-white/8 border-t border-white/8">
                  {c.clinics.map((clinic) => (
                    <li key={clinic.name} className="flex items-center justify-between gap-4 py-3.5">
                      <div className="min-w-0">
                        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-semibold text-white">
                          {clinic.name}
                          {clinic.note && (
                            <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[0.7rem] font-semibold tracking-wide text-accent-soft ring-1 ring-accent/25">
                              {clinic.note}
                            </span>
                          )}
                        </p>
                      </div>
                      <a
                        href={mapsSearchHref(clinic, c)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-medium text-white/65 transition-colors hover:bg-white/5 hover:text-white"
                      >
                        <Pin size={14} /> Mapa
                        <span className="sr-only"> — {clinic.name}, {c.city} (abre em nova aba)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          {note && <p className="mt-6 max-w-xl text-sm leading-relaxed text-on-dark">{note}</p>}
          {insuranceLink ? (
            <a
              href={insuranceLink.href}
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white/80 underline decoration-white/25 underline-offset-[6px] transition-colors hover:text-white hover:decoration-accent"
            >
              {insuranceLink.label}
              <ArrowUp size={15} className="text-accent" />
            </a>
          ) : (
          <div data-reveal className="frame mt-4 p-6 sm:p-8">
            <p className="eyebrow text-white/55">Convênios</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {site.insurance.map((i) => (
                <li key={i} className="rounded-full border border-white/12 px-3 py-1.5 text-xs font-medium text-white/85">
                  {i}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-on-dark">{site.insuranceNote}</p>
          </div>
          )}
        </div>

        <aside data-reveal className="space-y-5 lg:sticky lg:top-28 lg:col-span-5 lg:self-start" aria-label="Contato">
          <div data-reveal-item>
            <ServiceMap />
          </div>

          <div data-reveal-item className="frame bg-navy-850/70 p-6 sm:p-8">
            <p className="eyebrow text-white/55">Fale com a equipe</p>
            <a
              href={whatsappHref(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-accent px-6 font-semibold text-navy-900 transition-colors hover:bg-accent-soft"
            >
              <WhatsApp size={19} /> {ctaLabel}
            </a>
            <ul className="mt-6 divide-y divide-white/8 text-[0.95rem]">
              <li>
                <a href={site.phone.href} className="flex items-center gap-3 py-3.5 hover:text-accent">
                  <Phone size={18} className="text-accent" /> {site.phone.display}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all py-3.5 hover:text-accent">
                  <Mail size={18} className="shrink-0 text-accent" /> {site.email}
                </a>
              </li>
              <li>
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 py-3.5 hover:text-accent">
                  <Instagram size={18} className="text-accent" /> {site.instagram.handle}
                </a>
              </li>
              {(site.app.android || site.app.ios) && (
                <li className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3.5">
                  <Smartphone size={18} className="text-accent" />
                  <span>Aplicativo do consultório:</span>
                  {site.app.android && (
                    <a href={site.app.android} target="_blank" rel="noopener noreferrer" className="font-semibold underline-offset-4 hover:underline">
                      Android
                    </a>
                  )}
                  {site.app.ios && (
                    <a href={site.app.ios} target="_blank" rel="noopener noreferrer" className="font-semibold underline-offset-4 hover:underline">
                      iOS
                    </a>
                  )}
                </li>
              )}
            </ul>
          </div>

        </aside>
      </div>
    </section>
  );
}
