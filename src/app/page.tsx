import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="inicio">
        <section
          aria-label="Destaque"
          className="flex min-h-[70vh] items-center justify-center px-6"
        >
          <div className="text-center">
            <p className="font-display text-5xl text-brand-700 sm:text-6xl">
              Flora Jardim
            </p>
            <p className="mt-4 text-ink-500">
              Flores, plantas e jardinagem — em construção.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
