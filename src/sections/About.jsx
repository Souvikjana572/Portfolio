import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { animate, stagger } from "animejs";
import p from "../assets/Souvik1.jpg";
import CodingProfiles from "../components/CodingProfiles";
import TiltedCard from "../components/ui/TiltedCard";
import PixelCanvas from "../components/ui/PixelCanvas";
import { CoconutCard, CoconutButton } from "../components/ui/CoconutUI";
import { FaGraduationCap, FaBriefcase, FaCode, FaCloud, FaDownload } from "react-icons/fa";
import resumePdf from "../assets/Resume.pdf";

export default function About({ doomsdayMode = false }) {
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
              translateY: [16, 0],
              opacity: [0, 1],
              delay: stagger(65),
              duration: 550,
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
      className="w-full relative z-10 bg-transparent text-zinc-100 py-24 border-t theme-divider"
      aria-label="About Souvik Jana"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col gap-20">
        {/* Watermelon UI Asymmetric Bento Profile */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <CoconutCard className="p-6 sm:p-10 lg:p-12">
            <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
              {/* Portrait with TiltedCard + subtle PixelCanvas hover */}
              <div className="relative group shrink-0">
                <TiltedCard
                  maxTilt={12}
                  scale={1.02}
                  glareColor="rgba(255, 255, 255, 0.14)"
                  className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-2xl overflow-hidden border border-white/15 bg-zinc-950 shadow-2xl"
                >
                  <img
                    src={p}
                    alt="Souvik Jana"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <PixelCanvas
                    colors={["#38bdf8", "#a1a1aa", "#ffffff"]}
                    gap={9}
                    speed={28}
                    className="opacity-30"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute bottom-3 left-3 right-3 px-3 py-1.5 rounded-lg bg-zinc-950/85 border border-white/10 backdrop-blur-md flex items-center justify-between text-[11px] font-mono">
                    <span className="text-zinc-200">@souvikjana</span>
                    <span className="text-emerald-400">HYD13</span>
                  </div>
                </TiltedCard>
              </div>

              {/* Bio & Specs */}
              <div className="flex-1 flex flex-col justify-center text-center lg:text-left">
                <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-2">
                  {doomsdayMode ? "Dossier // 01" : "About"}
                </span>

                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-white">
                  {doomsdayMode
                    ? "Engineering resilient systems across regions & timelines."
                    : "Systems engineer focused on scale & reliability."}
                </h2>

                <p className="mt-4 text-zinc-400 leading-relaxed text-sm sm:text-base">
                  I&apos;m <span className="text-zinc-100 font-medium">Souvik Jana</span>, a Software Engineer working on high-throughput carrier logistics and multi-region AWS migrations at <span className="text-zinc-100 font-medium">Amazon</span>. I enjoy taking ambiguous distributed-systems problems from architecture to zero-downtime production rollouts.
                </p>

                <p className="mt-3 text-zinc-400 leading-relaxed text-sm sm:text-base">
                  Outside of production backend work, I build responsive full-stack web and mobile products and compete regularly on LeetCode, CodeChef, and Codeforces.
                </p>

                <div ref={specsRef} className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { icon: FaBriefcase, label: "Role", value: "Amazon (HYD13)" },
                    { icon: FaCode, label: "Core", value: "Java • TS • React" },
                    { icon: FaCloud, label: "Cloud", value: "AWS CDK • AppConfig" },
                    { icon: FaGraduationCap, label: "B.Tech", value: "8.50 CGPA" },
                  ].map((item) => {
                    const SpecIcon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="about-spec-pill p-3 rounded-xl theme-inset border text-left"
                      >
                        <SpecIcon className="text-zinc-400 text-xs mb-1.5" />
                        <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                          {item.label}
                        </div>
                        <div className="text-xs sm:text-sm font-semibold text-zinc-100 mt-0.5">
                          {item.value}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-7 flex flex-wrap gap-3 justify-center lg:justify-start">
                  <CoconutButton
                    href={resumePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    className="rounded-xl"
                    cursorText="Resume"
                  >
                    <FaDownload className="text-xs" />
                    <span>Resume (PDF)</span>
                  </CoconutButton>
                  <CoconutButton
                    href="#contact"
                    variant="glass"
                    className="rounded-xl"
                    cursorText="Contact"
                  >
                    <span>Get in Touch</span>
                  </CoconutButton>
                </div>
              </div>
            </div>
          </CoconutCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <CodingProfiles doomsdayMode={doomsdayMode} />
        </motion.div>
      </div>
    </section>
  );
}
