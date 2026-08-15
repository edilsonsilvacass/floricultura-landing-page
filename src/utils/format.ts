import type { Product } from "@/types";

export function formatPrice(valueInCents: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valueInCents / 100);
}

export function getProductPrice(product: Product): number {
  return product.promoPrice ?? product.price;
}
