import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { PageHero, PublicLayout } from "@/components/site/PublicLayout";
import storeImage from "@/assets/gallery-store.webp";
import founderPhoto from "@/assets/founder.jpg";
import director1Photo from "@/assets/director_1.jpg";
import director2Photo from "@/assets/director_2.jpg";
import { site } from "@/config/site";

const title = `About ${site.shortName} — Known for Quality | Building Materials, Steel, Paints & Hardware`;
const description = `Family-run trading house supplying TMT steel bars, cement, paints, waterproofing, plumbing, electricals, sanitaryware and building materials in Chikkaballapur since ${site.established}.`;

export const Route = createFileRoute("/about")({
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
  component: AboutPage,
});

const values = [
  {
    title: "Honest weight & fair rates",
    text: "Every load is weighed openly and billed strictly at the rate we quote — zero surprises.",
  },
  {
    title: "Genuine brands only",
    text: "Authorized stock of certified TMT steel, cement, paints, waterproofing, plumbing and electricals.",
  },
  {
    title: "All under one roof",
    text: "Deep daily inventory across every construction stage so your site is never held up.",
  },
];

const founder = {
  name: "Founder Name",
  role: "Founder",
  image: founderPhoto,
  description: `Established ${site.name} in ${site.established} with a simple commitment: honest weights, fair rates, and uncompromising quality.`,
};

const directors = [
  {
    name: "Managing Director Name 1",
    role: "Managing Director",
    image: director1Photo,
    description:
      "Oversees procurement, brand partnerships, and bulk supply for contractors and builders.",
  },
  {
    name: "Managing Director Name 2",
    role: "Managing Director",
    image: director2Photo,
    description:
      "Leads store operations, customer relationships, and timely site deliveries.",
  },
];

type SelectedPhoto = {
  src: string;
  alt: string;
  caption: string;
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function AboutPage() {
  const [selectedPhoto, setSelectedPhoto] = useState<SelectedPhoto | null>(null);

  useEffect(() => {
    if (!selectedPhoto) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedPhoto(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPhoto]);

  return (
    <PublicLayout>
      <PageHero
  eyebrow="Who we are · Known for Quality"
  title="About Us"
  subtitle={`A family-run trading house supplying iron & steel, cement, paints, waterproofing, plumbing, electricals and sanitaryware in Chikkaballapur since ${site.established}.`}
/>

      <section className="container-page grid items-center gap-10 py-14 lg:grid-cols-2">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h2 className="text-3xl font-bold uppercase">
            Excellence Begins with Decades of Trust.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Established in {site.established}, {site.name} began with a straightforward promise:
            honest weights, genuine brands, and dependable service. Over the decades, that
            commitment has made us a trusted name for contractors, builders, and homeowners across
            Chikkaballapur.
          </p>
          <p className="mt-4 text-muted-foreground">
            We partner with leading brands across every category of construction — from UltraTech
            cement and TurboSteel &amp; Indus TMT bars to Asian Paints &amp; Birla Opus coatings,
            SmartCare &amp; Birla White waterproofing, Havells electricals, plumbing pipes,
            sanitaryware, and essential building materials.
          </p>
          <p className="mt-4 text-muted-foreground">
            Our goal is to make building simpler by bringing every material you need under one roof.
            Whether you are laying a foundation or finishing interiors, we support you with genuine
            stock, practical guidance, and timely site deliveries.
          </p>
          <p className="mt-4 font-semibold text-foreground">
            {site.name} — All Construction Products Under One Roof!
          </p>

          <dl className="mt-8">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <dt className="font-display text-3xl font-bold text-primary">
                {new Date().getFullYear() - site.established}+
              </dt>
              <dd className="text-sm text-muted-foreground">Years in trade</dd>
            </motion.div>
          </dl>
        </motion.div>

        <motion.img
          src={storeImage}
          alt="Our hardware store counter and shelves"
          loading="lazy"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="card-elevated rounded-lg object-cover"
        />
      </section>

      <section className="bg-secondary py-14">
        <div className="container-page">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="text-3xl font-bold uppercase"
          >
            How we work
          </motion.h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {values.map((v, idx) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1, ease: "easeOut" }}
                className="rounded-lg border border-border bg-card p-6"
              >
                <h3 className="text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFB341]">
            Leadership
          </p>
          <h2 className="mt-2 text-3xl font-bold uppercase tracking-tight sm:text-4xl">
            The Family Behind the Name
          </h2>
          <div className="mx-auto mt-4 h-0.5 w-14 bg-[#DFB341]" />
          <p className="mt-4 text-muted-foreground">
            Built on trust, honest weight, and uncompromised quality since {site.established}.
          </p>
        </motion.div>

        {/* Founder — Executive Spotlight */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto mt-14 max-w-4xl rounded-xl border border-border/80 bg-card p-6 shadow-sm sm:p-10"
        >
          <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() =>
                setSelectedPhoto({
                  src: founder.image,
                  alt: `${founder.name} — ${founder.role}`,
                  caption: `${founder.name} · ${founder.role}`,
                })
              }
              aria-label={`View full photo of ${founder.name}`}
              className="group relative h-44 w-44 shrink-0 cursor-zoom-in overflow-hidden rounded-full bg-secondary ring-2 ring-[#DFB341]/60 ring-offset-4 ring-offset-card focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:h-48 sm:w-48"
            >
              <img
                src={founder.image}
                alt={`${founder.name} — ${founder.role}`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </button>
            <div className="text-center sm:text-left">
              <span className="inline-block rounded-full bg-[#DFB341]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#DFB341]">
                {founder.role} · Est. {site.established}
              </span>
              <h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                {founder.name}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {founder.description}
              </p>
            </div>
          </div>
        </motion.div>

        {/* 2 Managing Directors — Balanced Row */}
        <div className="mx-auto mt-8 grid max-w-4xl gap-6 sm:grid-cols-2">
          {directors.map((person, idx) => (
            <motion.div
              key={person.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.12, ease: "easeOut" }}
              className="group flex flex-col items-center rounded-xl border border-border/80 bg-card p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#DFB341]/50 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() =>
                  setSelectedPhoto({
                    src: person.image,
                    alt: `${person.name} — ${person.role}`,
                    caption: `${person.name} · ${person.role}`,
                  })
                }
                aria-label={`View full photo of ${person.name}`}
                className="h-32 w-32 cursor-zoom-in overflow-hidden rounded-full bg-secondary ring-2 ring-border transition-colors duration-300 group-hover:ring-[#DFB341]/70 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <img
                  src={person.image}
                  alt={`${person.name} — ${person.role}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </button>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-[#DFB341]">
                {person.role}
              </p>
              <h3 className="mt-1 text-xl font-bold tracking-tight">{person.name}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {person.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.caption}
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Close full image"
            className="fixed top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[90vh] max-w-[94vw] flex-col items-center gap-3 rounded-lg bg-white p-3 shadow-2xl sm:p-4"
          >
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              className="max-h-[78vh] w-auto max-w-full object-contain"
            />
            <p className="text-center text-sm font-medium text-neutral-800">
              {selectedPhoto.caption}
            </p>
          </div>
        </div>
      )}
    </PublicLayout>
  );
}