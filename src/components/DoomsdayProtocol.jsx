import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { animate } from "animejs";
import { FiX, FiZap, FiShield, FiPower } from "react-icons/fi";
import DecryptedText from "./ui/DecryptedText";
import PixelCanvas from "./ui/PixelCanvas";
import { CoconutButton } from "./ui/CoconutUI";
import EChartBox from "./ui/EChartBox";
import { playUiSound } from "../utils/sound";

const DOOMSDAY_TARGET = new Date("2026-12-18T00:00:00").getTime();

export function getDoomsdayTimeLeft() {
  const diff = Math.max(0, DOOMSDAY_TARGET - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { diff, days, hours, minutes, seconds };
}

const pad = (n) => String(n).padStart(2, "0");

export default function DoomsdayProtocol({
  isOpen,
  doomsdayMode,
  onClose,
  onToggleMode,
}) {
  const [timeLeft, setTimeLeft] = useState(getDoomsdayTimeLeft);
  const [integrity, setIntegrity] = useState(74);
  const [incursions, setIncursions] = useState(1);
  const riftRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const id = setInterval(() => {
      setTimeLeft(getDoomsdayTimeLeft());
    }, 1000);
    return () => clearInterval(id);
  }, [isOpen]);

  const fireRiftPulse = (isDestabilize) => {
    if (!riftRef.current) return;
    animate(riftRef.current, {
      scale: [0.4, 2.6],
      opacity: [0.85, 0],
      borderWidth: ["3px", "1px"],
      duration: 760,
      ease: "outExpo",
    });

    if (isDestabilize) {
      animate(document.body, {
        translateX: [0, -5, 5, -3, 3, 0],
        duration: 360,
        ease: "inOutSine",
      });
    }
  };

  const handleIncursion = () => {
    playUiSound("button");
    setIntegrity((prev) => Math.max(8, prev - 22));
    setIncursions((n) => n + 1);
    if (!doomsdayMode) onToggleMode(true);
    fireRiftPulse(true);
  };

  const handleStabilize = () => {
    playUiSound("toggle");
    setIntegrity((prev) => Math.min(100, prev + 25));
    fireRiftPulse(false);
  };

  const gaugeOption = useMemo(
    () => ({
      backgroundColor: "transparent",
      series: [
        {
          type: "gauge",
          startAngle: 205,
          endAngle: -25,
          min: 0,
          max: 100,
          radius: "92%",
          center: ["50%", "58%"],
          axisLine: {
            lineStyle: {
              width: 10,
              color: [
                [0.35, "#f43f5e"],
                [0.65, "#f59e0b"],
                [1, "#10b981"],
              ],
            },
          },
          pointer: {
            length: "55%",
            width: 4,
            itemStyle: { color: "#e4e4e7" },
          },
          axisTick: { show: false },
          splitLine: { length: 8, lineStyle: { color: "rgba(255,255,255,0.2)", width: 1 } },
          axisLabel: { show: false },
          detail: {
            valueAnimation: true,
            fontSize: 20,
            fontWeight: 700,
            fontFamily: "JetBrains Mono, monospace",
            color: integrity < 35 ? "#fb7185" : integrity < 65 ? "#fbbf24" : "#34d399",
            offsetCenter: [0, "46%"],
            formatter: "{value}%",
          },
          title: {
            offsetCenter: [0, "74%"],
            fontSize: 10,
            fontFamily: "JetBrains Mono, monospace",
            color: "#a1a1aa",
          },
          data: [{ value: integrity, name: "TIMELINE INTEGRITY" }],
        },
      ],
    }),
    [integrity]
  );

  const arrived = timeLeft.diff === 0;

  return (
    <>
      {/* Full-viewport Anime.js Dimensional Rift Overlay */}
      <div
        ref={riftRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-1/2 z-[9990] h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-emerald-400/80 opacity-0 shadow-[0_0_80px_rgba(16,185,129,0.7)]"
      />

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-sm p-4"
            onClick={onClose}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-2xl overflow-hidden bg-zinc-950/95 border border-emerald-500/35 shadow-[0_25px_80px_-15px_rgba(16,185,129,0.28)] text-zinc-100 p-6 sm:p-7"
            >
              <PixelCanvas
                colors={["#10b981", "#22c55e", "#a3e635"]}
                gap={8}
                speed={32}
                alwaysActive
                className="opacity-20"
              />

              <div className="relative z-10 space-y-6">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-emerald-400 mb-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Earth-616 // Dec 18, 2026</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white font-display">
                      <DecryptedText text="DOOMSDAY PROTOCOL" speed={30} />
                    </h3>
                  </div>

                  <button
                    onClick={() => {
                      playUiSound("click");
                      onClose();
                    }}
                    aria-label="Close Doomsday Protocol"
                    className="p-2 rounded-xl bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <FiX />
                  </button>
                </div>

                {/* Live Countdown */}
                <div className="grid grid-cols-4 gap-2.5">
                  {[
                    { label: "DAYS", value: pad(timeLeft.days) },
                    { label: "HRS", value: pad(timeLeft.hours) },
                    { label: "MIN", value: pad(timeLeft.minutes) },
                    { label: "SEC", value: pad(timeLeft.seconds) },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="p-3 rounded-xl bg-zinc-900/90 border border-emerald-500/20 text-center"
                    >
                      <div className="text-2xl sm:text-3xl font-bold font-mono text-emerald-300 tabular-nums">
                        {arrived ? "00" : unit.value}
                      </div>
                      <div className="text-[10px] font-mono text-zinc-500 mt-0.5">
                        {unit.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* ECharts Gauge + Status */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center rounded-xl bg-zinc-900/60 border border-white/[0.08] p-4">
                  <div className="sm:col-span-6">
                    <EChartBox option={gaugeOption} className="w-full h-[165px]" />
                  </div>
                  <div className="sm:col-span-6 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                      <span className="text-zinc-400 font-mono">MODE</span>
                      <span className={doomsdayMode ? "text-emerald-400 font-semibold" : "text-zinc-300"}>
                        {doomsdayMode ? "LATVERIA ACTIVE" : "STANDBY"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                      <span className="text-zinc-400 font-mono">INCURSIONS</span>
                      <span className="text-zinc-100 font-mono">{incursions}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400 font-mono">STATUS</span>
                      <span className="text-zinc-200 font-mono">
                        {integrity < 35
                          ? "CRITICAL RIFT"
                          : integrity < 65
                          ? "UNSTABLE"
                          : "NOMINAL"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Interactive Controls */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <CoconutButton
                      onClick={handleIncursion}
                      variant="emerald"
                      className="rounded-xl px-4 py-2 text-xs"
                    >
                      <FiZap /> Trigger Incursion
                    </CoconutButton>
                    <CoconutButton
                      onClick={handleStabilize}
                      variant="glass"
                      className="rounded-xl px-4 py-2 text-xs"
                    >
                      <FiShield /> Stabilize
                    </CoconutButton>
                  </div>

                  <button
                    onClick={() => {
                      playUiSound("toggle");
                      onToggleMode(!doomsdayMode);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-mono transition-colors cursor-pointer ${
                      doomsdayMode
                        ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                        : "border-white/10 bg-zinc-900 text-zinc-300 hover:border-emerald-400/40 hover:text-emerald-300"
                    }`}
                  >
                    <FiPower className="text-xs" />
                    <span>{doomsdayMode ? "Exit Doomsday UI" : "Doomsday UI Theme"}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
