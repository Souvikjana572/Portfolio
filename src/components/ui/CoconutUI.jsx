import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { playUiSound } from "../../utils/sound";

/**
 * Refined spotlight surface card with architectural border highlight.
 */
export function CoconutCard({
  children,
  className = "",
  spotlightColor = "rgba(255, 255, 255, 0.055)",
  borderGlow = "rgba(255, 255, 255, 0.16)",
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
      className={`group relative overflow-hidden rounded-2xl bg-zinc-900/55 border border-white/[0.08] backdrop-blur-xl transition-colors duration-300 ${className}`}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(380px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />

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
 * Tactile shimmer button with crisp high-contrast variants.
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
      "bg-zinc-100 text-zinc-950 border border-white hover:bg-white shadow-sm",
    cyan:
      "bg-sky-500/15 text-sky-200 border border-sky-400/35 hover:bg-sky-500/25 hover:border-sky-300/50",
    emerald:
      "bg-emerald-500/15 text-emerald-200 border border-emerald-400/35 hover:bg-emerald-500/25 hover:border-emerald-300/50",
    glass:
      "bg-zinc-900/80 text-zinc-100 border border-white/15 hover:border-white/30 hover:bg-zinc-800/90",
    subtle:
      "bg-white/[0.04] text-zinc-200 border border-white/10 hover:border-white/25 hover:bg-white/[0.08]",
  };

  const baseClasses = `group relative inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium overflow-hidden transition-all duration-200 cursor-pointer disabled:opacity-60 ${variants[variant] || variants.primary} ${className}`;

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-12"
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
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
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
      whileHover={disabled ? undefined : { y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      data-cursor-text={cursorText}
      className={baseClasses}
      {...props}
    >
      {innerContent}
    </motion.button>
  );
}
