"use client";

import { useEffect, useRef } from "react";
import createGlobe, { type Arc } from "cobe";

type LatLng = [number, number];

const hub: LatLng = [9.03, 38.74]; // Addis Ababa
const cities: LatLng[] = [
  hub,
  [-1.29, 36.82], // Nairobi
  [6.52, 3.38], // Lagos
  [30.04, 31.24], // Cairo
  [25.2, 55.27], // Dubai
  [24.71, 46.68], // Riyadh
  [51.51, -0.13], // London
  [48.86, 2.35], // Paris
  [52.52, 13.4], // Berlin
  [40.71, -74.0], // New York
  [43.65, -79.38], // Toronto
  [-23.55, -46.63], // São Paulo
  [-26.2, 28.05], // Johannesburg
  [19.08, 72.88], // Mumbai
  [1.35, 103.82], // Singapore
  [35.68, 139.69], // Tokyo
];
const routes: LatLng[] = [cities[6], cities[4], cities[1], cities[9], cities[2], cities[13], cities[12], cities[7], cities[14]];

/** Interactive WebGL globe with animated flight arcs. Drag to spin. */
export default function Globe({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drag = useRef({ active: false, startX: 0, base: 0, offset: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = canvas.offsetWidth;
    const onResize = () => (width = canvas.offsetWidth);
    window.addEventListener("resize", onResize);

    // Start facing East Africa.
    let phi = Math.PI - ((hub[1] * Math.PI) / 180 - Math.PI / 2);
    const baseArcs: Arc[] = routes.map((to) => ({ from: hub, to }));

    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi,
      theta: 0.22,
      dark: 1,
      diffuse: 1.6,
      mapSamples: 22000,
      mapBrightness: 5.5,
      mapBaseBrightness: 0.04,
      baseColor: [0.16, 0.14, 0.36],
      markerColor: [0.18, 0.9, 0.78],
      glowColor: [0.32, 0.26, 0.85],
      markers: cities.map((location, i) => ({ location, size: i === 0 ? 0.08 : 0.035 })),
      arcs: baseArcs,
      arcColor: [0.55, 0.5, 1],
      arcWidth: 0.6,
      arcHeight: 0.28,
      markerElevation: 0.02,
      opacity: 0.92,
    });

    let t = 0;
    let raf = 0;
    const loop = () => {
      if (!drag.current.active && !reduce) phi += 0.0022;
      t += reduce ? 0 : 0.005;
      const arcs = baseArcs.map((a, i) => {
        const p = (t + i * 0.29) % 2;
        return { ...a, progress: (p < 1 ? p : ([p - 1, 1] as [number, number])) };
      });
      globe.update({ phi: phi + drag.current.offset, width: width * 2, height: width * 2, arcs });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    requestAnimationFrame(() => (canvas.style.opacity = "1"));

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      globe.destroy();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`aspect-square h-auto w-full cursor-grab opacity-0 transition-opacity duration-[1500ms] active:cursor-grabbing ${className}`}
      onPointerDown={(e) => {
        drag.current.active = true;
        drag.current.startX = e.clientX;
        drag.current.base = drag.current.offset;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!drag.current.active) return;
        drag.current.offset = drag.current.base + (e.clientX - drag.current.startX) / 180;
      }}
      onPointerUp={() => (drag.current.active = false)}
      onPointerCancel={() => (drag.current.active = false)}
      style={{ contain: "layout paint size" }}
    />
  );
}
