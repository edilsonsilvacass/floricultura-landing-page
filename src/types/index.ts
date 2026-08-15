export type CategorySlug =
  | "flores"
  | "buques"
  | "plantas"
  | "vasos"
  | "terra"
  | "jardinagem";

export interface Category {
  id: CategorySlug;
  name: string;
  emoji: string;
  description: string;
  image: string;
}

export type ProductBadge = "novo" | "promocao" | "mais-vendido";

export interface Product {
  id: string;
  name: string;
  category: CategorySlug;
  description: string;
  price: number;
  promoPrice?: number;
  image: string;
  badge?: ProductBadge;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
}
