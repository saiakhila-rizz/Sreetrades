import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { PageHero, PublicLayout } from "@/components/site/PublicLayout";
import { ProductCard } from "@/components/site/ProductCard";
import { Input } from "@/components/ui/input";
import { listPublicProducts } from "@/lib/catalog.functions";
import { productCategories, site } from "@/config/site";

const PAGE_SIZE = 18;

const catalogQuery = queryOptions({
  queryKey: ["public-products"],
  queryFn: () => listPublicProducts(),
});

const title = `Products | ${site.shortName} — TMT Bars, Cement, Plumbing & Electrical`;
const description =
  "Browse our hardware catalogue: iron and steel, building materials, plumbing, electrical goods and home hardware. Enquire for current rates.";

export const Route = createFileRoute("/products")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { category?: string | undefined; q?: string | undefined } => ({
    category: typeof search["category"] === "string" ? (search["category"] as string) : undefined,
    q: typeof search["q"] === "string" && search["q"] ? (search["q"] as string) : undefined,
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
  const { category, q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [page, setPage] = useState(1);
  const gridTopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPage(1);
  }, [category, q]);

  const query = q ?? "";
  const term = query.trim().toLowerCase();
  const filtered = products.filter((p) => {
    const matchesCategory = !category || p.category === category;
    const matchesTerm =
      !term ||
      p.name.toLowerCase().includes(term) ||
      (p.brand?.toLowerCase().includes(term) ?? false) ||
      p.specifications.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term);
    return matchesCategory && matchesTerm;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const startIdx = (currentPage - 1) * PAGE_SIZE;
  const visibleProducts = filtered.slice(startIdx, startIdx + PAGE_SIZE);

  function goToPage(nextPage: number) {
    setPage(nextPage);
    gridTopRef.current?.scrollIntoView({ behavior: "instant", block: "start" });
  }

  function handleQueryChange(nextValue: string) {
    void navigate({
      search: (prev) => ({
        ...prev,
        q: nextValue.trim() ? nextValue : undefined,
      }),
      replace: true,
    });
  }

  return (
    <PublicLayout>
      <PageHero
        eyebrow="Catalogue"
        title="Our Products"
        subtitle="Stocked in depth across five departments. Prices vary daily with the steel market — send an enquiry for today's rate."
      />

      <div ref={gridTopRef} className="container-page scroll-mt-20 py-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <Link
              to="/products"
              search={{ category: undefined, q }}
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
                search={{ category: c, q }}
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
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search products"
              aria-label="Search products"
              className="pl-9"
            />
          </div>
        </div>

        <p className="mt-6 text-sm text-muted-foreground">
          {filtered.length === 0
            ? "Showing 0 products"
            : `Showing ${startIdx + 1}–${startIdx + visibleProducts.length} of ${filtered.length} product${filtered.length === 1 ? "" : "s"}`}
          {category ? ` in ${category}` : ""}
        </p>

        {filtered.length === 0 ? (
          <p className="mt-10 rounded-lg border border-dashed border-border p-10 text-center text-muted-foreground">
            Nothing matched that search. Call us — we can usually source it.
          </p>
        ) : (
          <>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            {totalPages > 1 && (
              <nav
                aria-label="Product pages"
                className="mt-12 flex flex-wrap items-center justify-center gap-2"
              >
                <button
                  type="button"
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage <= 1}
                  className="inline-flex h-10 items-center gap-1 rounded-full border border-border bg-card px-4 text-sm font-medium transition-colors hover:bg-secondary disabled:pointer-events-none disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Prev</span>
                </button>

                {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNum) => {
                  const isActive = pageNum === currentPage;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => goToPage(pageNum)}
                      aria-current={isActive ? "page" : undefined}
                      className={`inline-flex h-10 min-w-10 items-center justify-center rounded-full border px-3 text-sm font-semibold transition-colors ${
                        isActive
                          ? "border-primary bg-primary text-primary-foreground shadow-sm"
                          : "border-border bg-card hover:bg-secondary"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage >= totalPages}
                  className="inline-flex h-10 items-center gap-1 rounded-full border border-border bg-card px-4 text-sm font-medium transition-colors hover:bg-secondary disabled:pointer-events-none disabled:opacity-40"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </PublicLayout>
  );
}
