import { useState, useEffect, useRef } from "react";
import OverlayMenu from "./OverlayMenu";
import { FiMenu, FiVolume2, FiVolumeX, FiZap } from "react-icons/fi";
import { motion } from "framer-motion";
import Logo from "../assets/LOGO.png";
import { toggleSound, playUiSound } from "../utils/sound";
import { getDoomsdayTimeLeft } from "./DoomsdayProtocol";

const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar({
  doomsdayMode = false,
  onOpenDoomsday,
  onToggleDoomsday,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const [soundOn, setSoundOn] = useState(false);
  const daysLeft = getDoomsdayTimeLeft().days;
  const lastScrollY = useRef(0);
  const timerId = useRef(null);

  useEffect(() => {
    const sectionIds = ["home", "about", "skills", "projects", "experience", "education", "contact"];
    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 200;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < 100) {
        setVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      if (currentScrollY > lastScrollY.current + 10) {
        setVisible(false);
      } else if (currentScrollY < lastScrollY.current - 10) {
        setVisible(true);

        if (timerId.current) clearTimeout(timerId.current);
        timerId.current = setTimeout(() => {
          if (window.scrollY > 300) setVisible(false);
        }, 4000);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timerId.current) clearTimeout(timerId.current);
    };
  }, []);

  const handleSoundToggle = () => {
    const state = toggleSound();
    setSoundOn(state);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-4 sm:px-6 py-3.5 flex justify-center ${
          visible ? "translate-y-0 opacity-100" : "-translate-y-24 opacity-0 pointer-events-none"
        }`}
      >
        <div className="w-full max-w-5xl mx-auto flex items-center justify-between px-4 sm:px-5 py-2 rounded-full theme-nav backdrop-blur-xl border shadow-2xl">
          <a
            href="#home"
            onClick={() => playUiSound("click")}
            className="flex items-center space-x-2.5 group cursor-pointer"
            data-cursor-text="Home"
          >
            <div className="relative w-7 h-7 rounded-full overflow-hidden border border-white/20 group-hover:scale-105 transition-transform">
              <img src={Logo} alt="Logo" className="w-full h-full object-cover rounded-full bg-black" />
            </div>
            <span className="text-base font-semibold tracking-tight text-zinc-100 group-hover:text-white transition-colors">
              Souvik<span className="theme-accent">.</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => playUiSound("tab")}
                  data-cursor-text={link.name}
                  className={`relative px-3 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-full bg-white/[0.09] border border-white/10 -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => {
                playUiSound("click");
                onOpenDoomsday?.();
              }}
              title="Open Doomsday Protocol (Ctrl+Shift+D)"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-[11px] font-mono transition-colors cursor-pointer ${
                doomsdayMode
                  ? "bg-emerald-500/15 border-emerald-400/45 text-emerald-300"
                  : "bg-white/[0.04] border-white/10 text-zinc-300 hover:border-emerald-400/40 hover:text-emerald-300"
              }`}
              data-cursor-text="Doomsday"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  doomsdayMode ? "bg-emerald-400 animate-ping" : "bg-emerald-400"
                }`}
              />
              <span>{daysLeft > 0 ? `T-${daysLeft}d` : "DOOM"}</span>
            </button>

            <button
              onClick={() => {
                playUiSound("toggle");
                onToggleDoomsday?.();
              }}
              title={doomsdayMode ? "Switch to Studio UI Theme" : "Switch to Doomsday UI Theme"}
              aria-label="Toggle UI Theme"
              data-cursor-text="Theme"
              className={`p-2 rounded-full border transition-all duration-200 text-xs flex items-center justify-center cursor-pointer ${
                doomsdayMode
                  ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-300"
                  : "bg-white/[0.04] border-white/10 text-zinc-400 hover:text-emerald-300 hover:border-emerald-400/35"
              }`}
            >
              <FiZap className="text-sm" />
            </button>

            <button
              onClick={handleSoundToggle}
              title={soundOn ? "Mute interactive audio" : "Enable interactive audio"}
              aria-label="Toggle UI Sound"
              className={`p-2 rounded-full border transition-all duration-200 text-xs flex items-center justify-center cursor-pointer ${
                soundOn
                  ? "bg-sky-500/15 border-sky-400/40 text-sky-300"
                  : "bg-white/[0.04] border-white/10 text-zinc-400 hover:text-white"
              }`}
            >
              {soundOn ? <FiVolume2 className="text-sm" /> : <FiVolumeX className="text-sm" />}
            </button>

            <a
              href="#contact"
              onClick={() => playUiSound("click")}
              className="hidden lg:inline-flex items-center justify-center px-3.5 py-1.5 rounded-full text-xs font-medium theme-btn-primary"
            >
              Reach Out
            </a>

            <button
              onClick={() => {
                playUiSound("click");
                setMenuOpen(true);
              }}
              className="md:hidden p-1.5 rounded-xl text-zinc-200 hover:bg-white/10 text-xl transition-colors focus:outline-none cursor-pointer"
              aria-label="Open navigation menu"
            >
              <FiMenu />
            </button>
          </div>
        </div>
      </header>

      <OverlayMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
