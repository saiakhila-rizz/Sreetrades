import {
  Building2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { site, telHref, whatsappLink } from "@/config/site";

const SHOP_MAPS_URL =
  "https://www.google.com/maps/place/SREENIDHI+TRADERS/@13.424072,77.7278385,17z/data=!4m14!1m7!3m6!1s0x3bb1e5dee83654ff:0x5ceefdeefff8669a!2sSREENIDHI+TRADERS!8m2!3d13.4240668!4d77.7304134!16s%2Fg%2F11j1mcdmk2!3m5!1s0x3bb1e5dee83654ff:0x5ceefdeefff8669a!8m2!3d13.4240668!4d77.7304134!16s%2Fg%2F11j1mcdmk2?entry=ttu&g_ep=EgoyMDI2MTIxNS4wIKXMDSoASAFQAw%3D%3D";

const PHONE_CONTACTS: { name: string; phone: string }[] = [
  { name: "T.R.Suraj", phone: site.phones[1] },
  { name: "T.R.Nithesh", phone: site.phones[0] },
].filter((entry) => Boolean(entry.phone));

const PRIMARY_PHONE_HREF = telHref(site.phones[0]);

const WHATSAPP_URL = whatsappLink(
  `Hello ${site.name}, I would like a quote for materials.`
);

const MAPS_BUTTON_CLASS =
  "mt-2 inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition hover:bg-accent/90";

export function ContactBand() {
  return (
    <section
      aria-labelledby="pre-footer-contact-heading"
      className="border-t border-border bg-ink text-ink-foreground"
    >
      <div className="container-page py-12">
        <div className="grid gap-8 rounded-lg border border-ink-foreground/15 bg-card/5 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          {/* Left: Heading + Head Office (first) + Branch (below) */}
          <div className="space-y-4 lg:col-span-5">
            <p className="eyebrow text-accent">Contact Us</p>
            <h2
              id="pre-footer-contact-heading"
              className="text-2xl font-bold tracking-tight uppercase sm:text-3xl"
            >
              Visit or Reach Our Yard
            </h2>

            <div className="space-y-5 pt-1">
              {/* Head Office */}
              <div className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div className="space-y-1 text-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Head Office
                  </p>
                  <p className="font-semibold text-ink-foreground">{site.name}</p>
                  <p className="text-ink-foreground/80">{site.headOfficeAddress.line1}</p>
                  <p className="text-ink-foreground/80">{site.headOfficeAddress.line2}</p>
                  <a
                    href={site.headOfficeMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={MAPS_BUTTON_CLASS}
                  >
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                    Open in Maps
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Branch */}
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div className="space-y-1 text-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Branch
                  </p>
                  <p className="font-semibold text-ink-foreground">{site.name}</p>
                  <p className="text-ink-foreground/80">{site.address.line1}</p>
                  <p className="text-ink-foreground/80">{site.address.line2}</p>
                  <a
                    href={SHOP_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={MAPS_BUTTON_CLASS}
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    Open in Maps
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Middle: Phones (names on top), Email, Hours */}
          <div className="space-y-3.5 text-sm lg:col-span-4">
            <div className="flex flex-wrap items-start gap-x-6 gap-y-2.5">
              {PHONE_CONTACTS.map(({ name, phone }) => (
                <div key={name} className="space-y-0.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                    {name}
                  </p>
                  <a
                    href={telHref(phone)}
                    className="inline-flex items-center gap-2 text-ink-foreground/90 hover:text-ink-foreground"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{phone}</span>
                  </a>
                </div>
              ))}
            </div>

            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-3 text-ink-foreground/90 hover:text-ink-foreground"
            >
              <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span className="break-all">{site.email}</span>
            </a>

            <div className="space-y-2 pt-1">
              {site.hours.map((slot) => (
                <div key={slot.days} className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-ink-foreground">{slot.days}</p>
                    <p className="text-ink-foreground/80">{slot.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Single Call now + WhatsApp */}
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-3 lg:flex-col lg:items-stretch">
            <a
              href={PRIMARY_PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call now
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-success px-5 py-3 text-sm font-semibold text-ink-foreground transition hover:opacity-90"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}