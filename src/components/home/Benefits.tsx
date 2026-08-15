import type { SVGProps } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  BoxIcon,
  HeartIcon,
  LeafIcon,
  ShieldIcon,
  TruckIcon,
} from "@/components/ui/icons";

type IconComponent = (props: SVGProps<SVGSVGElement>) => React.ReactElement;

const benefits: {
  title: string;
  description: string;
  Icon: IconComponent;
}[] = [
  {
    title: "Entrega rápida",
    description: "Receba suas flores fresquinhas em até 24h.",
    Icon: TruckIcon,
  },
  {
    title: "Produtos selecionados",
    description: "Cada item passa por uma curadoria especial.",
    Icon: LeafIcon,
  },
  {
    title: "Cuidado com cada planta",
    description: "Manuseio delicado do cultivo à sua casa.",
    Icon: HeartIcon,
  },
  {
    title: "Compra segura",
    description: "Pagamento protegido e dados confidenciais.",
    Icon: ShieldIcon,
  },
  {
    title: "Embalagem cuidadosa",
    description: "Tudo chega inteiro, bonito e bem protegido.",
    Icon: BoxIcon,
  },
];

export function Benefits() {
  return (
    <section
      aria-label="Benefícios"
      className="border-y border-ink-100 bg-white py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Por que a Flora Jardim"
          title={<>Feito com carinho, do começo ao fim</>}
        />

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {benefits.map(({ title, description, Icon }) => (
            <li
              key={title}
              className="flex flex-col items-center rounded-3xl bg-cream-100 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                <Icon className="h-7 w-7" />
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-brand-950">
                {title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
