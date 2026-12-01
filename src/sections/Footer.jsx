import React from "react";
import { motion } from "framer-motion";
import {
  FaFacebook,
  FaXTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaGithub,
  FaArrowUp,
} from "react-icons/fa6";
import { playUiSound } from "../utils/sound";

const socials = [
  { Icon: FaGithub, label: "GitHub", href: "https://github.com/Souvikjana572" },
  { Icon: FaLinkedinIn, label: "LinkedIn", href: "https://www.linkedin.com/in/souvik-jana-22915a1bb/" },
  { Icon: FaXTwitter, label: "X / Twitter", href: "https://x.com/Souvikjana007" },
  { Icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/souv.ikjana650/" },
  { Icon: FaFacebook, label: "Facebook", href: "https://www.facebook.com/profile.php?id=100087390676127" },
];

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

const Footer = ({ doomsdayMode = false }) => {
  const scrollToTop = () => {
    playUiSound("button");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 theme-nav backdrop-blur-[2px] border-t theme-divider pt-14 pb-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col items-center text-center">
        <motion.button
          onClick={scrollToTop}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
          className="mb-8 p-3 rounded-full bg-zinc-900 border border-white/10 text-zinc-300 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
          title="Back to Top"
          aria-label="Back to Top"
          data-cursor-text="Top"
        >
          <FaArrowUp className="text-xs" />
        </motion.button>

        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-display">
          Souvik Jana
        </h2>
        <p className="mt-1.5 text-xs font-mono text-zinc-500">
          {doomsdayMode
            ? "Software Engineer • Distributed Systems • Doomsday Protocol"
            : "Software Engineer • Distributed Systems • Full Stack"}
        </p>

        <nav className="my-7 flex flex-wrap justify-center gap-5 text-xs sm:text-sm text-zinc-400">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => playUiSound("tab")}
              className="hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="flex gap-2.5 mb-7">
          {socials.map((item) => {
            const SocialIcon = item.Icon;
            return (
              <motion.a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                title={item.label}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playUiSound("click")}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                data-cursor-text={item.label}
                className="p-2.5 rounded-xl bg-zinc-900/70 border border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/20 text-base transition-colors"
              >
                <SocialIcon />
              </motion.a>
            );
          })}
        </div>

        <p className="text-[11px] font-mono text-zinc-600">
          © {new Date().getFullYear()} Souvik Jana
        </p>
      </div>
    </footer>
  );
};

export default Footer;
