import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Search } from "lucide-react";
import { PageHero, PublicLayout } from "@/components/site/PublicLayout";
import { ProductCard } from "@/components/site/ProductCard";
import { Input } from "@/components/ui/input";
import { listPublicProducts } from "@/lib/catalog.functions";
import { productCategories, site } from "@/config/site";

const catalogQuery = queryOptions({
  queryKey: ["public-products"],
  queryFn: () => listPublicProducts(),
});

const title = `Products | ${site.shortName} — TMT Bars, Cement, Plumbing & Electrical`;
const description =
  "Browse our hardware catalogue: iron and steel, building materials, plumbing, electrical goods and home hardware. Enquire for current rates.";

export const Route = createFileRoute("/products")({
  validateSearch: (search: Record<string, unknown>) => ({
    category: typeof search["category"] === "string" ? (search["category"] as string) : undefined,
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(catalogQuery),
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
  component: ProductsPage,
});

function ProductsPage() {
  const { data: products } = useSuspenseQuery(catalogQuery);
  const { category } = Route.useSearch();
  const [query, setQuery] = useState("");

  const term = query.trim().toLowerCase();
  const filtered = products.filter((p) => {
    const matchesCategory = !category || p.category === category;
    const matchesTerm =
      !term ||
      p.name.toLowerCase().includes(term) ||
      p.specifications.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term);
    return matchesCategory && matchesTerm;
  });

  return (
    <PublicLayout>
      <style>{`
        img[alt="CPVC Fittings & Accessories"],
        img[alt="Tractor Sparc"],
        img[alt="UltraTech Cement"],
        img[alt="Roff Tile Adhesive"],
        img[alt="Birla White Cement"] {
          object-fit: contain !important;
          background-color: #ffffff !important;
          padding: 0.75rem !important;
        }
      `}</style>
      <PageHero
        eyebrow="Catalogue"
        title="Our Products"
        subtitle="Stocked in depth across five departments. Prices vary daily with the steel market — send an enquiry for today's rate."
      />

      <div className="container-page py-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <Link
              to="/products"
              search={{ category: undefined }}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                !category
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:bg-secondary"
              }`}
            >
              All
            </Link>
            {productCategories.map((c) => (
              <Link
                key={c}
                to="/products"
                search={{ category: c }}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  category === c
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:bg-secondary"
                }`}
              >
                {c}
              </Link>
            ))}
          </div>
          <div className="relative w-full lg:max-w-xs">
            <Search
              className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products"
              aria-label="Search products"
              className="pl-9"
            />
          </div>
        </div>

        <p className="mt-6 text-sm text-muted-foreground">
          Showing {filtered.length} product{filtered.length === 1 ? "" : "s"}
          {category ? ` in ${category}` : ""}
        </p>

        {filtered.length === 0 ? (
          <p className="mt-10 rounded-lg border border-dashed border-border p-10 text-center text-muted-foreground">
            Nothing matched that search. Call us — we can usually source it.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </PublicLayout>
  );
}