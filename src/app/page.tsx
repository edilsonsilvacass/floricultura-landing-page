import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { Categories } from "@/components/home/Categories";
import { Products } from "@/components/home/Products";

export default function Home() {
  return (
    <>
      <Header />
      <main id="inicio">
        <Hero />
        <Categories />
        <Products />
      </main>
      <Footer />
    </>
  );
}
