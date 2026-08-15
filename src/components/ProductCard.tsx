"use client";

import Image from "next/image";
import type { Product, ProductBadge } from "@/types";
import { formatPrice } from "@/utils/format";
import { getCategoryName } from "@/utils/categories";
import { useCart } from "@/hooks/useCart";
import { CartIcon } from "@/components/ui/icons";

const badgeStyles: Record<ProductBadge, string> = {
  novo: "bg-brand-100 text-brand-800",
  promocao: "bg-accent-100 text-accent-700",
  "mais-vendido": "bg-amber-100 text-amber-800",
};

const badgeLabels: Record<ProductBadge, string> = {
  novo: "Novo",
  promocao: "Em promoção",
  "mais-vendido": "Mais vendido",
};

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const hasPromo = typeof product.promoPrice === "number";

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      <div className="relative h-52 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          width={700}
          height={500}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge ? (
          <span
            className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${badgeStyles[product.badge]}`}
          >
            {badgeLabels[product.badge]}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
          {getCategoryName(product.category)}
        </p>
        <h3 className="mt-1.5 font-display text-lg font-bold text-brand-950">
          {product.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-500">
          {product.description}
        </p>

        <div className="mt-4 flex items-baseline gap-2">
          <span
            className={`font-display text-2xl font-bold ${
              hasPromo ? "text-accent-600" : "text-brand-950"
            }`}
          >
            {formatPrice(hasPromo ? product.promoPrice! : product.price)}
          </span>
          {hasPromo ? (
            <span className="text-sm text-ink-400 line-through">
              {formatPrice(product.price)}
            </span>
          ) : null}
        </div>

        <div className="mt-5 flex-1" />
        <button
          type="button"
          onClick={() => addItem(product)}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-brand-700/70 text-sm font-semibold text-brand-800 transition-colors hover:bg-brand-700 hover:text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
          aria-label={`Adicionar ${product.name} ao carrinho`}
        >
          <CartIcon className="h-4 w-4" />
          Adicionar ao carrinho
        </button>
      </div>
    </article>
  );
}
