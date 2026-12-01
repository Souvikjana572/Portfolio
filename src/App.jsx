import { useEffect, useState } from "react";
import IntroAnimation from "./components/IntroAnimation";
import Navbar from "./components/Navbar";
import CustomCursor from "./components/Customcursor";
import ParticleBackground from "./components/Particlesbackground";
import DoomsdayProtocol from "./components/DoomsdayProtocol";
import Home from "./sections/Home";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import Education from "./sections/Education";

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [doomsdayOpen, setDoomsdayOpen] = useState(false);
  const [doomsdayMode, setDoomsdayMode] = useState(true);

  useEffect(() => {
    document.documentElement.dataset.doomsday = doomsdayMode ? "true" : "false";
  }, [doomsdayMode]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "d") || (e.altKey && e.key.toLowerCase() === "d")) {
        e.preventDefault();
        setDoomsdayOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="relative bg-[var(--bg-base)] text-zinc-100 min-h-screen transition-colors duration-300">
      <ParticleBackground fixed doomsdayMode={doomsdayMode} />
      <CustomCursor />
      <Navbar
        doomsdayMode={doomsdayMode}
        onOpenDoomsday={() => setDoomsdayOpen(true)}
        onToggleDoomsday={() => setDoomsdayMode((v) => !v)}
      />

      {!introDone && <IntroAnimation onFinish={() => setIntroDone(true)} />}

      <DoomsdayProtocol
        isOpen={doomsdayOpen}
        doomsdayMode={doomsdayMode}
        onClose={() => setDoomsdayOpen(false)}
        onToggleMode={setDoomsdayMode}
      />

      <Home introDone={introDone} doomsdayMode={doomsdayMode} />
      <About doomsdayMode={doomsdayMode} />
      <Skills doomsdayMode={doomsdayMode} />
      <Projects doomsdayMode={doomsdayMode} />
      <Experience doomsdayMode={doomsdayMode} />
      <Education doomsdayMode={doomsdayMode} />
      <Contact doomsdayMode={doomsdayMode} />
      <Footer doomsdayMode={doomsdayMode} />
    </div>
  );
}
