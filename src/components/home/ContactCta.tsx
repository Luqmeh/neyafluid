import { ArrowUpRight, Phone } from "lucide-react";
import Link from "next/link";
import { site } from "@/lib/site";

export function ContactCta() {
  return (
    <section id="contact" className="scroll-mt-24 bg-navy text-white">
      <div className="page-shell grid gap-12 py-20 sm:py-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">Contact</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold leading-tight sm:text-5xl">
            Demander un devis
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75">
            Indiquez votre besoin par téléphone ou sur WhatsApp. NeyaFluid prépare le chiffrage avec vous. Il n&apos;y a
            pas de commande en ligne.
          </p>
        </div>

        <div className="rounded-3xl bg-white p-6 text-navy sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Téléphone</p>
          <a href={`tel:${site.phoneTel}`} className="mt-2 inline-flex max-w-full flex-wrap items-center gap-3 font-display text-2xl font-semibold sm:text-3xl">
            <Phone aria-hidden="true" size={22} />
            {site.phoneDisplay}
          </a>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${site.phoneTel}`}
              className="inline-flex flex-1 items-center justify-center rounded-full bg-navy px-4 py-3 text-sm font-semibold text-white"
            >
              Appeler
            </a>
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-orange px-4 py-3 text-sm font-semibold text-navy hover:bg-[#cc8a3d]"
            >
              WhatsApp
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
          <Link href="/contact" className="mt-4 inline-flex text-sm font-semibold text-navy underline underline-offset-4">
            Préparer une demande écrite
          </Link>
          <address className="mt-6 border-t border-line pt-5 text-sm not-italic leading-relaxed text-muted">
            {site.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </div>
      </div>
    </section>
  );
}
