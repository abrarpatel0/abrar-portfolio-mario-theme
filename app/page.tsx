import WorldMapNav from "@/components/WorldMapNav";
import ParallaxBackground from "@/components/ParallaxBackground";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import GameEffects from "@/components/GameEffects";

export default function Home() {
  return (
    <>
      {/* Global game effects: Konami code, achievements, transitions, theme */}
      <GameEffects />

      {/* Sticky HUD navigation */}
      <WorldMapNav />

      {/* Parallax cloud / hill background (fixed, behind everything) */}
      <ParallaxBackground />

      {/* Main content — stacked sections */}
      <main id="main-content" className="relative z-10">
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
