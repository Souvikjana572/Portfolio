import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { animate, stagger } from "animejs";

const GRID_COLS = 8;
const GRID_ROWS = 5;
const TOTAL_TILES = GRID_COLS * GRID_ROWS;

export default function IntroAnimation({ onFinish }) {
  const greetings = [
    "Hello",
    "নমস্কার",
    "नमस्ते",
    "Hola",
    "Bonjour",
    "Ciao",
    "Olá",
    "Hallo",
    "Salam",
  ];

  const [index, setIndex] = useState(0);
  const [exiting, setExiting] = useState(false);
  const tilesRef = useRef(null);

  useEffect(() => {
    if (exiting) return;

    if (index < greetings.length - 1) {
      const t = setTimeout(() => setIndex((i) => i + 1), 135);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => setExiting(true), 200);
    return () => clearTimeout(t);
  }, [index, exiting, greetings.length]);

  useEffect(() => {
    if (!exiting) return;

    if (tilesRef.current) {
      const tiles = tilesRef.current.querySelectorAll(".intro-pixel-tile");
      animate(tiles, {
        scale: [1, 0],
        opacity: [1, 0],
        delay: stagger(28, { grid: [GRID_COLS, GRID_ROWS], from: "center" }),
        duration: 520,
        ease: "outExpo",
      });
    }

    const t = setTimeout(() => onFinish?.(), 720);
    return () => clearTimeout(t);
  }, [exiting, onFinish]);

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center text-white overflow-hidden pointer-events-none">
      <div
        ref={tilesRef}
        className="absolute inset-0 grid"
        style={{
          gridTemplateColumns: `repeat(${GRID_COLS}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${GRID_ROWS}, minmax(0, 1fr))`,
        }}
      >
        {Array.from({ length: TOTAL_TILES }).map((_, i) => (
          <div
            key={i}
            className="intro-pixel-tile bg-[#09090b] border border-white/[0.02]"
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {!exiting && (
          <motion.h1
            key={index}
            className="text-5xl md:text-7xl font-bold absolute z-30 text-zinc-100 tracking-tight font-display"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.1 }}
          >
            {greetings[index]}
          </motion.h1>
        )}
      </AnimatePresence>
    </div>
  );
}
