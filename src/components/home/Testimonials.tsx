import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StarIcon } from "@/components/ui/icons";

export function Testimonials() {
  return (
    <section
      aria-label="Depoimentos de clientes"
      className="bg-cream-100 py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Depoimentos"
          title={<>Quem ama também recomenda</>}
          subtitle="Histórias reais de quem já levou um pedacinho da nossa estufa para casa."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.id}
              className="flex flex-col rounded-3xl bg-white p-7 shadow-soft"
            >
              <div
                className="flex gap-1 text-amber-400"
                aria-label={`${testimonial.rating} de 5 estrelas`}
              >
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <StarIcon
                    key={i}
                    aria-hidden="true"
                    className="h-5 w-5 [&>path]:fill-current"
                  />
                ))}
              </div>

              <blockquote className="mt-4 flex-1">
                <p className="text-base leading-relaxed text-ink-700">
                  “{testimonial.text}”
                </p>
              </blockquote>

              <figcaption className="mt-6 border-t border-ink-100 pt-5">
                <p className="font-display text-base font-bold text-brand-950">
                  {testimonial.name}
                </p>
                <p className="mt-0.5 text-sm text-ink-500">
                  {testimonial.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
