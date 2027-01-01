import { Phone } from "lucide-react";
import { site, telLink, whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingButtons() {
  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col gap-3">
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="flex h-13 w-13 items-center justify-center rounded-full bg-success text-ink-foreground shadow-lg transition-transform hover:scale-110"
      >
        <WhatsAppIcon className="h-6 w-6" />
      </a>
      <a
        href={telLink}
        aria-label={`Call ${site.phones[0]}`}
        className="flex h-13 w-13 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg transition-transform hover:scale-110"
      >
        <Phone className="h-6 w-6" aria-hidden="true" />
      </a>
    </div>
  );
}