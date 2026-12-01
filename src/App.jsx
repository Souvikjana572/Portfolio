import { useState } from "react";
import IntroAnimation from "./components/IntroAnimation";
import Navbar from "./components/Navbar";
import CustomCursor from "./components/Customcursor";
import ParticleBackground from "./components/Particlesbackground";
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

  return (
    <div className="relative bg-[#09090b] text-zinc-100 min-h-screen selection:bg-sky-400/25 selection:text-white">
      <ParticleBackground fixed />
      <CustomCursor />
      <Navbar />

      {!introDone && <IntroAnimation onFinish={() => setIntroDone(true)} />}

      <Home introDone={introDone} />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}
