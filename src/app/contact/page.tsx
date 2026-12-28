import { PageIntro } from "@/components/layout/PageIntro";
import { QuotationForm } from "@/components/quote/QuotationForm";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata(
  "Contact",
  "Téléphone, WhatsApp et adresse de NeyaFluid à Casablanca. Préparez une demande de devis, sans vente en ligne.",
  "/contact",
);

export default function ContactPage() {
  return (
    <>
      <PageIntro
        kicker="Contact"
        title="Contactez-nous"
        lead="Appelez, écrivez sur WhatsApp, ou préparez votre demande. Le formulaire ouvre WhatsApp : le message part seulement lorsque vous l'envoyez."
        crumbs={[
          { href: "/", label: "Accueil" },
          { label: "Contact" },
        ]}
      />
      <section className="page-gutter page-section">
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(16rem,22rem)_minmax(0,42rem)]">
          <aside className="surface p-5 text-sm">
            <h2 className="text-lg font-extrabold">Coordonnées</h2>
            <p className="mt-4 text-xs font-semibold tracking-wide text-muted uppercase">Téléphone</p>
            <a href={`tel:${site.phoneTel}`} className="text-base font-semibold text-blue">
              {site.phoneDisplay}
            </a>
            <p className="mt-4 text-xs font-semibold tracking-wide text-muted uppercase">WhatsApp</p>
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-medium hover:underline">
              Écrire sur WhatsApp
              <span className="sr-only">, nouvel onglet</span>
            </a>
            <p className="mt-4 text-xs font-semibold tracking-wide text-muted uppercase">Adresse</p>
            <address className="mt-1 not-italic leading-relaxed">
              {site.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </aside>
          <QuotationForm heading="Votre demande" />
        </div>
      </section>
    </>
  );
}
