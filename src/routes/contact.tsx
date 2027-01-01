import { createFileRoute } from "@tanstack/react-router";
import { Building2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { PageHero, PublicLayout } from "@/components/site/PublicLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { inquiryWhatsAppLink, site, telHref, telLink, whatsappLink } from "@/config/site";

const SHOP_MAPS_URL =
  "https://www.google.com/maps/place/SREENIDHI+TRADERS/@13.424072,77.7278385,17z/data=!4m14!1m7!3m6!1s0x3bb1e5dee83654ff:0x5ceefdeefff8669a!2sSREENIDHI+TRADERS!8m2!3d13.4240668!4d77.7304134!16s%2Fg%2F11j1mcdmk2!3m5!1s0x3bb1e5dee83654ff:0x5ceefdeefff8669a!8m2!3d13.4240668!4d77.7304134!16s%2Fg%2F11j1mcdmk2?entry=ttu&g_ep=EgoyMDI2MTIxNS4wIKXMDSoASAFQAw%3D%3D";

const SHOP_MAP_EMBED_SRC =
  "https://www.google.com/maps?q=13.4240668,77.7304134&z=17&output=embed";

const HEAD_OFFICE_MAP_EMBED_SRC =
  "https://www.google.com/maps?q=2%2F368+Bazar+Road+Chikkaballapur+562101&z=17&output=embed";

const title = `Contact ${site.shortName} — Call, WhatsApp or Visit`;
const description = `Phone, WhatsApp, email and shop address for ${site.name}. Send your material list and get a same-day quote.`;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    if (String(data.get("company") ?? "").trim()) return;

    const href = inquiryWhatsAppLink({
      name: String(data.get("name") ?? "").trim(),
      phone: `+91 ${String(data.get("phone") ?? "").trim()}`,
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    });

    window.open(href, "_blank", "noopener,noreferrer");
    form.reset();
  }

  return (
    <PublicLayout>
      <PageHero
        eyebrow="Talk to us"
        title="Contact"
        subtitle="Call, WhatsApp, or drop by the shop — we answer material questions fast."
      />

      <section className="container-page space-y-10 py-14">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold uppercase">Send us your requirement</h2>
            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <input type="text" name="company" tabIndex={-1} className="hidden" autoComplete="off" />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" required maxLength={100} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <div className="flex items-center">
                    <span className="inline-flex h-9 items-center rounded-l-md border border-r-0 border-input bg-muted px-3 text-sm font-medium text-muted-foreground">
                      +91
                    </span>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      maxLength={10}
                      inputMode="numeric"
                      pattern="[6-9][0-9]{9}"
                      title="Enter a valid 10-digit Indian mobile number"
                      placeholder="98444 71117"
                      className="rounded-l-none"
                      onInput={(e) => {
                        const input = e.currentTarget;
                        const digits = input.value.replace(/\D/g, "");
                        input.value = (
                          digits.length > 10 && digits.startsWith("91") ? digits.slice(2) : digits
                        ).slice(0, 10);
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email (optional)</Label>
                <Input id="email" name="email" type="email" maxLength={255} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" name="message" rows={5} required maxLength={1000} />
              </div>
              <div className="flex flex-wrap gap-3">
                <Button type="submit" size="lg" className="bg-success text-ink-foreground hover:opacity-90">
                  <WhatsAppIcon className="mr-2 h-4 w-4" />
                  Send on WhatsApp
                </Button>
              </div>
            </form>
          </div>

          <div className="card-elevated space-y-4 rounded-lg border border-border bg-card p-6">
            <div className="flex gap-3">
              <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <p className="text-sm">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Head Office
                </span>
                <br />
                <span className="font-semibold">{site.name}</span>
                <br />
                {site.headOfficeAddress.line1}
                <br />
                {site.headOfficeAddress.line2}
              </p>
            </div>
            <div className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <p className="text-sm">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Branch
                </span>
                <br />
                <span className="font-semibold">{site.name}</span>
                <br />
                {site.address.line1}
                <br />
                {site.address.line2}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              {site.phones.map((p) => (
                <div key={p} className="flex items-center gap-2">
                  <Phone className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <a href={telHref(p)} className="hover:underline">
                    {p}
                  </a>
                </div>
              ))}
            </div>
            <div className="flex gap-3 text-sm">
              <Mail className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="break-all">
                {site.email}
              </a>
            </div>
            {site.hours.map((h) => (
              <div key={h.days} className="flex gap-3 text-sm">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  <span className="font-medium">{h.days}</span>
                  <br />
                  {h.time}
                </span>
              </div>
            ))}
            <div className="flex flex-wrap gap-2 pt-2">
              <Button asChild>
                <a href={telLink}>Call now</a>
              </Button>
              <Button asChild className="bg-success text-ink-foreground hover:opacity-90">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="mr-2 h-4 w-4" /> WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Maps side by side */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-lg border border-border">
            <iframe
              title="Sreenidhi Traders Head Office location map"
              src={HEAD_OFFICE_MAP_EMBED_SRC}
              loading="lazy"
              className="h-72 w-full border-0"
            />
            <div className="flex items-center justify-between gap-4 border-t border-border bg-card px-4 py-3">
              <span className="text-sm font-medium">Head Office — Bazar Road</span>
              <Button
                asChild
                size="sm"
                className="bg-[#f97316] text-white hover:bg-[#ea580c]"
              >
                <a href={site.headOfficeMapUrl} target="_blank" rel="noopener noreferrer">
                  <Building2 className="mr-2 h-4 w-4" aria-hidden="true" />
                  Open in Maps
                </a>
              </Button>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-border">
            <iframe
              title="Sreenidhi Traders Branch location map"
              src={SHOP_MAP_EMBED_SRC}
              loading="lazy"
              className="h-72 w-full border-0"
            />
            <div className="flex items-center justify-between gap-4 border-t border-border bg-card px-4 py-3">
              <span className="text-sm font-medium">Branch — B B Road</span>
              <Button
                asChild
                size="sm"
                className="bg-[#f97316] text-white hover:bg-[#ea580c]"
              >
                <a href={SHOP_MAPS_URL} target="_blank" rel="noopener noreferrer">
                  <MapPin className="mr-2 h-4 w-4" aria-hidden="true" />
                  Open in Maps
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}