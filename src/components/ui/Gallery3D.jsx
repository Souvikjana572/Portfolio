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
 * Interactive 3D perspective project gallery supporting drag, arrows, and tilt + pixel hover.
 */
export default function Gallery3D({ projects, doomsdayMode = false }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartX = useRef(null);

  const total = projects.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;
  const activeProject = projects[safeIndex] || projects[0];

  if (!activeProject) return null;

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
      goTo(diff < 0 ? safeIndex + 1 : safeIndex - 1);
    }
    dragStartX.current = null;
  };

  const getOffset = (idx) => {
    let diff = idx - safeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 pb-20">
      {/* 3D Perspective Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative h-[370px] sm:h-[420px] flex items-center justify-center select-none cursor-grab active:cursor-grabbing overflow-hidden"
        style={{ perspective: "1400px" }}
      >
        <div
          className="pointer-events-none absolute inset-0 transition-all duration-700 opacity-15"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${activeProject.color}55 0%, transparent 62%)`,
          }}
        />

        {projects.map((project, idx) => {
          const offset = getOffset(idx);
          const isCenter = offset === 0;
          const absOffset = Math.abs(offset);

          const translateX = offset * 260;
          const translateZ = -absOffset * 180;
          const rotateY = offset * -24;
          const scale = isCenter ? 1 : Math.max(0.7, 1 - absOffset * 0.16);
          const opacity = absOffset > 2 ? 0 : isCenter ? 1 : 0.45;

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
              className={`absolute w-[275px] sm:w-[430px] md:w-[480px] ${
                isCenter ? "pointer-events-auto" : "cursor-pointer"
              }`}
            >
              <TiltedCard
                maxTilt={isCenter ? 9 : 0}
                scale={isCenter ? 1.02 : 1}
                glareColor="rgba(255, 255, 255, 0.16)"
                className="rounded-2xl overflow-hidden border border-white/[0.12] bg-zinc-950 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)]"
              >
                <PixelCanvas
                  colors={[project.color, "#e4e4e7", "#71717a"]}
                  gap={8}
                  speed={30}
                  className="opacity-35"
                />

                <div className="relative h-52 sm:h-68 w-full bg-zinc-900/70 flex items-center justify-center p-5 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    draggable={false}
                    className="max-h-full max-w-full object-contain drop-shadow-xl"
                  />

                  <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-zinc-950/85 border border-white/10 text-[10px] font-mono text-zinc-300">
                    {project.status}
                  </div>
                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-zinc-950/75 border border-white/10 text-[10px] font-mono text-zinc-400">
                    0{idx + 1} / 0{total}
                  </div>
                </div>

                <div className="relative z-10 px-5 py-3.5 border-t border-white/[0.08] bg-zinc-950 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h4 className="text-sm sm:text-base font-semibold text-white truncate">
                      {project.title}
                    </h4>
                    <p className="text-[11px] text-zinc-400 truncate">
                      {project.tagline}
                    </p>
                  </div>
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: project.color }}
                  />
                </div>
              </TiltedCard>
            </motion.div>
          );
        })}

        {total > 1 && (
          <>
            <button
              onClick={() => goTo(safeIndex - 1)}
              aria-label="Previous project"
              className="absolute left-1 sm:left-4 z-40 p-2.5 rounded-full bg-zinc-950/90 border border-white/15 text-zinc-200 hover:border-white/35 hover:text-white transition-colors backdrop-blur-md cursor-pointer"
            >
              <FaChevronLeft className="text-xs" />
            </button>
            <button
              onClick={() => goTo(safeIndex + 1)}
              aria-label="Next project"
              className="absolute right-1 sm:right-4 z-40 p-2.5 rounded-full bg-zinc-950/90 border border-white/15 text-zinc-200 hover:border-white/35 hover:text-white transition-colors backdrop-blur-md cursor-pointer"
            >
              <FaChevronRight className="text-xs" />
            </button>
          </>
        )}
      </div>

      {/* Pagination Dots */}
      {total > 1 && (
        <div className="flex items-center justify-center gap-2 mt-1 mb-7">
          {projects.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => goTo(idx)}
              aria-label={`Select ${p.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === safeIndex
                  ? doomsdayMode
                    ? "w-7 bg-emerald-400"
                    : "w-7 bg-zinc-100"
                  : "w-1.5 bg-zinc-700 hover:bg-zinc-500"
              }`}
            />
          ))}
        </div>
      )}

      {/* Active Project Details Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeProject.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="rounded-2xl theme-surface border p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        >
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-white/[0.05] border border-white/10 text-zinc-300">
                {activeProject.status}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white font-display">
              {activeProject.title}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              {activeProject.description}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {activeProject.techList.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-zinc-950/80 border border-white/[0.07] text-zinc-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-4 bg-zinc-950/70 border border-white/[0.07] rounded-xl p-5">
            <ul className="space-y-2">
              {activeProject.highlights.map((h, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-xs text-zinc-300"
                >
                  <FaCheck className="text-emerald-400 mt-0.5 shrink-0 text-[10px]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {activeProject.playStore && (
                <CoconutButton
                  href={activeProject.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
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
                  variant="primary"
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
                  <FaGithub /> Source
                </CoconutButton>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
