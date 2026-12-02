import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, MousePointer2, Package, TrendingUp, Users } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import Globe from "@/components/fx/Globe";
import ScrambleText from "@/components/fx/ScrambleText";
import { Magnetic } from "@/components/fx/Interactive";

function FloatCard({
  className,
  delay,
  children,
}: {
  className: string;
  delay: number;
  children: React.ReactNode;
}) {
  return (
    <div className={`absolute z-10 blur-in ${className}`} style={{ animationDelay: `${delay}ms` }}>
      <div className="glass float-slow rounded-2xl px-4 py-3 shadow-2xl shadow-black/40" style={{ animationDelay: `${-delay}ms` }}>
        {children}
      </div>
    </div>
  );
}

export default function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const h = dict.hero;
  const [before, after] = h.headline.split("{word}");

  return (
    <section className="relative isolate overflow-hidden pt-10 sm:pt-16">
      {/* Horizon glow + synthwave floor */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[55%] overflow-hidden">
        <div className="grid-floor absolute -inset-x-1/2 top-[38%] h-[140%]" />
        <div className="absolute inset-x-0 top-[30%] h-px bg-gradient-to-r from-transparent via-cyan/70 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-5xl px-5 text-center">
        <span className="blur-in glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-sm text-foreground/80">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          {h.badge}
        </span>

        <h1 className="blur-in mt-8 text-[2.6rem] font-bold leading-[1.02] tracking-tight [animation-delay:120ms] sm:text-7xl lg:text-[5.5rem]">
          {before.trim() && <span className="block text-foreground">{before.trim()}</span>}
          <span className="block">
            <ScrambleText words={h.words} className="text-gradient" />
            <span aria-hidden className="ms-1 inline-block h-[0.85em] w-[0.08em] translate-y-[0.08em] animate-pulse bg-cyan align-baseline" />
          </span>
          {after.trim() && <span className="block text-foreground">{after.trim()}</span>}
        </h1>

        <p className="blur-in mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted [animation-delay:240ms] sm:text-xl">
          {h.subtitle}
        </p>

        <div className="blur-in mt-10 flex flex-col items-center justify-center gap-4 [animation-delay:360ms] sm:flex-row">
          <Magnetic>
            <Link
              href={`/${lang}/quote`}
              className="shine group relative inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand via-indigo-500 to-cyan px-7 py-4 font-semibold text-white shadow-[0_0_40px_-8px] shadow-brand transition hover:shadow-[0_0_60px_-6px]"
            >
              {h.primary}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
            </Link>
          </Magnetic>
          <Magnetic strength={0.2}>
            <Link
              href={`/${lang}#solutions`}
              className="glass inline-flex items-center gap-2 rounded-2xl px-7 py-4 font-semibold text-foreground transition hover:bg-white/10"
            >
              {h.secondary}
            </Link>
          </Magnetic>
        </div>

        <ul className="blur-in mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted [animation-delay:480ms]">
          {h.trust.map((t) => (
            <li key={t} className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              {t}
            </li>
          ))}
        </ul>
      </div>

      {/* Globe stage */}
      <div className="relative mx-auto mt-6 w-[min(860px,125vw)] -translate-x-0 sm:mt-2">
        <div aria-hidden className="absolute inset-[18%] rounded-full bg-brand/30 blur-[90px]" />
        <div className="relative -mb-[42%]">
          <Globe />
        </div>

        <FloatCard className="start-[2%] top-[14%] hidden sm:block" delay={900}>
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand to-indigo-400 text-white">
              <TrendingUp className="h-4 w-4" />
            </span>
            <div className="text-start">
              <p className="text-xs text-muted">{h.visual.revenue}</p>
              <p className="font-display text-lg font-bold text-foreground">
                $12,480 <span className="text-xs font-semibold text-emerald-400">+18%</span>
              </p>
            </div>
          </div>
        </FloatCard>

        <FloatCard className="end-[3%] top-[8%] hidden sm:block" delay={1200}>
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-400 text-slate-950">
              <Check className="h-5 w-5" strokeWidth={3} />
            </span>
            <div className="text-start">
              <p className="text-xs text-muted">{h.visual.paid}</p>
              <p className="font-display text-lg font-bold text-foreground">+$1,240.00</p>
            </div>
          </div>
        </FloatCard>

        <FloatCard className="start-[10%] top-[34%] sm:start-[8%]" delay={1500}>
          <div className="flex items-center gap-3">
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-amber-400/15 text-amber-300">
              <Package className="h-4 w-4" />
              <span className="absolute -end-1 -top-1 h-2.5 w-2.5 animate-ping rounded-full bg-amber-400" />
            </span>
            <div className="text-start">
              <p className="text-sm font-semibold text-foreground">{h.visual.lowStock}</p>
              <span className="mt-1 block h-1.5 w-20 overflow-hidden rounded-full bg-white/10">
                <span className="block h-full w-1/5 rounded-full bg-amber-400" />
              </span>
            </div>
          </div>
        </FloatCard>

        <FloatCard className="end-[10%] top-[30%] sm:end-[8%]" delay={1800}>
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-fuchsia-500/20 text-fuchsia-300">
              <Users className="h-4 w-4" />
            </span>
            <div className="text-start">
              <p className="text-xs text-muted">{h.visual.attendance}</p>
              <p className="font-display text-lg font-bold text-foreground">96%</p>
            </div>
          </div>
        </FloatCard>

        <p className="pointer-events-none absolute inset-x-0 top-[44%] z-10 hidden items-center justify-center gap-1.5 text-xs text-muted/70 sm:flex">
          <MousePointer2 className="h-3.5 w-3.5" /> {h.drag}
        </p>
      </div>

      {/* Fade into the next section */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
    </section>
  );
}
