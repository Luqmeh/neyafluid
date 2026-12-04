import { MapPin, MessageCircle, Phone } from "lucide-react";
import { PageIntro } from "@/components/motion/PageIntro";
import { Reveal } from "@/components/motion/reveal";
import { QuotationForm } from "@/components/quote/QuotationForm";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata(
  "Contact",
  "Téléphone, WhatsApp et adresse de NeyaFluid à Casablanca. Préparez une demande de devis, sans vente en ligne.",
  "/contact",
);

export default function ContactPage() {
  return (
    <section className="bg-paper py-16 sm:py-20">
      <div className="page-shell">
        <PageIntro
          eyebrow="Contact"
          title="Demander un devis"
          lede="Appelez, écrivez sur WhatsApp, ou préparez votre demande ci-dessous. Le formulaire ouvre WhatsApp : le message part seulement lorsque vous l'envoyez."
        />
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)]">
          <Reveal>
          <aside className="border border-line bg-white p-6 sm:p-8">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-navy">Coordonnées</h2>
            <ul className="mt-6 space-y-6 text-sm text-ink">
              <li>
                <a href={`tel:${site.phoneTel}`} className="inline-flex items-start gap-3 hover:text-navy">
                  <Phone aria-hidden="true" size={18} className="mt-0.5 shrink-0" />
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">Téléphone</span>
                    <span className="mt-1 block break-words font-display text-2xl font-semibold text-navy">
                      {site.phoneDisplay}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={site.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-3 hover:text-navy"
                >
                  <MessageCircle aria-hidden="true" size={18} className="mt-0.5 shrink-0" />
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">WhatsApp</span>
                    <span className="mt-1 block font-semibold">
                      Écrire sur WhatsApp
                      <span className="sr-only">, nouvel onglet</span>
                    </span>
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin aria-hidden="true" size={18} className="mt-0.5 shrink-0" />
                <address className="not-italic">
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">Adresse</span>
                  <span className="mt-1 block leading-relaxed">
                    {site.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </address>
              </li>
            </ul>
          </aside>
          </Reveal>
          <Reveal delay={0.08}>
            <QuotationForm heading="Votre demande" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
