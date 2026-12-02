"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { FileText, MessageSquare, Rocket } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";

const icons = [MessageSquare, FileText, Rocket];

/** Steps connected by a light beam that travels as you scroll. */
export default function ProcessBeam({ copy }: { copy: Dictionary["process"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const orbLeft = useTransform(fill, [0, 1], ["0%", "100%"]);
  const orbTop = useTransform(fill, [0, 1], ["0%", "100%"]);
  const n = copy.steps.length;
  const [active, setActive] = useState(-1);
  useMotionValueEvent(fill, "change", (v) => setActive(Math.min(n - 1, Math.floor(v * (n - 1) + 0.12))));

  return (
    <section className="mx-auto max-w-6xl px-5 py-28 sm:py-36">
      <div className="mx-auto max-w-2xl text-center">
        <p className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-foreground/80">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
          {copy.eyebrow}
        </p>
        <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">{copy.title}</h2>
      </div>

      <div ref={ref} className="relative mt-20">
        {/* Desktop horizontal beam */}
        <div aria-hidden className="absolute inset-x-[16.66%] top-9 hidden h-0.5 bg-white/10 md:block">
          <motion.div style={{ scaleX: fill }} className="h-full origin-left bg-gradient-to-r from-brand via-cyan to-accent rtl:origin-right" />
          <motion.span
            style={{ left: orbLeft }}
            className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_24px_6px] shadow-cyan"
          />
        </div>
        {/* Mobile vertical beam */}
        <div aria-hidden className="absolute bottom-8 start-9 top-9 w-0.5 bg-white/10 md:hidden">
          <motion.div style={{ scaleY: fill }} className="h-full origin-top bg-gradient-to-b from-brand via-cyan to-accent" />
          <motion.span
            style={{ top: orbTop }}
            className="absolute left-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_24px_6px] shadow-cyan"
          />
        </div>

        <ol className="grid gap-12 md:grid-cols-3 md:gap-8">
          {copy.steps.map((s, i) => {
            const Icon = icons[i];
            const on = i <= active;
            return (
              <li key={s.title} className="relative flex gap-6 md:flex-col md:items-center md:text-center">
                <span
                  className={`relative z-10 grid h-[4.5rem] w-[4.5rem] shrink-0 place-items-center rounded-2xl transition-all duration-500 ${
                    on
                      ? "scale-110 bg-gradient-to-br from-brand to-cyan text-white shadow-[0_0_40px_-4px] shadow-brand"
                      : "glass text-muted"
                  }`}
                >
                  <Icon className="h-7 w-7" />
                  <span className="absolute -end-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-background text-xs font-bold text-foreground ring-1 ring-white/15">
                    {i + 1}
                  </span>
                </span>
                <div className={`transition-all duration-500 ${on ? "opacity-100" : "opacity-50"}`}>
                  <h3 className="text-xl font-bold md:mt-6">{s.title}</h3>
                  <p className="mx-auto mt-2 max-w-xs leading-relaxed text-muted">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
