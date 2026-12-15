import Boot from "@/components/Boot";
import BackToTop from "@/components/BackToTop";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import PointerGlow from "@/components/PointerGlow";
import About from "@/components/sections/About";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Marquee from "@/components/sections/Marquee";
import OdooSection from "@/components/sections/OdooSection";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";

export default function Home() {
  return (
    <>
      <Boot />
      <PointerGlow />
      <a
        href="#about"
        className="sr-only z-[110] rounded-full bg-se px-4 py-2 text-on-accent focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <OdooSection />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <BackToTop />
    </>
  );
}
