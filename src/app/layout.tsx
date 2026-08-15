import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { CartProvider } from "@/context/CartProvider";
import { CartDrawer } from "@/components/cart/CartDrawer";
import "./globals.css";
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://florajardim.com.br"),
  title: {
    default: "Flora Jardim — Flores, Plantas e Jardinagem",
    template: "%s | Flora Jardim",
  },
  description:
    "Flores, plantas, vasos, terra e produtos para deixar sua casa mais bonita e cheia de vida.",
  keywords: [
    "floricultura",
    "flores",
    "buquês",
    "plantas",
    "vasos",
    "terra vegetal",
    "jardinagem",
    "adubos",
  ],
  openGraph: {
    title: "Flora Jardim — Flores, Plantas e Jardinagem",
    description:
      "Flores, plantas, vasos, terra e produtos para deixar sua casa mais bonita e cheia de vida.",
    type: "website",
    locale: "pt_BR",
    siteName: "Flora Jardim",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flora Jardim — Flores, Plantas e Jardinagem",
    description:
      "Flores, plantas, vasos, terra e produtos para deixar sua casa mais bonita e cheia de vida.",
  },
};

export const viewport: Viewport = {
  themeColor: "#22422c",
  width: "device-width",
  initialScale: 1,
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Flora Jardim",
  description:
    "Flores, plantas, vasos, terra e produtos para deixar sua casa mais bonita e cheia de vida.",
  url: "https://florajardim.com.br",
  telephone: "+55-11-4002-8922",
  email: "contato@florajardim.com.br",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua das Flores, 123",
    addressLocality: "São Paulo",
    addressRegion: "SP",
    addressCountry: "BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-dvh">
        <a
          href="#main-content"
          className="sr-only z-50 rounded-full bg-brand-700 px-5 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Pular para o conteúdo
        </a>
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </body>
    </html>
  );
}
