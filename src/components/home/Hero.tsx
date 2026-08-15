import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { StarIcon, TruckIcon } from "@/components/ui/icons";

export function Hero() {
  return (
    <section
      id="inicio"
      aria-label="Destaque"
      className="relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-200/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-40 h-80 w-80 rounded-full bg-accent-200/40 blur-3xl"
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-28">
        <div className="relative z-10 text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-700">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-400" />
            Feito com amor pela natureza
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] text-brand-950 sm:text-5xl lg:text-6xl">
            Flores que{" "}
            <span className="text-accent-500 italic">transformam</span>{" "}
            momentos.
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink-500 lg:mx-0">
            Encontre flores, plantas e produtos para deixar seus ambientes mais
            bonitos e cheios de vida.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button href="#produtos" size="lg" fullWidth className="sm:w-auto">
              Comprar agora
            </Button>
            <Button href="#categorias" variant="outline" size="lg" fullWidth className="sm:w-auto">
              Explorar produtos
            </Button>
          </div>

          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-6 lg:justify-start">
            <div className="flex items-center gap-2">
              <div className="flex" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon
                    key={i}
                    className="h-4 w-4 text-amber-400 [&>path]:fill-current"
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-ink-700">
                5.0 de avaliações
              </span>
            </div>
            <span className="hidden h-4 w-px bg-ink-200 sm:block" />
            <p className="text-sm text-ink-500">
              +5.000 clientes felizes
            </p>
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-lg lg:max-w-none">
          <div className="relative overflow-hidden rounded-[2.5rem] shadow-lift">
            <Image
              src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=80"
              alt="Buquê de flores coloridas sobre superfície clara"
              width={1000}
              height={1200}
              priority
              className="h-[420px] w-full object-cover sm:h-[520px] lg:h-[560px]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-brand-950/30 via-transparent to-transparent"
            />
          </div>

          <div className="absolute -bottom-5 left-1/2 flex w-max -translate-x-1/2 items-center gap-3 rounded-2xl bg-white/95 px-5 py-3 shadow-lift backdrop-blur sm:left-auto sm:-left-6 sm:translate-x-0">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-100 text-brand-700">
              <TruckIcon className="h-6 w-6" />
            </span>
            <div>
              <p className="text-sm font-bold text-brand-950">Entrega rápida</p>
              <p className="text-xs text-ink-500">Chega em até 24h</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
