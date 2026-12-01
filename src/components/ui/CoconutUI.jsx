import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { playUiSound } from "../../utils/sound";

/**
 * Refined spotlight surface card that adapts to the active UI theme.
 */
export function CoconutCard({
  children,
  className = "",
  spotlightColor = "var(--spotlight-default)",
  borderGlow = "var(--border-hover)",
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
      className={`group relative overflow-hidden rounded-2xl theme-surface border backdrop-blur-xl ${className}`}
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
 * Tactile shimmer button that respects the active UI theme.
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
    primary: "theme-btn-primary border shadow-sm",
    cyan:
      "bg-sky-500/15 text-sky-200 border border-sky-400/35 hover:bg-sky-500/25 hover:border-sky-300/50",
    emerald:
      "bg-emerald-500/15 text-emerald-200 border border-emerald-400/35 hover:bg-emerald-500/25 hover:border-emerald-300/50",
    glass:
      "theme-inset text-zinc-100 border hover:border-[var(--border-hover)]",
    subtle:
      "bg-white/[0.04] text-zinc-200 border border-[var(--border-subtle)] hover:border-[var(--border-hover)] hover:bg-white/[0.08]",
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
