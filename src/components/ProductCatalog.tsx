"use client";

import { useMemo, useState } from "react";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { ProductGrid } from "@/components/ProductGrid";
import type { CategorySlug } from "@/types";

type FilterValue = "all" | CategorySlug;

const filterOptions: { value: FilterValue; label: string; emoji: string }[] = [
  { value: "all", label: "Todos", emoji: "✨" },
  ...categories.map((category) => ({
    value: category.id as FilterValue,
    label: category.name,
    emoji: category.emoji,
  })),
];

export function ProductCatalog() {
  const [active, setActive] = useState<FilterValue>("all");

  const filtered = useMemo(
    () =>
      active === "all"
        ? products
        : products.filter((product) => product.category === active),
    [active],
  );

  return (
    <div>
      <div
        role="group"
        aria-label="Filtrar produtos por categoria"
        className="flex flex-wrap justify-center gap-2.5"
      >
        {filterOptions.map((option) => {
          const isActive = option.value === active;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setActive(option.value)}
              aria-pressed={isActive}
              className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors ${
                isActive
                  ? "bg-brand-700 text-white shadow-soft"
                  : "bg-white text-ink-700 hover:bg-brand-100"
              }`}
            >
              <span aria-hidden="true">{option.emoji}</span>
              {option.label}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-center text-sm text-ink-500" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "produto" : "produtos"}
        {active !== "all" ? " em " + getCategoryName(active) : ""}
      </p>

      <div className="mt-8">
        <ProductGrid products={filtered} />
      </div>
    </div>
  );
}

function getCategoryName(slug: CategorySlug): string {
  return categories.find((category) => category.id === slug)?.name ?? slug;
}
