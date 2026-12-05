import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { TechBand } from "@/components/Marquee";
import About from "@/components/About";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Process from "@/components/Process";
import { Experience, Skills } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import BigFooter from "@/components/BigFooter";
import { CursorGlow, ScrollProgress } from "@/components/Chrome";
import Extras from "@/components/Extras";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <TechBand />
        <About />
        <Services />
        <Work />
        <Process />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <BigFooter />
      <Extras />
    </>
  );
}
