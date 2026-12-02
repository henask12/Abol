import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { brand, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Magnetic } from "./fx/Interactive";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-foreground/80">
          <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_2px] shadow-accent/60" />
          {eyebrow}
        </p>
      )}
      <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-5 text-lg leading-relaxed text-muted">{subtitle}</p>}
    </div>
  );
}

export function CtaBanner({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section className="px-5 pb-28 pt-8">
      <div className="glow-border relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-[#070818] px-8 py-20 text-center sm:px-16 sm:py-28">
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 overflow-hidden">
          <div className="grid-floor absolute -inset-x-1/2 top-0 h-[160%] opacity-60" />
        </div>
        <div aria-hidden className="blob pointer-events-none absolute -start-24 -top-24 h-96 w-96 rounded-full bg-brand/40 blur-[110px]" />
        <div aria-hidden className="blob blob-delay pointer-events-none absolute -bottom-24 -end-16 h-96 w-96 rounded-full bg-cyan/25 blur-[110px]" />

        <h2 className="relative mx-auto max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
          <span className="text-gradient-animated">{dict.cta.title}</span>
        </h2>
        <p className="relative mx-auto mt-6 max-w-xl text-lg text-muted">{dict.cta.text}</p>

        <div className="relative mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Magnetic>
            <Link
              href={`/${lang}/quote`}
              className="shine group inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-4 font-semibold text-slate-900 shadow-[0_0_50px_-10px] shadow-white transition hover:bg-cyan-100"
            >
              {dict.cta.button}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
            </Link>
          </Magnetic>
          <Magnetic strength={0.2}>
            <a
              href={`mailto:${brand.email}`}
              className="glass inline-flex items-center gap-2 rounded-2xl px-8 py-4 font-semibold text-foreground transition hover:bg-white/10"
            >
              <Mail className="h-4 w-4" />
              {dict.cta.email}
            </a>
          </Magnetic>
        </div>

        <ul className="relative mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted">
          {dict.hero.trust.map((t) => (
            <li key={t} className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
