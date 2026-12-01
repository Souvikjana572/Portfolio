import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { animate, stagger } from "animejs";
import resumePdf from "../assets/Resume.pdf";
import { FaGithub, FaFilePdf, FaArrowRight } from "react-icons/fa6";
import { SiCodeforces, SiCodechef, SiLeetcode, SiGeeksforgeeks, SiChessdotcom } from "react-icons/si";
import ParticleBackground from "../components/Particlesbackground";
import Avatar3D from "../components/Avatar3D";
import TiltedCard from "../components/ui/TiltedCard";
import PixelCanvas from "../components/ui/PixelCanvas";
import DecryptedText from "../components/ui/DecryptedText";
import { CoconutButton } from "../components/ui/CoconutUI";
import { playUiSound } from "../utils/sound";

const socials = [
  { Icon: FaGithub, label: "GitHub", href: "https://github.com/Souvikjana572", color: "hover:text-white hover:border-white/40" },
  { Icon: SiLeetcode, label: "LeetCode", href: "https://leetcode.com/u/souvikjana/", color: "hover:text-yellow-400 hover:border-yellow-400/50" },
  { Icon: SiCodechef, label: "CodeChef", href: "https://www.codechef.com/users/sjana", color: "hover:text-amber-500 hover:border-amber-500/50" },
  { Icon: SiCodeforces, label: "Codeforces", href: "https://codeforces.com/profile/souvik_jana_", color: "hover:text-blue-400 hover:border-blue-400/50" },
  { Icon: SiGeeksforgeeks, label: "GeeksforGeeks", href: "https://www.geeksforgeeks.org/profile/souvikjanaboss", color: "hover:text-emerald-400 hover:border-emerald-400/50" },
  { Icon: SiChessdotcom, label: "Chess.com", href: "https://www.chess.com/member/souvik_jana", color: "hover:text-green-400 hover:border-green-400/50" },
];

const highlights = [
  { value: "Amazon", label: "Dev Experience", badge: "Production", color: "#38bdf8" },
  { value: "1,100+", label: "LeetCode Solved", badge: "Top 4%", color: "#facc15" },
  { value: "1,890+", label: "CodeChef Rating", badge: "4-Star", color: "#fb923c" },
  { value: "Rank 2", label: "GFG Institute", badge: "Top Tier", color: "#34d399" },
];

const Home = React.forwardRef(({ introDone }, ref) => {
  const roles = useMemo(
    () => [
      "Software Developer",
      "Full Stack Engineer",
      "Competitive Programmer (4★)",
      "Cloud & Distributed Systems",
    ],
    []
  );
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // Mouse spotlight coordinates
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

  // Anime.js staggered entrance choreography once intro completes
  useEffect(() => {
    if (!introDone || !heroContentRef.current) return;
    const targets = heroContentRef.current.querySelectorAll(".hero-anime-item");
    const metricCards = heroContentRef.current.querySelectorAll(".hero-metric-card");

    const anim1 = animate(targets, {
      translateY: [28, 0],
      opacity: [0, 1],
      delay: stagger(90, { start: 80 }),
      duration: 780,
      ease: "outExpo",
    });

    const anim2 = animate(metricCards, {
      scale: [0.88, 1],
      opacity: [0, 1],
      delay: stagger(75, { start: 340 }),
      duration: 680,
      ease: "outBack(1.4)",
    });

    return () => {
      anim1.revert();
      anim2.revert();
    };
  }, [introDone]);

  // Typing effect logic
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
      deleting ? 35 : 65
    );
    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index, roles]);

  return (
    <section
      ref={containerRef}
      id="home"
      onMouseMove={handleMouseMove}
      className="min-h-screen w-full relative overflow-hidden bg-[#05070f] text-white flex items-center pt-24 pb-20"
    >
      <ParticleBackground />

      {/* Cyber Grid Pattern */}
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />

      {/* Interactive Flashlight / Mouse Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(59, 130, 246, 0.14), rgba(139, 92, 246, 0.08), transparent 80%)`,
        }}
      />

      {/* Ambient glowing gradient orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute -top-32 -left-32 w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-blue-600/20 via-cyan-500/15 to-transparent blur-[140px]"
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-10 -right-20 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-purple-600/20 via-pink-500/15 to-transparent blur-[150px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </div>

      {/* Watermelon UI Smooth Asymmetric Hero Grid */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Content */}
        <div
          ref={heroContentRef}
          className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left"
        >
          {/* Status Badge */}
          <div className="hero-anime-item flex justify-center lg:justify-start mb-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 backdrop-blur-md shadow-[0_0_24px_rgba(6,182,212,0.18)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span className="text-xs sm:text-sm font-medium text-slate-300">
                Software Engineer <span className="text-cyan-400 font-semibold">• Open for Opportunities</span>
              </span>
            </div>
          </div>

          {/* Typing Role Header */}
          <div className="hero-anime-item mb-2 text-lg sm:text-2xl font-mono text-cyan-300 font-medium flex items-center justify-center lg:justify-start gap-2">
            <span className="text-slate-500">&gt;</span>
            <span>{roles[index].substring(0, subIndex)}</span>
            <span className="inline-block w-2 h-5 bg-cyan-400 animate-pulse ml-0.5" />
          </div>

          {/* Main Name Heading with React Bits DecryptedText */}
          <h1 className="hero-anime-item text-4xl sm:text-6xl md:text-7xl lg:text-7xl font-extrabold tracking-tight">
            <span className="text-slate-300 block text-2xl sm:text-3xl font-medium mb-1">
              Hi, I&apos;m
            </span>
            <span className="bg-gradient-to-r from-white via-cyan-200 to-blue-400 bg-clip-text text-transparent font-display drop-shadow-[0_0_35px_rgba(59,130,246,0.3)] inline-block">
              <DecryptedText text="Souvik Jana" speed={38} />
            </span>
          </h1>

          {/* Summary / Tagline */}
          <p className="hero-anime-item mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
            Passionate Software Engineer with hands-on experience building large-scale multi-region
            cloud services at <span className="text-cyan-300 font-semibold">Amazon</span>.
            Obsessed with high-performance architectures, intuitive web applications, and competitive problem-solving.
          </p>

          {/* Key Metric Highlights Bento Grid (React Bits TiltedCard + PixelCanvas) */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto lg:mx-0">
            {highlights.map((h, i) => (
              <TiltedCard
                key={i}
                maxTilt={14}
                scale={1.04}
                glareColor={`${h.color}33`}
                className="hero-metric-card group relative p-3.5 rounded-2xl bg-slate-900/65 border border-white/10 backdrop-blur-md hover:border-cyan-500/40 text-left overflow-hidden"
              >
                <PixelCanvas colors={[h.color, "#38bdf8", "#a855f7"]} gap={6} speed={35} />
                <div className="relative z-10">
                  <div className="text-[10px] font-mono text-cyan-300 uppercase tracking-wider mb-1 flex items-center justify-between">
                    <span>{h.badge}</span>
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: h.color }}
                    />
                  </div>
                  <div className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                    {h.value}
                  </div>
                  <div className="text-xs text-slate-400 font-medium">{h.label}</div>
                </div>
              </TiltedCard>
            ))}
          </div>

          {/* Coconut UI Shimmer Action CTAs */}
          <div className="hero-anime-item mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <CoconutButton
              href="#projects"
              variant="primary"
              className="px-7 py-3.5"
              cursorText="Projects"
            >
              <span>Explore My Work</span>
              <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
            </CoconutButton>

            <CoconutButton
              href={resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              variant="glass"
              className="px-7 py-3.5"
              cursorText="Resume"
            >
              <FaFilePdf className="text-rose-400 text-base" />
              <span>View Resume</span>
            </CoconutButton>
          </div>

          {/* Social Profiles Dock */}
          <div className="hero-anime-item mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 mr-2 hidden sm:inline-block">
              Connect:
            </span>
            {socials.map(({ Icon, label, href, color }) => (
              <motion.a
                key={label}
                href={href}
                aria-label={label}
                title={label}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playUiSound("click")}
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.95 }}
                data-cursor-text={label}
                className={`p-2.5 rounded-xl bg-slate-900/60 border border-white/10 text-slate-300 text-lg transition-all duration-300 backdrop-blur-md hover:bg-slate-800/80 ${color}`}
              >
                <Icon />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Right Column: 3D Interactive Model Canvas */}
        <motion.div
          className="lg:col-span-5 relative hidden lg:flex items-center justify-center w-full h-[540px]"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
        >
          {/* Glowing orbital halo */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none w-[420px] h-[420px] rounded-full"
            style={{
              filter: "blur(80px)",
              opacity: 0.45,
              background:
                "radial-gradient(circle, rgba(59,130,246,0.65) 0%, rgba(147,51,234,0.4) 50%, rgba(6,182,212,0.2) 75%, transparent 100%)",
            }}
          />

          {/* Floating interactive 3D Canvas */}
          <div className="relative w-full h-full flex items-center justify-center">
            <Avatar3D />
          </div>

          {/* Floating Cyber Badge 1 (TiltedCard) */}
          <motion.div
            className="absolute -bottom-2 -left-4"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <TiltedCard
              maxTilt={15}
              className="p-3 rounded-2xl bg-slate-950/85 border border-cyan-500/30 backdrop-blur-xl shadow-xl flex items-center gap-3 overflow-hidden"
            >
              <PixelCanvas colors={["#22d3ee", "#3b82f6"]} gap={6} speed={25} />
              <div className="relative z-10 w-9 h-9 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-mono text-sm font-bold border border-cyan-500/40">
                AWS
              </div>
              <div className="relative z-10">
                <p className="text-xs text-slate-400">Cloud Infrastructure</p>
                <p className="text-sm font-bold text-white">CDK • AppConfig</p>
              </div>
            </TiltedCard>
          </motion.div>

          {/* Floating Cyber Badge 2 (TiltedCard) */}
          <motion.div
            className="absolute -top-3 -right-2"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            <TiltedCard
              maxTilt={15}
              glareColor="rgba(168, 85, 247, 0.28)"
              className="p-3 rounded-2xl bg-slate-950/85 border border-purple-500/30 backdrop-blur-xl shadow-xl flex items-center gap-3 overflow-hidden"
            >
              <PixelCanvas colors={["#c084fc", "#ec4899"]} gap={6} speed={25} />
              <div className="relative z-10 w-9 h-9 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400 font-mono text-sm font-bold border border-purple-500/40">
                DSA
              </div>
              <div className="relative z-10">
                <p className="text-xs text-slate-400">Algorithms &amp; CP</p>
                <p className="text-sm font-bold text-white">4★ CodeChef • Expert</p>
              </div>
            </TiltedCard>
          </motion.div>
        </motion.div>
      </div>

      {/* Watermelon UI Smooth Bottom Gradient Curve Divider */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#05070f] to-transparent" />
    </section>
  );
});

export default Home;
