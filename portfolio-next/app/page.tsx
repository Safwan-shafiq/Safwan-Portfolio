import { Header, Hero, Work, Approach, About, Contact, Footer } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex flex-col">
        <Hero />
        <Work />
        <Approach />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
