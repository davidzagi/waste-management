import About from "./sections/About";
import Contact from "./sections/Contact";
import Coverage from "./sections/Coverage";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";
import Process from "./sections/Process";
import Services from "./sections/Services";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Coverage />
      <Process />
      <About />
      <Contact />
      <Footer />
    </>
  );
}
