import ironSteel from "@/assets/cat-iron-steel.jpg";
import plumbing from "@/assets/cat-plumbing.jpg";
import electrical from "@/assets/cat-electrical.webp";
import sanitaryware from "@/assets/cat-taps-showers.webp";
import paintings from "@/assets/cat-paintings.webp";
import ultratechCement from "@/assets/ultratech-cement.jpg";
import roffTile from "@/assets/roff-tile.webp";
import birlaWhiteCement from "@/assets/birla-white-cement.jpg";
import concreteCoverBlock from "@/assets/Concrete_Cover_Block.jpg";

export const categoryImages: Record<string, string> = {
  // 1–10 in display order
  Cement: ultratechCement,
  "Iron & Steel": ironSteel,
  "Paints & Coatings": paintings,
  Plumbing: plumbing,
  Electricals: electrical,
  "Sanitaryware & Faucets": sanitaryware,
  "Tile Adhesives": roffTile,
  Waterproofing: paintings,
  "White Cement": birlaWhiteCement,
  "Building Materials": concreteCoverBlock,

  // Legacy / alias fallbacks
  "Steel & Rods": ironSteel,
  "Structural Hardware": ironSteel,
  "Cement & Masonry": ultratechCement,
  Electrical: electrical,
  Paintings: paintings,
  Paints: paintings,
};

const containImageIds = new Set<string>([
  "cpvc-fittings-items",
  "tractor-sparc-cpvc",
  "ultratech-cement",
  "roff-tile-adhesive",
  "birla-white-cement",
]);

export function isContainImage(productId: string) {
  return containImageIds.has(productId);
}

import { STATIC_PRODUCTS } from "@/lib/static-products";

const productImagesById: Record<string, string> = Object.fromEntries(
  STATIC_PRODUCTS.flatMap((product) => (product.image_url ? [[product.id, product.image_url]] : [])),
);

/** Returns a bundled asset URL or static image path for offline/static builds. */
export function productImageSrc(imageUrl: string | null, category: string, productId?: string) {
  if (productId && productImagesById[productId]) {
    return productImagesById[productId];
  }
  if (imageUrl) {
    if (
      imageUrl.startsWith("/") ||
      imageUrl.startsWith("./") ||
      imageUrl.startsWith("../") ||
      imageUrl.startsWith("http://") ||
      imageUrl.startsWith("https://") ||
      imageUrl.startsWith("data:") ||
      imageUrl.startsWith("blob:")
    ) {
      return imageUrl;
    }
  }
  return categoryImages[category] ?? ironSteel;
}