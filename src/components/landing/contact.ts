import { site } from "@/lib/site";

export function landingWhatsAppUrl(subject?: string): string {
  const message = subject
    ? `Bonjour NeyaFluid, je souhaite un devis pour : ${subject}.`
    : "Bonjour NeyaFluid, je souhaite demander un devis.";
  return `${site.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
