"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

function Word({ p, i, n, children }: { p: MotionValue<number>; i: number; n: number; children: string }) {
  const start = i / n;
  const opacity = useTransform(p, [start, start + 1 / n], [0.12, 1]);
  const blur = useTransform(p, [start, start + 1 / n], [4, 0]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);
  return (
    <motion.span style={{ opacity, filter }} className="inline-block whitespace-pre">
      {children}
    </motion.span>
  );
}

/** Large statement whose words light up one by one as it scrolls through the viewport. */
export default function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(/(\s+)/).filter(Boolean);
  const n = words.length;
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} p={scrollYProgress} i={i} n={n}>
          {w}
        </Word>
      ))}
    </p>
  );
}
