import { categories } from "@/data/categories";
import { CategoryCard } from "@/components/CategoryCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Categories() {
  return (
    <section id="categorias" aria-label="Categorias de produtos" className="scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Categorias"
          title={<>Encontre o que seu espaço precisa</>}
          subtitle="De flores frescas a kits de jardinagem, tudo em um só lugar para você cultivar beleza em casa."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
