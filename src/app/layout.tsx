import type { Metadata } from "next";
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
  metadataBase: new URL("https://florajardim.com.br"),
  openGraph: {
    title: "Flora Jardim — Flores, Plantas e Jardinagem",
    description:
      "Flores, plantas, vasos, terra e produtos para deixar sua casa mais bonita e cheia de vida.",
    type: "website",
    locale: "pt_BR",
    siteName: "Flora Jardim",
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
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
