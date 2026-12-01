import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { animate, stagger } from "animejs";
import resumePdf from "../assets/Resume.pdf";
import { FaGithub, FaFilePdf, FaArrowRight } from "react-icons/fa6";
import { SiCodeforces, SiCodechef, SiLeetcode, SiGeeksforgeeks, SiChessdotcom } from "react-icons/si";
import Avatar3D from "../components/Avatar3D";
import DecryptedText from "../components/ui/DecryptedText";
import { CoconutButton } from "../components/ui/CoconutUI";
import { playUiSound } from "../utils/sound";

const socials = [
  { Icon: FaGithub, label: "GitHub", href: "https://github.com/Souvikjana572" },
  { Icon: SiLeetcode, label: "LeetCode", href: "https://leetcode.com/u/souvikjana/" },
  { Icon: SiCodechef, label: "CodeChef", href: "https://www.codechef.com/users/sjana" },
  { Icon: SiCodeforces, label: "Codeforces", href: "https://codeforces.com/profile/souvik_jana_" },
  { Icon: SiGeeksforgeeks, label: "GeeksforGeeks", href: "https://www.geeksforgeeks.org/profile/souvikjanaboss" },
  { Icon: SiChessdotcom, label: "Chess.com", href: "https://www.chess.com/member/souvik_jana" },
];

const highlights = [
  { value: "Amazon", label: "Software Dev" },
  { value: "1,100+", label: "LeetCode Solved" },
  { value: "1,890+", label: "CodeChef (4★)" },
  { value: "Rank #2", label: "GFG Institute" },
];

const Home = React.forwardRef(({ introDone }, ref) => {
  const roles = useMemo(
    () => [
      "Software Engineer",
      "Full Stack Developer",
      "Competitive Programmer",
      "Distributed Systems",
    ],
    []
  );
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const internalRef = useRef(null);
  const containerRef = ref || internalRef;
  const heroContentRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  const handleMouseMove = (e) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  useEffect(() => {
    if (!introDone || !heroContentRef.current) return;
    const targets = heroContentRef.current.querySelectorAll(".hero-anime-item");
    const metricCards = heroContentRef.current.querySelectorAll(".hero-metric-card");

    const anim1 = animate(targets, {
      translateY: [22, 0],
      opacity: [0, 1],
      delay: stagger(75, { start: 40 }),
      duration: 680,
      ease: "outExpo",
    });

    const anim2 = animate(metricCards, {
      translateY: [14, 0],
      opacity: [0, 1],
      delay: stagger(60, { start: 260 }),
      duration: 560,
      ease: "outBack(1.2)",
    });

    return () => {
      anim1.revert();
      anim2.revert();
    };
  }, [introDone]);

  useEffect(() => {
    const current = roles[index];
    const timeout = setTimeout(
      () => {
        if (!deleting && subIndex < current.length) setSubIndex((v) => v + 1);
        else if (!deleting && subIndex === current.length)
          setTimeout(() => setDeleting(true), 1400);
        else if (deleting && subIndex > 0) setSubIndex((v) => v - 1);
        else if (deleting && subIndex === 0) {
          setDeleting(false);
          setIndex((p) => (p + 1) % roles.length);
        }
      },
      deleting ? 32 : 60
    );
    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index, roles]);

  return (
    <section
      ref={containerRef}
      id="home"
      onMouseMove={handleMouseMove}
      className="min-h-screen w-full relative z-10 overflow-hidden bg-transparent text-zinc-100 flex items-center pt-24 pb-16"
    >
      <div className="absolute inset-0 studio-grid opacity-55 pointer-events-none" />

      {/* Subtle cursor spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(560px circle at ${mousePos.x}px ${mousePos.y}px, rgba(56, 189, 248, 0.08), transparent 75%)`,
        }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column */}
        <div
          ref={heroContentRef}
          className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left"
        >
          {/* Minimal status line */}
          <div className="hero-anime-item flex justify-center lg:justify-start mb-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/90 border border-white/10 text-xs font-mono text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Programmer / Analyst @ Amazon
            </span>
          </div>

          {/* Typing role line */}
          <div className="hero-anime-item mb-3 text-base sm:text-xl font-mono text-sky-400 flex items-center justify-center lg:justify-start gap-2">
            <span className="text-zinc-600">&gt;</span>
            <span>{roles[index].substring(0, subIndex)}</span>
            <span className="inline-block w-1.5 h-4 bg-sky-400 animate-pulse" />
          </div>

          {/* Main Name Heading */}
          <h1 className="hero-anime-item text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight font-display text-white leading-[1.04]">
            <DecryptedText text="Souvik Jana" speed={34} />
          </h1>

          {/* Concise Bio */}
          <p className="hero-anime-item mt-5 text-base sm:text-lg text-zinc-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Building multi-region cloud logistics services at{" "}
            <span className="text-zinc-100 font-medium">Amazon</span>, full-stack web products, and high-throughput distributed systems.
          </p>

          {/* Clean 4-Metric Bento Strip */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto lg:mx-0">
            {highlights.map((h) => (
              <div
                key={h.label}
                className="hero-metric-card p-3.5 rounded-xl bg-zinc-900/60 border border-white/[0.08] text-left hover:border-white/20 transition-colors"
              >
                <div className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {h.value}
                </div>
                <div className="text-[11px] font-mono text-zinc-400 mt-0.5">
                  {h.label}
                </div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="hero-anime-item mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
            <CoconutButton
              href="#projects"
              variant="primary"
              className="px-6 py-3"
              cursorText="Projects"
            >
              <span>View Projects</span>
              <FaArrowRight className="text-xs group-hover:translate-x-0.5 transition-transform" />
            </CoconutButton>

            <CoconutButton
              href={resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              variant="glass"
              className="px-6 py-3"
              cursorText="Resume"
            >
              <FaFilePdf className="text-zinc-400 text-sm" />
              <span>Resume</span>
            </CoconutButton>
          </div>

          {/* Social Links */}
          <div className="hero-anime-item mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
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
                  className="p-2.5 rounded-xl bg-zinc-900/60 border border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/20 text-base transition-colors"
                >
                  <SocialIcon />
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* Right Column: Clean 3D Workstation Canvas */}
        <motion.div
          className="lg:col-span-5 relative hidden lg:flex items-center justify-center w-full h-[520px]"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35, duration: 0.8, ease: "easeOut" }}
        >
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none w-[360px] h-[360px] rounded-full opacity-25 blur-[90px]"
            style={{
              background: "radial-gradient(circle, rgba(56,189,248,0.5) 0%, transparent 70%)",
            }}
          />
          <div className="relative w-full h-full flex items-center justify-center">
            <Avatar3D />
          </div>
        </motion.div>
      </div>
    </section>
  );
});

export default Home;
