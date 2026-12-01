import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { playUiSound } from "../../utils/sound";

/**
 * Coconut UI-inspired Spotlight Glass Card with cursor-following border beam & glow.
 */
export function CoconutCard({
  children,
  className = "",
  spotlightColor = "rgba(56, 189, 248, 0.16)",
  borderGlow = "rgba(139, 92, 246, 0.35)",
  onClick,
  ...props
}) {
  const divRef = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-3xl bg-slate-900/65 border border-white/10 backdrop-blur-2xl shadow-2xl transition-colors duration-300 ${className}`}
      {...props}
    >
      {/* Top crisp hairline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

      {/* Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 60%)`,
        }}
      />

      {/* Interactive Border Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity,
          boxShadow: `inset 0 0 0 1px ${borderGlow}`,
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Coconut UI-inspired tactile shimmer button.
 */
export function CoconutButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  target,
  rel,
  type = "button",
  disabled = false,
  cursorText,
  ...props
}) {
  const variants = {
    primary:
      "bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white border border-white/15 shadow-[0_0_25px_rgba(79,70,229,0.4)] hover:shadow-[0_0_38px_rgba(56,189,248,0.55)]",
    cyan:
      "bg-gradient-to-r from-cyan-500 to-blue-600 text-white border border-cyan-300/25 shadow-[0_0_22px_rgba(6,182,212,0.35)] hover:shadow-[0_0_34px_rgba(6,182,212,0.55)]",
    emerald:
      "bg-gradient-to-r from-emerald-500 to-teal-600 text-white border border-emerald-300/25 shadow-[0_0_22px_rgba(16,185,129,0.35)] hover:shadow-[0_0_34px_rgba(16,185,129,0.55)]",
    glass:
      "bg-slate-900/80 text-white border border-white/20 hover:border-cyan-400/60 hover:bg-slate-800/90 backdrop-blur-md shadow-lg",
    subtle:
      "bg-white/5 text-slate-200 border border-white/10 hover:border-cyan-400/40 hover:bg-white/10",
  };

  const baseClasses = `group relative inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold overflow-hidden transition-all duration-300 cursor-pointer disabled:opacity-60 ${variants[variant] || variants.primary} ${className}`;

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-12"
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </>
  );

  const handleClick = (e) => {
    playUiSound("click");
    onClick?.(e);
  };

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        onClick={handleClick}
        whileHover={{ scale: 1.03, y: -1 }}
        whileTap={{ scale: 0.97 }}
        data-cursor-text={cursorText}
        className={baseClasses}
        {...props}
      >
        {innerContent}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={handleClick}
      whileHover={disabled ? undefined : { scale: 1.03, y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      data-cursor-text={cursorText}
      className={baseClasses}
      {...props}
    >
      {innerContent}
    </motion.button>
  );
}
