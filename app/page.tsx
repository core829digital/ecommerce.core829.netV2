import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Partner from "@/components/Partner";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import Method from "@/components/Method";
import Clients from "@/components/Clients";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Partner />
        <Problem />
        <Solution />
        <Method />
        <Clients />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
