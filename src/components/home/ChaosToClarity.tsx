"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  AlarmClock,
  Calculator,
  CheckCircle2,
  FileSpreadsheet,
  Files,
  NotebookPen,
  PhoneMissed,
  Receipt,
  X,
  type LucideIcon,
} from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import DashboardMockup from "@/components/DashboardMockup";
import { LogoMark } from "@/components/Logo";

type Start = { x: number; y: number; r: number };
/** Viewport size and where the dashboard sits relative to the stage centre. */
type Geo = { vw: number; vh: number; tx: number; ty: number };

// Scattered starting positions (vw / vh from the centre of the stage).
const notePos: Start[] = [
  { x: -30, y: -14, r: -9 },
  { x: 28, y: -18, r: 7 },
  { x: -26, y: 20, r: 6 },
  { x: 30, y: 16, r: -7 },
];
const iconItems: { Icon: LucideIcon; pos: Start; tone: string }[] = [
  { Icon: Receipt, pos: { x: -10, y: -26, r: 12 }, tone: "text-amber-300" },
  { Icon: FileSpreadsheet, pos: { x: 12, y: 28, r: -10 }, tone: "text-emerald-300" },
  { Icon: Calculator, pos: { x: -42, y: 4, r: -14 }, tone: "text-sky-300" },
  { Icon: AlarmClock, pos: { x: 42, y: -2, r: 16 }, tone: "text-rose-300" },
  { Icon: PhoneMissed, pos: { x: 8, y: -30, r: -8 }, tone: "text-rose-300" },
  { Icon: Files, pos: { x: -12, y: 32, r: 9 }, tone: "text-violet-300" },
  { Icon: NotebookPen, pos: { x: 44, y: 30, r: -12 }, tone: "text-amber-300" },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function useScatter(p: MotionValue<number>, s: Start, i: number, geo: React.RefObject<Geo>) {
  const start = 0.04;
  const end = 0.42 + i * 0.008;
  const t = (v: number) => easeInOut(clamp01((v - start) / (end - start)));
  return {
    x: useTransform(p, (v) => {
      const g = geo.current;
      const from = (s.x * g.vw) / 100;
      return from + (g.tx - from) * t(v);
    }),
    y: useTransform(p, (v) => {
      const g = geo.current;
      const from = (s.y * g.vh) / 100;
      return from + (g.ty - from) * t(v);
    }),
    rotate: useTransform(p, (v) => s.r + s.r * 3 * t(v)),
    scale: useTransform(p, [0.12, end], [1, 0.15]),
    opacity: useTransform(p, [end - 0.07, end], [1, 0]),
  };
}

function Note({ p, s, i, text, geo }: { p: MotionValue<number>; s: Start; i: number; text: string; geo: React.RefObject<Geo> }) {
  const style = useScatter(p, s, i, geo);
  return (
    <motion.div style={style} className="absolute start-1/2 top-1/2 -ms-[7.5rem] -mt-12 w-60 will-change-transform">
      <div className="rounded-xl border border-rose-400/20 bg-[#1a1020]/90 p-4 text-sm leading-snug text-rose-100/90 shadow-2xl shadow-black/50 backdrop-blur">
        <span className="mb-2 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500/20 text-rose-300">
          <X className="h-3 w-3" strokeWidth={3} />
        </span>
        {text}
      </div>
    </motion.div>
  );
}

function IconChip({ p, s, i, Icon, tone, geo }: { p: MotionValue<number>; s: Start; i: number; Icon: LucideIcon; tone: string; geo: React.RefObject<Geo> }) {
  const style = useScatter(p, s, i + 4, geo);
  return (
    <motion.div style={style} className="absolute start-1/2 top-1/2 -ms-7 -mt-7 will-change-transform">
      <span className={`glass grid h-14 w-14 place-items-center rounded-2xl ${tone} shadow-xl shadow-black/40`}>
        <Icon className="h-6 w-6" />
      </span>
    </motion.div>
  );
}

function AfterItem({ p, i, text }: { p: MotionValue<number>; i: number; text: string }) {
  const start = 0.6 + i * 0.07;
  const opacity = useTransform(p, [start, start + 0.06], [0, 1]);
  const x = useTransform(p, [start, start + 0.08], [40, 0]);
  return (
    <motion.li style={{ opacity, x }} className="glass flex items-start gap-3 rounded-2xl p-4 text-sm font-medium text-foreground sm:text-base">
      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
      {text}
    </motion.li>
  );
}

export default function ChaosToClarity({ copy, brandName }: { copy: Dictionary["compare"]; brandName: string }) {
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dashRef = useRef<HTMLDivElement>(null);
  const geo = useRef<Geo>({ vw: 1440, vh: 900, tx: 0, ty: 0 });
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useEffect(() => {
    const measure = () => {
      const s = stageRef.current?.getBoundingClientRect();
      const d = dashRef.current?.getBoundingClientRect();
      if (!s || !d) return;
      geo.current = {
        vw: window.innerWidth,
        vh: window.innerHeight,
        tx: d.left + d.width / 2 - (s.left + s.width / 2),
        ty: d.top + d.height / 2 - (s.top + s.height / 2),
      };
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const beforeOpacity = useTransform(p, [0, 0.3, 0.4], [1, 1, 0]);
  const afterOpacity = useTransform(p, [0.42, 0.52], [0, 1]);
  const dashScale = useTransform(p, [0.36, 0.58], [0.35, 1]);
  const dashOpacity = useTransform(p, [0.36, 0.46], [0, 1]);
  const dashRotate = useTransform(p, [0.36, 0.6], [45, 0]);
  const coreGlow = useTransform(p, [0.28, 0.42, 0.55], [0, 1, 0.25]);
  const coreScale = useTransform(p, [0.28, 0.42, 0.55], [0.3, 1.3, 1]);
  const rail = useTransform(p, [0, 1], [0, 1]);
  const after = copy.after.replace("{brand}", brandName);

  if (reduce) {
    return (
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-24 lg:grid-cols-2">
        <ul className="space-y-3">
          {copy.beforeItems.map((t) => (
            <li key={t} className="glass rounded-2xl p-4 text-muted">{t}</li>
          ))}
        </ul>
        <ul className="space-y-3">
          {copy.afterItems.map((t) => (
            <li key={t} className="glass rounded-2xl p-4 text-foreground">{t}</li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[340vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        {/* Progress rail */}
        <div aria-hidden className="absolute start-5 top-1/2 hidden h-48 w-px -translate-y-1/2 bg-white/10 lg:block">
          <motion.div style={{ scaleY: rail }} className="h-full w-full origin-top bg-gradient-to-b from-rose-400 via-brand to-accent" />
        </div>

        <div className="relative z-20 mx-auto max-w-3xl px-5 pt-24 text-center sm:pt-28">
          <p className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-foreground/80">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {copy.eyebrow}
          </p>
          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">{copy.title}</h2>
          <div className="relative mt-5 h-8">
            <motion.p style={{ opacity: beforeOpacity }} className="absolute inset-x-0 text-sm font-semibold uppercase tracking-[0.2em] text-rose-300">
              {copy.before}
            </motion.p>
            <motion.p style={{ opacity: afterOpacity }} className="absolute inset-x-0 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              {after}
            </motion.p>
          </div>
        </div>

        <div ref={stageRef} className="relative flex-1">
          {/* Order: dashboard + checklist */}
          <div className="absolute inset-0 mx-auto flex max-w-6xl flex-col items-center justify-center gap-6 px-5 lg:flex-row lg:gap-14">
            <div ref={dashRef} className="relative w-full max-w-[22rem] sm:max-w-md">
              {/* Implosion core sits exactly where the chaos converges */}
              <motion.div
                aria-hidden
                style={{ opacity: coreGlow, scale: coreScale }}
                className="absolute inset-0 rounded-full bg-gradient-to-br from-brand via-cyan to-accent blur-[70px]"
              />
              <motion.div style={{ scale: dashScale, opacity: dashOpacity, rotateX: dashRotate, transformPerspective: 1200 }} className="relative">
                <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-brand/40 to-cyan/30 blur-2xl" />
                <div className="relative">
                  <div className="mb-3 flex items-center gap-2.5">
                    <LogoMark className="h-8 w-8" />
                    <span className="font-display text-lg font-bold">{brandName}</span>
                  </div>
                  <DashboardMockup />
                </div>
              </motion.div>
            </div>
            <ul className="hidden w-full max-w-md space-y-3 sm:block">
              {copy.afterItems.map((t, i) => (
                <AfterItem key={t} p={p} i={i} text={t} />
              ))}
            </ul>
          </div>

          {copy.beforeItems.map((t, i) => (
            <Note key={t} p={p} s={notePos[i % notePos.length]} i={i} text={t} geo={geo} />
          ))}
          {iconItems.map((it, i) => (
            <IconChip key={i} p={p} s={it.pos} i={i} Icon={it.Icon} tone={it.tone} geo={geo} />
          ))}
        </div>
      </div>
    </section>
  );
}
