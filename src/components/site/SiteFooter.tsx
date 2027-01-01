import { Link } from "@tanstack/react-router";
import { Building2, Clock, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { site, telHref } from "@/config/site";

const SHOP_MAPS_URL =
  "https://www.google.com/maps/place/SREENIDHI+TRADERS/@13.424072,77.7278385,17z/data=!4m14!1m7!3m6!1s0x3bb1e5dee83654ff:0x5ceefdeefff8669a!2sSREENIDHI+TRADERS!8m2!3d13.4240668!4d77.7304134!16s%2Fg%2F11j1mcdmk2!3m5!1s0x3bb1e5dee83654ff:0x5ceefdeefff8669a!8m2!3d13.4240668!4d77.7304134!16s%2Fg%2F11j1mcdmk2?entry=ttu&g_ep=EgoyMDI2MTIxNS4wIKXMDSoASAFQAw%3D%3D";

const ORDERED_PHONES = [site.phones[1], site.phones[0]].filter(Boolean);

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/sreenidhitraders?avpt=MWR1b3B5dTExNzByZQ==",
    icon: Instagram,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1QhA6yKkac/",
    icon: Facebook,
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-ink text-ink-foreground">
      <div className="container-page grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.7fr_1.4fr_0.85fr]">
        <div>
          <h3 className="font-display text-xl font-bold uppercase">{site.shortName}</h3>
          <p className="mt-3 text-sm text-ink-foreground/70">
            Serving builders, contractors and homeowners with genuine iron, steel and hardware since{" "}
            {site.established}.
          </p>

          <div className="mt-5 flex items-center gap-2.5">
            {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${site.name} on ${name}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/5 text-ink-foreground/85 transition hover:border-accent hover:bg-accent hover:text-accent-foreground"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="eyebrow text-accent">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              { to: "/products", label: "Products" },
              { to: "/services", label: "Services" },
              { to: "/gallery", label: "Gallery" },
              { to: "/about", label: "About Us" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-ink-foreground/75 hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="eyebrow text-accent">Get in Touch</h4>
          <ul className="mt-4 space-y-3 text-sm text-ink-foreground/75">
            <li>
              <a
                href={site.headOfficeMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-2 transition hover:text-accent hover:underline"
              >
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-ink-foreground">Head Office:</strong>{" "}
                  {site.headOfficeAddress.line1}, {site.headOfficeAddress.line2}
                </span>
              </a>
            </li>
            <li>
              <a
                href={SHOP_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-2 transition hover:text-accent hover:underline"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-ink-foreground">Branch:</strong>{" "}
                  {site.address.line1}, {site.address.line2}
                </span>
              </a>
            </li>
            <li className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {ORDERED_PHONES.map((p) => (
                <a
                  key={p}
                  href={telHref(p)}
                  className="inline-flex items-center gap-2 hover:text-accent"
                >
                  <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{p}</span>
                </a>
              ))}
            </li>
            <li className="flex min-w-0 items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <a
                href={`mailto:${site.email}`}
                className="min-w-0 break-words hover:text-accent sm:whitespace-nowrap"
              >
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow text-accent">Business Hours</h4>
          <ul className="mt-4 space-y-3 text-sm text-ink-foreground/75">
            {site.hours.map((h) => (
              <li key={h.days} className="flex gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  {h.days}
                  <br />
                  {h.time}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-ink-foreground/60 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}