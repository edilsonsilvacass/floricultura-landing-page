"use client";

import Image from "next/image";
import type { CartItem } from "@/types";
import { formatPrice, getProductPrice } from "@/utils/format";
import { CloseIcon } from "@/components/ui/icons";

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

export function CartItemRow({
  item,
  onUpdateQuantity,
  onRemove,
}: CartItemRowProps) {
  const { product, quantity } = item;
  const unitPrice = getProductPrice(product);

  return (
    <li className="flex gap-4 py-4">
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl">
        <Image
          src={product.image}
          alt={product.name}
          width={160}
          height={160}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-brand-950">{product.name}</h3>
            <p className="mt-0.5 text-xs text-ink-500">
              {formatPrice(unitPrice)} cada
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRemove(product.id)}
            aria-label={`Remover ${product.name} do carrinho`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-400 transition-colors hover:bg-accent-100 hover:text-accent-700"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <div className="inline-flex items-center rounded-full border border-ink-200">
            <button
              type="button"
              onClick={() => onUpdateQuantity(product.id, quantity - 1)}
              aria-label={`Diminuir quantidade de ${product.name}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-lg text-ink-600 transition-colors hover:bg-brand-100"
            >
              −
            </button>
            <span
              className="w-8 text-center text-sm font-semibold text-brand-950"
              aria-label={`Quantidade: ${quantity}`}
            >
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(product.id, quantity + 1)}
              aria-label={`Aumentar quantidade de ${product.name}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-lg text-ink-600 transition-colors hover:bg-brand-100"
            >
              +
            </button>
          </div>
          <p className="font-display text-base font-bold text-brand-950">
            {formatPrice(unitPrice * quantity)}
          </p>
        </div>
      </div>
    </li>
  );
}
