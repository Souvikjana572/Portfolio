import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaChevronLeft,
  FaChevronRight,
  FaExternalLinkAlt,
  FaGithub,
  FaGooglePlay,
  FaCheck,
} from "react-icons/fa";
import TiltedCard from "./TiltedCard";
import PixelCanvas from "./PixelCanvas";
import { CoconutButton } from "./CoconutUI";
import { playUiSound } from "../../utils/sound";

/**
 * React Bits-inspired Interactive 3D Photo & Project Gallery.
 * Supports drag/swipe, keyboard/arrow spin, and 3D depth-layered perspective cards.
 */
export default function Gallery3D({ projects }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartX = useRef(null);

  const total = projects.length;
  const activeProject = projects[activeIndex] || projects[0];

  const goTo = (nextIdx) => {
    playUiSound("tab");
    const wrapped = ((nextIdx % total) + total) % total;
    setActiveIndex(wrapped);
  };

  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (dragStartX.current === null) return;
    const diff = e.clientX - dragStartX.current;
    if (Math.abs(diff) > 45) {
      goTo(diff < 0 ? activeIndex + 1 : activeIndex - 1);
    }
    dragStartX.current = null;
  };

  const getOffset = (idx) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 pb-20">
      {/* 3D Perspective Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative h-[380px] sm:h-[440px] flex items-center justify-center select-none cursor-grab active:cursor-grabbing overflow-hidden"
        style={{ perspective: "1400px" }}
      >
        {/* Dynamic backdrop aura */}
        <div
          className="pointer-events-none absolute inset-0 transition-all duration-700 opacity-30"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${activeProject.color}55 0%, transparent 65%)`,
          }}
        />

        {projects.map((project, idx) => {
          const offset = getOffset(idx);
          const isCenter = offset === 0;
          const absOffset = Math.abs(offset);

          const translateX = offset * 270;
          const translateZ = -absOffset * 180;
          const rotateY = offset * -26;
          const scale = isCenter ? 1 : Math.max(0.68, 1 - absOffset * 0.16);
          const opacity = absOffset > 2 ? 0 : isCenter ? 1 : 0.52;

          return (
            <motion.div
              key={project.id}
              onClick={() => !isCenter && goTo(idx)}
              animate={{
                x: translateX,
                z: translateZ,
                rotateY,
                scale,
                opacity,
              }}
              transition={{
                type: "spring",
                stiffness: 210,
                damping: 26,
              }}
              style={{
                zIndex: 30 - absOffset,
                transformStyle: "preserve-3d",
              }}
              className={`absolute w-[280px] sm:w-[440px] md:w-[500px] ${
                isCenter ? "pointer-events-auto" : "cursor-pointer"
              }`}
            >
              <TiltedCard
                maxTilt={isCenter ? 10 : 0}
                scale={isCenter ? 1.02 : 1}
                glareColor={`${project.color}38`}
                className="rounded-3xl overflow-hidden border border-white/15 bg-slate-950/90 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
              >
                <PixelCanvas
                  colors={[project.color, "#38bdf8", "#a855f7", "#ffffff"]}
                  gap={8}
                  speed={34}
                />

                {/* Project Visual */}
                <div className="relative h-56 sm:h-72 w-full bg-gradient-to-b from-slate-900/90 to-black/70 flex items-center justify-center p-5 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    draggable={false}
                    className="max-h-full max-w-full object-contain drop-shadow-[0_18px_35px_rgba(0,0,0,0.8)] transition-transform duration-500"
                  />

                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/85 border border-white/15 text-[11px] font-mono text-cyan-300 backdrop-blur-md">
                    {project.status}
                  </div>
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 border border-white/10 text-[10px] font-mono text-slate-300">
                    0{idx + 1} / 0{total}
                  </div>
                </div>

                {/* Caption strip */}
                <div className="relative z-10 px-5 py-4 border-t border-white/10 bg-slate-950/90 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h4 className="text-sm sm:text-base font-bold text-white truncate">
                      {project.title}
                    </h4>
                    <p className="text-[11px] text-cyan-300/90 truncate">
                      {project.tagline}
                    </p>
                  </div>
                  <span
                    className="h-3 w-3 rounded-full shrink-0 shadow-lg"
                    style={{
                      backgroundColor: project.color,
                      boxShadow: `0 0 12px ${project.color}`,
                    }}
                  />
                </div>
              </TiltedCard>
            </motion.div>
          );
        })}

        {/* Left / Right Navigation Arrows */}
        <button
          onClick={() => goTo(activeIndex - 1)}
          aria-label="Previous project"
          className="absolute left-2 sm:left-6 z-40 p-3 rounded-full bg-slate-950/85 border border-white/15 text-white hover:border-cyan-400/60 hover:text-cyan-300 transition-all backdrop-blur-xl shadow-xl cursor-pointer"
        >
          <FaChevronLeft />
        </button>
        <button
          onClick={() => goTo(activeIndex + 1)}
          aria-label="Next project"
          className="absolute right-2 sm:right-6 z-40 p-3 rounded-full bg-slate-950/85 border border-white/15 text-white hover:border-cyan-400/60 hover:text-cyan-300 transition-all backdrop-blur-xl shadow-xl cursor-pointer"
        >
          <FaChevronRight />
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-2 mt-2 mb-8">
        {projects.map((p, idx) => (
          <button
            key={p.id}
            onClick={() => goTo(idx)}
            aria-label={`Select ${p.title}`}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              idx === activeIndex
                ? "w-8 bg-gradient-to-r from-cyan-400 to-purple-500"
                : "w-2 bg-white/20 hover:bg-white/40"
            }`}
          />
        ))}
      </div>

      {/* Active Project Details Panel (Watermelon UI smooth bento footer) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeProject.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
          className="rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-2xl p-6 sm:p-8 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        >
          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
                {activeProject.status}
              </span>
              <span className="text-xs font-mono text-slate-400">
                Drag card or use arrows to rotate 3D gallery
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              {activeProject.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {activeProject.description}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {activeProject.techList.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white/5 border border-white/10 text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-4 bg-black/35 border border-white/10 rounded-2xl p-5">
            <ul className="space-y-2">
              {activeProject.highlights.map((h, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-xs text-slate-300"
                >
                  <FaCheck className="text-emerald-400 mt-0.5 shrink-0 text-[10px]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              {activeProject.playStore && (
                <CoconutButton
                  href={activeProject.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="cyan"
                  className="px-4 py-2 text-xs"
                  cursorText="Store"
                >
                  <FaGooglePlay /> Play Store
                </CoconutButton>
              )}
              {activeProject.live && (
                <CoconutButton
                  href={activeProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="emerald"
                  className="px-4 py-2 text-xs"
                  cursorText="Live"
                >
                  <FaExternalLinkAlt /> Live Demo
                </CoconutButton>
              )}
              {activeProject.repo && (
                <CoconutButton
                  href={activeProject.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="glass"
                  className="px-4 py-2 text-xs"
                  cursorText="Code"
                >
                  <FaGithub /> GitHub Source
                </CoconutButton>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
