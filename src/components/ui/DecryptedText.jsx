import React, { useEffect, useState, useRef } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*+";

/**
 * React Bits-inspired DecryptedText scramble reveal.
 */
export default function DecryptedText({
  text,
  className = "",
  speed = 32,
  revealOnHover = true,
  animateOnMount = true,
}) {
  const [displayText, setDisplayText] = useState(text);
  const timerRef = useRef(null);

  const runScramble = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    let iteration = 0;

    timerRef.current = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < iteration) return text[idx];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      iteration += 0.5;
      if (iteration >= text.length) {
        clearInterval(timerRef.current);
        setDisplayText(text);
      }
    }, speed);
  };

  useEffect(() => {
    if (animateOnMount) {
      runScramble();
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span
      onMouseEnter={revealOnHover ? runScramble : undefined}
      className={className}
    >
      {displayText}
    </span>
  );
}
