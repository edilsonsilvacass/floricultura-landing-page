import { products } from "@/data/products";
import { ProductGrid } from "@/components/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Products() {
  return (
    <section
      id="produtos"
      aria-label="Produtos em destaque"
      className="scroll-mt-24 bg-cream-100 py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Produtos"
          title={<>Destaques da nossa estufa</>}
          subtitle="Flores, plantas e tudo o que você precisa para cultivar e transformar o seu espaço."
        />

        <div className="mt-12">
          <ProductGrid products={products} />
        </div>
      </div>
    </section>
  );
}
