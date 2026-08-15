import { categories } from "@/data/categories";
import type { CategorySlug } from "@/types";

export function getCategoryName(slug: CategorySlug): string {
  return categories.find((category) => category.id === slug)?.name ?? slug;
}
