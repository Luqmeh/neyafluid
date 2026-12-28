import { MessageCircle } from "lucide-react";
import { site } from "@/lib/site";

export function WhatsAppFab() {
  return (
    <a
      href={site.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-fab"
      aria-label="Écrire sur WhatsApp, nouvel onglet"
    >
      <MessageCircle aria-hidden="true" size={22} />
    </a>
  );
}
