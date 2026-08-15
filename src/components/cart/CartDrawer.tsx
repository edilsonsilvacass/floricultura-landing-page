"use client";

import { useEffect, useRef } from "react";
import { useCart } from "@/hooks/useCart";
import { CartItemRow } from "@/components/cart/CartItemRow";
import { Button } from "@/components/ui/Button";
import { CartIcon, CloseIcon, FlowerIcon } from "@/components/ui/icons";
import { formatPrice } from "@/utils/format";

export function CartDrawer() {
  const {
    items,
    isOpen,
    count,
    subtotal,
    closeCart,
    removeItem,
    updateQuantity,
  } = useCart();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeCart();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Carrinho de compras">
      <div
        className="absolute inset-0 bg-brand-950/40 backdrop-blur-sm"
        onClick={closeCart}
        aria-hidden="true"
      />

      <aside
        ref={panelRef}
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream-50 shadow-lift"
      >
        <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-brand-950">
            <CartIcon className="h-5 w-5 text-brand-600" />
            Seu carrinho
            <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
              {count} {count === 1 ? "item" : "itens"}
            </span>
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeCart}
            aria-label="Fechar carrinho"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-500 transition-colors hover:bg-ink-100"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-brand-100 text-brand-400">
              <FlowerIcon className="h-10 w-10" />
            </span>
            <h3 className="font-display text-lg font-bold text-brand-950">
              Seu carrinho está vazio
            </h3>
            <p className="text-sm text-ink-500">
              Explore nossos produtos e escolha algo especial para levar.
            </p>
            <Button variant="primary" onClick={closeCart} className="mt-2">
              Explorar produtos
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-ink-100 overflow-y-auto px-5">
              {items.map((item) => (
                <CartItemRow
                  key={item.product.id}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeItem}
                />
              ))}
            </ul>

            <div className="border-t border-ink-100 bg-white px-5 py-5">
              <div className="flex items-center justify-between text-sm text-ink-600">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="mt-1 flex items-center justify-between">
                <span className="font-display text-base font-bold text-brand-950">
                  Total
                </span>
                <span className="font-display text-2xl font-bold text-brand-950">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <Button
                variant="accent"
                size="lg"
                fullWidth
                className="mt-4"
                aria-label="Finalizar compra"
              >
                Finalizar compra
              </Button>
              <p className="mt-3 text-center text-xs text-ink-400">
                Entrega rápida e embalagem cuidadosa em todos os pedidos.
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
