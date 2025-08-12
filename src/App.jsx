import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Projects from "./components/Projects/Projects";
import Achievements from "./components/Achievements/Achievements";
import EducationTimeline from "./components/EducationTimeline/EducationTimeline";

export default function App() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

  const particleOptions = {
    background: { color: { value: "transparent" } },
    fpsLimit: 60,
    particles: {
      color: { value: "#a855f7" },
      links: {
        enable: true,
        color: "#ec4899",
        distance: 150,
        opacity: 0.4,
      },
      move: { enable: true, speed: 1, outModes: { default: "out" } },
      size: { value: { min: 1, max: 3 } },
      opacity: { value: 0.6 },
      number: { value: 70 },
    },
    interactivity: {
      events: { onHover: { enable: true, mode: "repulse" } },
      modes: { repulse: { distance: 120 } },
    },
    detectRetina: true,
  };

  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* Background particles that scroll with the page */}
      <div className="absolute inset-0 z-0">
        {init && (
          <Particles
            id="tsparticles"
            options={particleOptions}
            className="w-full h-full"
          />
        )}
      </div>

      {/* Foreground content */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects></Projects>
        <Achievements></Achievements>
        <EducationTimeline></EducationTimeline>
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
