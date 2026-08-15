import {
  FacebookIcon,
  FlowerIcon,
  InstagramIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

const quickLinks = [
  { href: "#inicio", label: "Início" },
  { href: "#produtos", label: "Produtos" },
  { href: "#categorias", label: "Categorias" },
  { href: "#sobre", label: "Sobre nós" },
  { href: "#contato", label: "Contato" },
];

const categoryLinks = [
  "Flores",
  "Buquês",
  "Plantas",
  "Vasos",
  "Terra e adubos",
  "Jardinagem",
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    Icon: InstagramIcon,
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    Icon: FacebookIcon,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/551140028922",
    Icon: WhatsAppIcon,
  },
];

export function Footer() {
  return (
    <footer id="contato" className="bg-brand-950 text-brand-100">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#inicio" className="flex items-center gap-2 font-display text-2xl font-bold text-white">
              <FlowerIcon className="h-8 w-8 text-brand-300" />
              Flora Jardim
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-200">
              Cultivamos beleza para transformar espaços e momentos. Flores,
              plantas e produtos selecionados para a sua casa.
            </p>
          </div>

          <nav aria-label="Links rápidos">
            <h2 className="font-display text-base font-bold text-white">
              Links rápidos
            </h2>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-brand-200 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Categorias">
            <h2 className="font-display text-base font-bold text-white">
              Categorias
            </h2>
            <ul className="mt-4 space-y-2.5">
              {categoryLinks.map((category) => (
                <li key={category}>
                  <a
                    href="#categorias"
                    className="text-sm text-brand-200 transition-colors hover:text-white"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-base font-bold text-white">
              Contato
            </h2>
            <address className="mt-4 space-y-2.5 text-sm not-italic text-brand-200">
              <p>Rua das Flores, 123 — Centro</p>
              <p>São Paulo — SP</p>
              <p>(11) 4002-8922</p>
              <p>contato@florajardim.com.br</p>
            </address>

            <ul className="mt-5 flex items-center gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-900 text-brand-200 transition-colors hover:bg-brand-700 hover:text-white"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-brand-800 pt-6 sm:flex-row">
          <p className="text-sm text-brand-300">
            © {new Date().getFullYear()} Flora Jardim. Todos os direitos
            reservados.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <a href="#politica" className="text-brand-300 transition-colors hover:text-white">
              Política de privacidade
            </a>
            <a href="#termos" className="text-brand-300 transition-colors hover:text-white">
              Termos de uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
