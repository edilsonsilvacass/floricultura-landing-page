import Image from "next/image";

const stats = [
  { value: "+10", label: "anos de experiência" },
  { value: "+5.000", label: "clientes satisfeitos" },
  { value: "+100", label: "espécies disponíveis" },
  { value: "24h", label: "entrega rápida" },
];

export function About() {
  return (
    <section id="sobre" aria-label="Sobre nós" className="scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative order-2 lg:order-1">
          <div className="relative overflow-hidden rounded-[2.5rem] shadow-lift">
            <Image
              src="https://images.unsplash.com/photo-1457089328109-e5d9bd499191?auto=format&fit=crop&w=900&q=80"
              alt="Florista cuidando de arranjo floral em uma floricultura"
              width={900}
              height={1100}
              className="h-[420px] w-full object-cover sm:h-[520px]"
            />
          </div>
          <div className="absolute -bottom-6 -right-2 rounded-3xl bg-white p-5 shadow-lift sm:-right-6">
            <p className="font-display text-3xl font-bold text-accent-600">+10</p>
            <p className="mt-0.5 text-sm font-medium text-ink-600">
              anos cuidando
              <br />
              de flores
            </p>
          </div>
        </div>

        <div className="order-1 text-center lg:order-2 lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-700">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-400" />
            Sobre nós
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-brand-950 sm:text-4xl">
            Cultivamos beleza para{" "}
            <span className="text-accent-500 italic">transformar</span> espaços
            e momentos.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-500">
            Há mais de uma década, a Flora Jardim trabalha com flores frescas,
            plantas e produtos de jardinagem selecionados com muito cuidado.
            Acreditamos que cada vaso, cada buquê e cada kit têm o poder de
            trazer mais vida e aconchego para o dia a dia.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:grid-cols-2">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-2xl font-bold text-brand-700">
                  {stat.value}
                </dd>
                <dd className="mt-1 text-sm text-ink-500">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
