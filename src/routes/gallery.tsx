import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { X } from "lucide-react";
import { PageHero, PublicLayout } from "@/components/site/PublicLayout";
import deliveryImage from "@/assets/gallery-delivery.webp";
import turboImg from "@/assets/turbo.webp";
import indusImg from "@/assets/indus.webp";
import paintStoreImg from "@/assets/paint-store.webp";
import tmtImg from "@/assets/tmt.webp";
import awards1Img from "@/assets/awards (1).webp";
import awards2Img from "@/assets/awards (2).webp";
import awards3Img from "@/assets/awards (3).webp";
import awards4Img from "@/assets/awards (4).webp";
import awards5Img from "@/assets/awards (5).webp";
import awards6Img from "@/assets/awards (6).webp";
import awards7Img from "@/assets/awards (7).webp";
import awards8Img from "@/assets/awards (8).webp";
import awards9Img from "@/assets/awards (9).webp";
import awards10Img from "@/assets/awards (10).webp";
import awards11Img from "@/assets/awards (11).webp";
import awardFrame1Img from "@/assets/award-frames (1).webp";
import awardFrame2Img from "@/assets/award-frames (2).webp";
import awardFrame3Img from "@/assets/award-frames (3).webp";
import awardFrame4Img from "@/assets/award-frames (4).webp";
import { site } from "@/config/site";

const title = `Gallery | ${site.shortName} — Our Store, Warehouse & Deliveries`;
const description =
  "Photos of our awards, hardware store, steel yard, warehouse stock and site deliveries.";

export const Route = createFileRoute("/gallery")({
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
  component: GalleryPage,
});

const awards = [
  { src: awards1Img, alt: "Turbo Steel Brand Champion Award", caption: "Turbo Steel — Brand Champion" },
  { src: awards2Img, alt: "UltraTech Cement Excellence in Business Performance Award", caption: "UltraTech Cement — Excellence Award" },
  { src: awards3Img, alt: "UltraTech Gold Trophy Award", caption: "Gold Trophy Recognition" },
  { src: awards4Img, alt: "Silver Trophy Award", caption: "Silver Trophy Recognition" },
  { src: awards5Img, alt: "Silver Partner Award — Sreenidhi Traders", caption: "Silver Award" },
  { src: awards6Img, alt: "Ashirvad Dealer Award Trophy", caption: "Ashirvad Award" },
  { src: awards7Img, alt: "Bronze Elite Award — Sreenidhi Traders", caption: "Bronze Elite Award" },
  { src: awards8Img, alt: "Ashirvad Appreciation Plaque", caption: "Ashirvad Plaque" },
  { src: awards9Img, alt: "Gold Globe Trophy Award", caption: "Excellence Trophy" },
  { src: awards10Img, alt: "UltraTech Cement 1st Highest Sales Award", caption: "UltraTech Cement — 1st Highest Sales" },
  { src: awards11Img, alt: "Best Stall Award", caption: "Best Stall Award" },
  { src: awardFrame1Img, alt: "Sambhrama 2017 award presentation frame", caption: "Sambhrama 2017" },
  { src: awardFrame2Img, alt: "Award ceremony recognition frame", caption: "Award Ceremony" },
  { src: awardFrame3Img, alt: "Silver Plus recognition frame", caption: "Silver Plus Award" },
  { src: awardFrame4Img, alt: "Turbo Steel award presentation frame", caption: "Turbo Steel Recognition" },
];

const images = [
  { src: deliveryImage, alt: "Materials being loaded for site delivery", caption: "Site deliveries" },
  { src: turboImg, alt: "Turbo TMT steel bars", caption: "Turbo TMT" },
  { src: paintStoreImg, alt: "Paint store display", caption: "Paint store" },
  { src: indusImg, alt: "Indus TMT steel bars", caption: "Indus TMT" },
  { src: tmtImg, alt: "TMT steel bars stock", caption: "TMT bars" },
];

type GalleryImage = (typeof images)[number];

function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  useEffect(() => {
    if (!selectedImage) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  return (
    <PublicLayout>
      <PageHero
        eyebrow="Have a look"
        title="Gallery"
        subtitle="The awards we have earned along with our store, godown and delivery fleet."
      />

      <section className="container-page py-14">
        <div className="mb-8">
          <p className="eyebrow text-accent">Milestones</p>
          <h2 className="mt-1 font-display text-2xl font-bold uppercase sm:text-3xl">
            Awards & Recognition
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {awards.map((award) => (
            <figure
              key={award.caption}
              className="card-elevated group overflow-hidden rounded-lg border border-border bg-card"
            >
              <button
                type="button"
                onClick={() => setSelectedImage(award)}
                aria-label={`View full image: ${award.caption}`}
                className="block w-full cursor-zoom-in overflow-hidden bg-white p-3 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <img
                  src={award.src}
                  alt={award.alt}
                  loading="lazy"
                  className="mx-auto h-64 w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </button>
              <figcaption className="px-4 py-3 text-sm font-medium">{award.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-secondary/40 py-14">
        <div className="container-page">
          <div className="mb-8">
            <p className="eyebrow text-accent">Store & Yard</p>
            <h2 className="mt-1 font-display text-2xl font-bold uppercase sm:text-3xl">
              Inside Our Store
            </h2>
          </div>
          <div className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
            {images.map((image) => (
              <figure
                key={image.caption}
                className="card-elevated group break-inside-avoid overflow-hidden rounded-lg border border-border bg-card"
              >
                <button
                  type="button"
                  onClick={() => setSelectedImage(image)}
                  aria-label={`View full image: ${image.caption}`}
                  className="block w-full cursor-zoom-in overflow-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
                <figcaption className="px-4 py-3 text-sm font-medium">{image.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.caption}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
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
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-h-[78vh] w-auto max-w-full object-contain"
            />
            <p className="text-center text-sm font-medium text-neutral-800">
              {selectedImage.caption}
            </p>
          </div>
        </div>
      )}
    </PublicLayout>
  );
}