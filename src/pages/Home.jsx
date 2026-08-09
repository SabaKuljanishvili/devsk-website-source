import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Services from "../components/Services";
import Process from "../components/Process";
import Stats from "../components/Stats";
import Work from "../components/Work";
import About from "../components/About";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <Services />
      <Process />
      <Stats />
      <Work />
      <About />
      <Testimonials />
      <Contact />
    </main>
  );
}
