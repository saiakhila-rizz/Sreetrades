import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { productImageSrc } from "@/lib/product-image";
import { formatProductLabel, type PublicProduct } from "@/lib/catalog.functions";
import { InquiryDialog } from "./InquiryDialog";

export function ProductCard({ product }: { product: PublicProduct }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const fullLabel = formatProductLabel(product);
  const imageSrc = productImageSrc(product.image_url, product.category, product.id);

  useEffect(() => {
    if (!lightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen]);

  return (
    <>
      <article className="card-elevated flex flex-col overflow-hidden rounded-lg border border-border bg-card">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`View full image of ${fullLabel}`}
          className="group relative block aspect-4/3 w-full shrink-0 cursor-zoom-in touch-manipulation overflow-hidden bg-white focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <img
            src={imageSrc}
            alt={fullLabel}
            loading="eager"
            decoding="async"
            className="absolute inset-0 h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
          />
        </button>

        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="min-w-0 space-y-0.5">
            {product.brand && (
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                {product.brand}
              </p>
            )}
            <h3 className="text-lg leading-tight font-semibold">{product.name}</h3>
          </div>
          <p className="text-xs tracking-wide text-muted-foreground uppercase">{product.category}</p>
          {product.description && (
            <p className="text-sm text-muted-foreground">{product.description}</p>
          )}
          {product.specifications && (
            <p className="rounded-md bg-secondary px-3 py-2 text-xs text-secondary-foreground">
              {product.specifications}
            </p>
          )}
          <div className="mt-auto pt-2">
            <InquiryDialog
              defaultProduct={fullLabel}
              trigger={
                <Button className="w-full" variant="default">
                  Enquire / Get Price
                </Button>
              }
            />
          </div>
        </div>
      </article>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={fullLabel}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close full image"
            className="fixed top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[90dvh] max-w-[94dvw] flex-col items-center gap-3 rounded-lg bg-white p-3 shadow-2xl sm:p-4"
          >
            <img
              src={imageSrc}
              alt={fullLabel}
              className="max-h-[78dvh] w-auto max-w-full object-contain"
            />
            <p className="text-center text-sm font-medium text-neutral-800">{fullLabel}</p>
          </div>
        </div>
      )}
    </>
  );
}