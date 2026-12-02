"use client";

import { useEffect, useRef } from "react";

/**
 * Site-wide ambient layer: slow aurora glows, film grain and a soft light
 * that follows the cursor. Purely decorative and pointer-transparent.
 */
export default function Atmosphere() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glow.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    let raf = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 3;
    let tx = x;
    let ty = y;
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      el.style.opacity = "1";
    };
    const tick = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      el.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="blob absolute -start-40 -top-40 h-[42rem] w-[42rem] rounded-full bg-brand/20 blur-[140px]" />
      <div className="blob blob-delay absolute -end-40 top-1/3 h-[38rem] w-[38rem] rounded-full bg-cyan/10 blur-[140px]" />
      <div className="blob absolute -bottom-60 start-1/3 h-[36rem] w-[36rem] rounded-full bg-accent/10 blur-[140px] [animation-delay:-14s]" />
      <div className="noise absolute inset-0 opacity-[0.05] mix-blend-overlay" />
      <div
        ref={glow}
        className="absolute left-0 top-0 h-[600px] w-[600px] rounded-full opacity-0 transition-opacity duration-700"
        style={{ background: "radial-gradient(circle, rgb(124 92 255 / 0.13), transparent 60%)" }}
      />
    </div>
  );
}
