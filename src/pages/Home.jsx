import DevskHero from "../components/DevskHero";
import Marquee from "../components/Marquee";
import Services from "../components/Services";
import Process from "../components/Process";
import Capabilities from "../components/Capabilities";
import Stats from "../components/Stats";
import Work from "../components/Work";
import About from "../components/About";
import Testimonials from "../components/Testimonials";
import Faq from "../components/Faq";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <main>
      <DevskHero />
      <Marquee />
      <Services />
      <Process />
      <Capabilities />
      <Stats />
      <Work />
      <About />
      <Testimonials />
      <Faq />
      <Contact />
    </main>
  );
}
