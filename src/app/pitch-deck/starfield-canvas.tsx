"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  depth: number;
  speedY: number;
  speedX: number;
  phase: number;
  twinkle: number;
  baseAlpha: number;
  color: readonly [number, number, number];
}

/**
 * Full-bleed continuous 60fps cosmic starfield backdrop with gentle drift, subtle twinkle,
 * pointer inertia, and scroll parallax. Respects prefers-reduced-motion by rendering a single static frame.
 */
export function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReduced = motionQuery.matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let scrollY = window.scrollY || 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPX = 0;
    let smoothPY = 0;
    let lastTime = performance.now();

    function initStars() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(280, Math.floor((width * height) / 4800));
      stars = Array.from({ length: count }, (_, i) => {
        const depth = i % 3 === 0 ? 0.35 : i % 3 === 1 ? 0.65 : 1.0;
        const tint = Math.random();
        const color: readonly [number, number, number] =
          tint < 0.16 ? [255, 222, 160] : tint < 0.48 ? [170, 224, 255] : [238, 245, 255];
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: (Math.random() * 1.3 + 0.45) * (0.55 + depth * 0.6),
          depth,
          speedY: (0.045 + Math.random() * 0.08) * depth,
          speedX: (Math.random() - 0.5) * 0.03 * depth,
          phase: Math.random() * Math.PI * 2,
          twinkle: 0.0008 + Math.random() * 0.0014,
          baseAlpha: 0.28 + Math.random() * 0.56 * depth,
          color,
        };
      });
    }

    function drawFrame(now: number) {
      if (!ctx) return;
      const dt = Math.min(48, now - lastTime);
      lastTime = now;

      smoothPX += (pointerX - smoothPX) * 0.04;
      smoothPY += (pointerY - smoothPY) * 0.04;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        if (!prefersReduced) {
          s.x += s.speedX * (dt * 0.06);
          s.y -= s.speedY * (dt * 0.06);
          if (s.y < -12) s.y = height + 12;
          if (s.x < -12) s.x = width + 12;
          if (s.x > width + 12) s.x = -12;
        }

        const parallaxY =
          (((s.y - scrollY * 0.08 * s.depth) % (height + 24)) + (height + 24)) % (height + 24) - 12;
        const px = s.x + smoothPX * 16 * s.depth;
        const py = parallaxY + smoothPY * 10 * s.depth;

        const twinkle = prefersReduced ? 1 : 0.72 + 0.28 * Math.sin(now * s.twinkle + s.phase);
        const alpha = s.baseAlpha * twinkle;

        ctx.fillStyle = `rgba(${s.color[0]},${s.color[1]},${s.color[2]},${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    const handleResize = () => {
      initStars();
      if (prefersReduced) drawFrame(performance.now());
    };
    const handleScroll = () => {
      scrollY = window.scrollY || 0;
    };
    const handlePointerMove = (event: PointerEvent) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReduced = event.matches;
      cancelAnimationFrame(rafId);
      drawFrame(performance.now());
    };

    initStars();
    drawFrame(performance.now());

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointerMove);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] h-full w-full"
    />
  );
}
