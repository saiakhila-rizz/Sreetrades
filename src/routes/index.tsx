import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, Truck, Warehouse, ShieldCheck, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero.jpeg";
import { PublicLayout } from "@/components/site/PublicLayout";
import { InquiryDialog } from "@/components/site/InquiryDialog";
import { Button } from "@/components/ui/button";
import { categoryImages } from "@/lib/product-image";
import { productCategories, site } from "@/config/site";

const title = `${site.shortName} — Known for Quality, Built on Trust.`;
const description =
  "Iron and steel, building materials, plumbing, electrical and home hardware under one roof. Trade prices, fast local delivery.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HardwareStore",
          name: site.name,
          description,
          telephone: site.phones[0],
          email: site.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: site.address.line1,
            addressLocality: site.address.line2,
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
  component: Index,
});

const highlights = [
  { icon: BadgeCheck, title: "ISI-grade materials", text: "Genuine brands with test certificates on request." },
  { icon: Truck, title: "Same-day delivery", text: "Own fleet for city and nearby site deliveries." },
  { icon: Warehouse, title: "Deep stock", text: "Large godown so your site never waits for material." },
  { icon: ShieldCheck, title: "Quality assured", text: "Every batch checked for honest weight and durability." },
];

const containCategories = new Set<string>([
  "Cement",
  "Sanitaryware & Faucets",
  "Tile Adhesives",
  "White Cement",
]);

function Index() {
  return (
    <PublicLayout>
      <section className="relative isolate overflow-hidden bg-[#071629]">
        <img
          src={heroImage}
          alt="Stacks of TMT steel bars at our hardware yard"
          fetchPriority="high"
          decoding="sync"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 18%, black 42%, black 100%), linear-gradient(to bottom, transparent 0%, black 22%, black 100%)",
            WebkitMaskComposite: "source-in",
            maskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 18%, black 42%, black 100%), linear-gradient(to bottom, transparent 0%, black 22%, black 100%)",
            maskComposite: "intersect",
          }}
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-auto max-w-none object-contain object-right-bottom opacity-30 transition-opacity duration-300 select-none sm:opacity-40 md:opacity-55 lg:opacity-80 xl:opacity-100"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071629] via-[#071629]/75 to-transparent"
          aria-hidden="true"
        />
        <div className="container-page relative z-10 py-20 pr-16 text-ink-foreground sm:py-28 sm:pr-24">
          <p className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-extrabold uppercase tracking-[0.2em] text-accent-foreground shadow-md sm:text-base">
            Since {site.established}
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-bold uppercase sm:text-6xl">
            {site.tagline}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink-foreground/85">
            TMT steel bars, paints, waterproofing, cement, plumbing, electrical and sanitaryware — 
            supplied to contractors, builders and homeowners with honest weight and fair rates.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/products" search={{ category: undefined }}>
                Browse products <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <InquiryDialog
              trigger={
                <Button
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Request a quote
                </Button>
              }
            />
          </div>
        </div>
      </section>

      <section className="container-page grid gap-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map(({ icon: Icon, title: t, text }) => (
          <div key={t} className="card-elevated rounded-lg border border-border bg-card p-6">
            <Icon className="h-7 w-7 text-accent" aria-hidden="true" />
            <h3 className="mt-4 text-lg font-semibold">{t}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{text}</p>
          </div>
        ))}
      </section>

      <section className="bg-secondary py-16">
        <div className="container-page">
          <p className="eyebrow text-primary">Shop by category</p>
          <h2 className="mt-2 text-3xl font-bold uppercase sm:text-4xl">Everything under one roof</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {productCategories.map((category) => {
              const isContained = containCategories.has(category);
              return (
                <Link
                  key={category}
                  to="/products"
                  search={{ category }}
                  className="group relative isolate overflow-hidden rounded-lg bg-white"
                >
                  <img
                    src={categoryImages[category]}
                    alt={category}
                    loading="lazy"
                    decoding="async"
                    className={
                      isContained
                        ? "h-52 w-full bg-white object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                        : "h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    }
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071629]/85 via-[#071629]/25 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="text-xl font-bold uppercase text-ink-foreground">{category}</h3>
                    <span className="mt-1 inline-flex items-center text-sm text-accent">
                      View products <ArrowRight className="ml-1 h-4 w-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-ink-foreground">
        <div className="container-page grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h2 className="text-3xl font-bold uppercase sm:text-4xl">
              Building something? Send us your material list.
            </h2>
            <p className="mt-3 max-w-xl text-ink-foreground/75">
              Share your BOQ or requirement on WhatsApp and get a consolidated quote the same day.
            </p>
          </div>
          <InquiryDialog
            trigger={
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Get a quote
              </Button>
            }
          />
        </div>
      </section>
    </PublicLayout>
  );
}