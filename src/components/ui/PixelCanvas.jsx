import React, { useEffect, useRef } from "react";

class Pixel {
  constructor(canvas, ctx, x, y, color, speed, delay) {
    this.width = canvas.width;
    this.height = canvas.height;
    this.ctx = ctx;
    this.x = x;
    this.y = y;
    this.color = color;
    this.speed = (Math.random() * 0.8 + 0.1) * speed;
    this.size = 0;
    this.sizeStep = Math.random() * 0.4;
    this.minSize = 0.5;
    this.maxSizeInteger = 2.4;
    this.maxSize =
      Math.random() * (this.maxSizeInteger - this.minSize) + this.minSize;
    this.delay = delay;
    this.counter = 0;
    this.counterStep = Math.random() * 4 + (this.width + this.height) * 0.01;
    this.isIdle = false;
    this.isReverse = false;
    this.isShimmer = false;
  }

  draw() {
    const centerOffset = this.maxSizeInteger * 0.5 - this.size * 0.5;
    this.ctx.fillStyle = this.color;
    this.ctx.fillRect(
      this.x + centerOffset,
      this.y + centerOffset,
      this.size,
      this.size
    );
  }

  appear() {
    this.isIdle = false;
    if (this.counter <= this.delay) {
      this.counter += this.counterStep;
      return;
    }
    if (this.size >= this.maxSize) {
      this.isShimmer = true;
    }
    if (this.isShimmer) {
      this.shimmer();
    } else {
      this.size += this.sizeStep;
    }
    this.draw();
  }

  disappear() {
    this.isShimmer = false;
    this.counter = 0;
    if (this.size <= 0) {
      this.isIdle = true;
      return;
    }
    this.size -= 0.12;
    this.draw();
  }

  shimmer() {
    if (this.size >= this.maxSize) {
      this.isReverse = true;
    } else if (this.size <= this.minSize) {
      this.isReverse = false;
    }
    if (this.isReverse) {
      this.size -= this.speed;
    } else {
      this.size += this.speed;
    }
  }
}

/**
 * React Bits-inspired PixelCard canvas overlay.
 * Renders an animated pixel shimmer matrix on hover or when active.
 */
export default function PixelCanvas({
  gap = 7,
  speed = 32,
  colors = ["#38bdf8", "#818cf8", "#c084fc", "#22d3ee"],
  alwaysActive = false,
  className = "",
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const pixelsRef = useRef([]);
  const animRef = useRef(null);
  const modeRef = useRef(alwaysActive ? "appear" : "disappear");

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const initPixels = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      canvas.width = width;
      canvas.height = height;

      const list = [];
      const speedVal = speed * 0.001;
      for (let x = 0; x < width; x += gap) {
        for (let y = 0; y < height; y += gap) {
          const color = colors[Math.floor(Math.random() * colors.length)];
          const dx = x - width / 2;
          const dy = y - height / 2;
          const dist = Math.sqrt(dx * dx + dy * dy);
          list.push(new Pixel(canvas, ctx, x, y, color, speedVal, dist * 0.6));
        }
      }
      pixelsRef.current = list;
    };

    initPixels();

    let lastTime = performance.now();
    const interval = 1000 / 60;

    const loop = (now) => {
      animRef.current = requestAnimationFrame(loop);
      const delta = now - lastTime;
      if (delta < interval) return;
      lastTime = now - (delta % interval);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mode = modeRef.current;
      let allIdle = true;

      for (let i = 0; i < pixelsRef.current.length; i++) {
        const p = pixelsRef.current[i];
        if (mode === "appear") {
          p.appear();
        } else {
          p.disappear();
        }
        if (!p.isIdle) allIdle = false;
      }

      if (allIdle && mode === "disappear") {
        cancelAnimationFrame(animRef.current);
        animRef.current = null;
      }
    };

    const startLoop = (nextMode) => {
      modeRef.current = nextMode;
      if (!animRef.current) {
        lastTime = performance.now();
        animRef.current = requestAnimationFrame(loop);
      }
    };

    if (alwaysActive) {
      startLoop("appear");
    }

    const parent = container.parentElement;
    const onEnter = () => startLoop("appear");
    const onLeave = () => {
      if (!alwaysActive) startLoop("disappear");
    };

    if (parent && !alwaysActive) {
      parent.addEventListener("mouseenter", onEnter);
      parent.addEventListener("mouseleave", onLeave);
    }

    const ro = new ResizeObserver(() => {
      initPixels();
      if (alwaysActive || modeRef.current === "appear") {
        startLoop("appear");
      }
    });
    ro.observe(container);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      ro.disconnect();
      if (parent && !alwaysActive) {
        parent.removeEventListener("mouseenter", onEnter);
        parent.removeEventListener("mouseleave", onLeave);
      }
    };
  }, [gap, speed, colors, alwaysActive]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] ${className}`}
    >
      <canvas ref={canvasRef} className="w-full h-full block opacity-65" />
    </div>
  );
}
