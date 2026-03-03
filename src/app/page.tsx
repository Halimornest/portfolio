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

/**
 * Depth Layering Architecture:
 *
 *   z-0:  Background ambient  (FloatingShapes, AmbientParticles)
 *   z-1:  Noise texture        (NoiseOverlay)
 *   z-2:  Gradient crossfade   (CrossfadeBackground)
 *   z-3:  Dynamic lighting     (DynamicLighting)
 *   z-10: Content              (main sections)
 *   z-40: Navigation           (Navbar)
 *   z-60: Progress indicator   (ScrollProgress)
 */
export default function Home() {
  return (
    <>
      {/* ── Layer 0: Background Ambient ── */}
      <AmbientParticles />
      <FloatingShapes />

      {/* ── Layer 1: Noise Texture ── */}
      <NoiseOverlay />

      {/* ── Layer 2-3: Gradient Shifts & Dynamic Lighting ── */}
      <CrossfadeBackground />
      <DynamicLighting />

      {/* ── Layer 40: Navigation ── */}
      <Navbar />

      {/* ── Layer 60: Scroll Progress ── */}
      <ScrollProgress />

      {/* ── Layer 10: Content ── */}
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
