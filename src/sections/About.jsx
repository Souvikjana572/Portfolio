import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { animate, stagger } from "animejs";
import p from "../assets/Souvik1.jpg";
import ParticleBackground from "../components/Particlesbackground";
import CodingProfiles from "../components/CodingProfiles";
import TiltedCard from "../components/ui/TiltedCard";
import PixelCanvas from "../components/ui/PixelCanvas";
import { CoconutCard, CoconutButton } from "../components/ui/CoconutUI";
import { FaGraduationCap, FaBriefcase, FaCode, FaCloud, FaDownload } from "react-icons/fa";
import resumePdf from "../assets/Resume.pdf";

export default function About() {
  const specsRef = useRef(null);

  useEffect(() => {
    const el = specsRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = el.querySelectorAll(".about-spec-pill");
            animate(cards, {
              translateY: [22, 0],
              opacity: [0, 1],
              delay: stagger(80),
              duration: 650,
              ease: "outExpo",
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      className="min-h-screen w-full relative bg-[#05070f] text-white py-24 overflow-hidden"
      aria-label="About Souvik Jana"
    >
      <ParticleBackground />

      {/* Cyber Grid */}
      <div className="absolute inset-0 cyber-grid opacity-25 pointer-events-none" />

      {/* Ambient background light orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute -top-10 -left-10 w-[420px] h-[420px] rounded-full bg-gradient-to-r from-blue-600/20 via-cyan-500/15 to-transparent blur-[140px]"
          animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-[480px] h-[480px] rounded-full bg-gradient-to-r from-purple-600/20 via-pink-500/15 to-transparent blur-[150px]"
          animate={{ y: [0, -30, 0], x: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 flex flex-col gap-16">
        {/* Watermelon UI Asymmetric Bento Profile Card wrapped in CoconutCard */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <CoconutCard className="p-6 sm:p-10 lg:p-12">
            <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
              {/* Left 3D Tilted Avatar / Photo Frame with React Bits Pixel Effect */}
              <div className="relative group shrink-0">
                <div className="absolute -inset-3 rounded-3xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 opacity-30 blur-xl group-hover:opacity-65 transition-opacity duration-500" />

                <TiltedCard
                  maxTilt={14}
                  scale={1.03}
                  glareColor="rgba(34, 211, 238, 0.25)"
                  className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-3xl overflow-hidden border-2 border-white/20 bg-slate-950 shadow-2xl"
                >
                  <img
                    src={p}
                    alt="Souvik Jana"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Pixel shimmer overlay on hover */}
                  <PixelCanvas
                    colors={["#22d3ee", "#3b82f6", "#a855f7"]}
                    gap={9}
                    speed={36}
                    className="opacity-40"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />

                  {/* Floating 3D verified badge */}
                  <div className="absolute bottom-3 left-3 right-3 px-3 py-1.5 rounded-xl bg-slate-950/85 border border-white/15 backdrop-blur-md flex items-center justify-between text-[11px] font-mono">
                    <span className="text-cyan-300 font-semibold">@souvikjana</span>
                    <span className="text-emerald-400 flex items-center gap-1">● Active</span>
                  </div>
                </TiltedCard>
              </div>

              {/* Right Bio & Info */}
              <div className="flex-1 flex flex-col justify-center text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-mono uppercase tracking-wider mb-3 mx-auto lg:mx-0 w-fit">
                  About Me
                </div>

                <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                  Engineering with{" "}
                  <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Precision &amp; Scale
                  </span>
                </h2>

                <p className="mt-4 text-slate-300 leading-relaxed text-sm sm:text-base">
                  I&apos;m <span className="text-white font-semibold">Souvik Jana</span>, a Software Engineer dedicated to architecting scalable distributed systems and turning difficult algorithmic problems into clean, robust production services.
                </p>

                <p className="mt-3 text-slate-300 leading-relaxed text-sm sm:text-base">
                  Having contributed to <span className="text-cyan-300 font-semibold">Amazon</span> logistics backend migrations across multiple geographic regions with zero downtime, I understand what it takes to build software that handles real production load. When I&apos;m not writing code, I love competing in algorithmic contests on LeetCode and CodeChef.
                </p>

                {/* Quick Spec Bento Pills (Anime.js staggered reveal) */}
                <div ref={specsRef} className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { icon: FaBriefcase, label: "Experience", value: "Amazon (HYD13)" },
                    { icon: FaCode, label: "Core Stack", value: "Java • React • Node" },
                    { icon: FaCloud, label: "Infrastructure", value: "AWS CDK • Cloud" },
                    { icon: FaGraduationCap, label: "Academics", value: "8.50 CGPA B.Tech" },
                  ].map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={i}
                        className="about-spec-pill p-3.5 rounded-2xl bg-black/45 border border-white/10 text-left hover:border-cyan-500/40 hover:bg-slate-900/70 transition-all"
                      >
                        <Icon className="text-cyan-400 text-sm mb-1.5" />
                        <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                          {item.label}
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-white mt-0.5">
                          {item.value}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Coconut UI CTAs */}
                <div className="mt-7 flex flex-wrap gap-3.5 justify-center lg:justify-start">
                  <CoconutButton
                    href={resumePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    className="rounded-xl"
                    cursorText="Resume"
                  >
                    <FaDownload className="text-xs" />
                    <span>Download Resume (PDF)</span>
                  </CoconutButton>
                  <CoconutButton
                    href="#contact"
                    variant="glass"
                    className="rounded-xl"
                    cursorText="Contact"
                  >
                    <span>Get In Touch</span>
                  </CoconutButton>
                </div>
              </div>
            </div>
          </CoconutCard>
        </motion.div>

        {/* Coding Profiles Trophy Showcase + Apache ECharts Analytics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <CodingProfiles />
        </motion.div>
      </div>
    </section>
  );
}
