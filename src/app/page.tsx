import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingShapes from "@/components/ui/FloatingShapes";
import NoiseOverlay from "@/components/ui/NoiseOverlay";
import ScrollProgress from "@/components/ui/ScrollProgress";
import DynamicLighting from "@/components/ui/DynamicLighting";
import CrossfadeBackground from "@/components/ui/CrossfadeBackground";
import AmbientParticles from "@/components/ui/AmbientParticles";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <AmbientParticles />
      <FloatingShapes />

      <NoiseOverlay />

      <CrossfadeBackground />
      <DynamicLighting />

      <Navbar />

      <ScrollProgress />

      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
