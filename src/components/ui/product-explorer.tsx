"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/ui/product-card";
import { categories, products } from "@/content/products";
import type { CategorySlug, Product } from "@/lib/types";

type CategoryFilter = CategorySlug | "all";
type HpFilter = "all" | "under-60" | "60-120" | "120-220" | "220-plus";
type SortOrder = "featured" | "hp-asc" | "hp-desc" | "name";

const hpFilters: { id: HpFilter; label: string; min?: number; max?: number }[] = [
  { id: "all", label: "All HP" },
  { id: "under-60", label: "< 60 HP", min: 0, max: 60 },
  { id: "60-120", label: "60–120 HP", min: 60, max: 120 },
  { id: "120-220", label: "120–220 HP", min: 120, max: 220 },
  { id: "220-plus", label: "220+ HP", min: 220 },
];

function matchesHp(product: Product, filter: HpFilter): boolean {
  if (filter === "all") return true;
  if (product.hp === undefined) return false;
  const selected = hpFilters.find((item) => item.id === filter);
  if (!selected) return true;
  if (selected.min !== undefined && product.hp < selected.min) return false;
  if (selected.max !== undefined && product.hp >= selected.max) return false;
  return true;
}

function sortProducts(list: Product[], order: SortOrder): Product[] {
  const sorted = [...list];
  if (order === "hp-asc" || order === "hp-desc") {
    const direction = order === "hp-asc" ? 1 : -1;
    sorted.sort((a, b) => {
      if (a.hp === undefined && b.hp === undefined) return a.name.localeCompare(b.name);
      if (a.hp === undefined) return 1;
      if (b.hp === undefined) return -1;
      return (a.hp - b.hp) * direction;
    });
    return sorted;
  }
  if (order === "name") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }
  sorted.sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return 0;
  });
  return sorted;
}

export function ProductExplorer({
  initialCategory,
  showCategoryFilter = true,
}: {
  initialCategory?: CategorySlug;
  showCategoryFilter?: boolean;
}) {
  const [category, setCategory] = useState<CategoryFilter>(
    initialCategory ?? "all",
  );
  const [hp, setHp] = useState<HpFilter>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortOrder>("featured");

  const hpRelevant =
    category === "all" ||
    category === "tractors" ||
    category === "harvesters" ||
    category === "walking-tractors" ||
    category === "diesel-engines";

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const result = products.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      if (hpRelevant && !matchesHp(product, hp)) return false;
      if (!needle) return true;
      const categoryName =
        categories.find((item) => item.slug === product.category)?.name ?? "";
      return [
        product.name,
        product.model,
        product.tagline,
        product.description,
        categoryName,
        ...product.applications,
      ]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
    return sortProducts(result, sort);
  }, [category, hp, hpRelevant, query, sort]);

  const reset = () => {
    setCategory(initialCategory ?? "all");
    setHp("all");
    setQuery("");
    setSort("featured");
  };

  return (
    <div>
      <div className="border-y border-line bg-panel/40">
        <div className="shell py-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative min-w-0 flex-1 sm:max-w-xs">
                <Search
                  size={15}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-faint"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search model, application…"
                  className="field min-h-10 w-full pl-9 text-sm"
                  aria-label="Search machines"
                />
              </div>
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={14} className="hidden text-faint sm:block" />
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value as SortOrder)}
                  className="field min-h-10 w-auto text-xs"
                  aria-label="Sort machines"
                >
                  <option value="featured">Featured first</option>
                  <option value="hp-asc">Power: low to high</option>
                  <option value="hp-desc">Power: high to low</option>
                  <option value="name">Name A–Z</option>
                </select>
              </div>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
              {filtered.length} {filtered.length === 1 ? "machine" : "machines"}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {showCategoryFilter && (
              <>
                <button
                  type="button"
                  onClick={() => setCategory("all")}
                  className="chip"
                  data-active={category === "all" ? "true" : "false"}
                  aria-pressed={category === "all"}
                >
                  All machines
                </button>
                {categories.map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => setCategory(item.slug)}
                    className="chip"
                    data-active={category === item.slug ? "true" : "false"}
                    aria-pressed={category === item.slug}
                  >
                    {item.shortName}
                  </button>
                ))}
                <span className="mx-1 hidden h-4 w-px bg-line sm:block" />
              </>
            )}
            {hpRelevant &&
              hpFilters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setHp(item.id)}
                  className="chip"
                  data-active={hp === item.id ? "true" : "false"}
                  aria-pressed={hp === item.id}
                >
                  {item.label}
                </button>
              ))}
          </div>
        </div>
      </div>

      <div className="shell py-10 lg:py-14">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-start gap-4 border border-line bg-panel p-8">
            <p className="text-lg text-ink">No machines match those filters.</p>
            <p className="max-w-lg text-sm leading-relaxed text-muted">
              Try a wider power range or a different category. If you need a
              model that is not listed, send the requirement and we will check
              availability.
            </p>
            <button type="button" onClick={reset} className="btn btn-secondary btn-small">
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
