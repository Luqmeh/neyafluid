import { QuotationForm } from "@/components/quote/QuotationForm";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata(
  "Contact",
  "Téléphone, WhatsApp et adresse de NeyaFluid à Casablanca. Préparez une demande de devis, sans vente en ligne.",
  "/contact",
);

export default function ContactPage() {
  return (
    <section className="page-gutter py-6">
      <h1 className="text-2xl font-semibold tracking-tight">Contact</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        Appelez, écrivez sur WhatsApp, ou préparez votre demande. Le formulaire ouvre WhatsApp : le message part seulement
        lorsque vous l&apos;envoyez.
      </p>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(16rem,22rem)_minmax(0,42rem)]">
        <aside className="rounded-lg border border-line p-4 text-sm">
          <h2 className="font-semibold">Coordonnées</h2>
          <p className="mt-3 text-xs text-muted">Téléphone</p>
          <a href={`tel:${site.phoneTel}`} className="text-base font-semibold text-blue">
            {site.phoneDisplay}
          </a>
          <p className="mt-4 text-xs text-muted">WhatsApp</p>
          <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-medium hover:underline">
            Écrire sur WhatsApp
            <span className="sr-only">, nouvel onglet</span>
          </a>
          <p className="mt-4 text-xs text-muted">Adresse</p>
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
  );
}
