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
    "Здравствуйте",
    "Merhaba",
    "Γειά",
    "Hej",
    "Hallo",
    "Salam",
  ];

  const [index, setIndex] = useState(0);
  const [exiting, setExiting] = useState(false);
  const ringRef = useRef(null);
  const tilesRef = useRef(null);

  useEffect(() => {
    if (ringRef.current) {
      animate(ringRef.current, {
        rotate: [0, 360],
        scale: [0.85, 1.08, 1],
        duration: 2400,
        ease: "inOutSine",
        loop: true,
      });
    }
  }, []);

  useEffect(() => {
    if (exiting) return;

    if (index < greetings.length - 1) {
      const t = setTimeout(() => setIndex((i) => i + 1), 155);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => setExiting(true), 260);
    return () => clearTimeout(t);
  }, [index, exiting, greetings.length]);

  useEffect(() => {
    if (!exiting) return;

    if (tilesRef.current) {
      const tiles = tilesRef.current.querySelectorAll(".intro-pixel-tile");
      animate(tiles, {
        scale: [1, 0],
        opacity: [1, 0],
        delay: stagger(32, { grid: [GRID_COLS, GRID_ROWS], from: "center" }),
        duration: 580,
        ease: "outExpo",
      });
    }

    const t = setTimeout(() => onFinish?.(), 900);
    return () => clearTimeout(t);
  }, [exiting, onFinish]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center text-white overflow-hidden pointer-events-none transition-opacity duration-300 ${
        exiting ? "opacity-95" : "opacity-100"
      }`}
    >
      {/* Anime.js staggered pixel-tile curtain */}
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
            className="intro-pixel-tile bg-[#04060d] border border-cyan-500/5"
          />
        ))}
      </div>

      {/* Anime.js orbital ring */}
      <div
        ref={ringRef}
        className={`relative z-20 flex items-center justify-center w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-cyan-400/20 shadow-[0_0_80px_rgba(6,182,212,0.18)] transition-all duration-500 ${
          exiting ? "scale-125 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <div className="absolute inset-3 rounded-full border border-dashed border-purple-400/25" />
      </div>

      {/* Greeting Word */}
      <AnimatePresence mode="wait">
        {!exiting && (
          <motion.h1
            key={index}
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold absolute z-30 bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-transparent tracking-tight"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 1.05 }}
            transition={{ duration: 0.11 }}
          >
            {greetings[index]}
          </motion.h1>
        )}
      </AnimatePresence>
    </div>
  );
}
