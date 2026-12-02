"use client";

import { useState, type CSSProperties, type MouseEvent } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Lightbulb, Sparkles } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Products } from "@/i18n/dictionaries/products/en";
import { metaFor } from "./product-meta";
import DashboardMockup from "./DashboardMockup";
import { Tilt } from "./fx/Interactive";

type Category = keyof Products["categories"];
type Item = Products["items"][number];

function trackSpotlight(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

function Spotlight() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      style={{
        background:
          "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgb(var(--glow) / 0.22), transparent 45%)",
      }}
    />
  );
}

function ProductCard({
  item,
  lang,
  featured,
  index,
  learn,
  popular,
}: {
  item: Item;
  lang: Locale;
  featured: boolean;
  index: number;
  learn: string;
  popular?: string;
}) {
  const meta = metaFor(item.id);
  const Icon = meta.icon;

  return (
    <Tilt className={`fade-up rounded-3xl ${featured ? "md:col-span-2" : ""}`} max={featured ? 4 : 8}>
    <Link
      href={`/${lang}/solutions#${item.id}`}
      onMouseMove={trackSpotlight}
      style={{ animationDelay: `${index * 70}ms`, "--glow": meta.glow } as CSSProperties}
      className={`glow-border glow-border-hover group relative flex h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-7 backdrop-blur-sm transition duration-300 hover:border-white/20 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
        featured ? "flex-col gap-10 lg:flex-row lg:items-center" : "flex-col"
      }`}
    >
      <Spotlight />

      <div className="relative flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <span
            className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${meta.gradient} text-white shadow-lg transition duration-300 group-hover:scale-110 group-hover:rotate-[-6deg]`}
          >
            <Icon className="h-6 w-6" />
          </span>
          {popular ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-300 ring-1 ring-amber-400/30">
              <Sparkles className="h-3.5 w-3.5" />
              {popular}
            </span>
          ) : (
            <ArrowUpRight className="h-5 w-5 text-slate-500 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white rtl:-scale-x-100" />
          )}
        </div>

        <h3 className={`mt-5 font-bold text-white ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}>
          {item.name}
        </h3>
        <p className="mt-2 leading-relaxed text-slate-300">{item.tagline}</p>
        {featured && <p className="mt-3 leading-relaxed text-slate-400">{item.description}</p>}

        <ul className="mt-5 flex flex-wrap gap-2">
          {item.features.slice(0, featured ? 4 : 3).map((f) => (
            <li
              key={f}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 transition group-hover:border-white/20"
            >
              {f}
            </li>
          ))}
        </ul>

        <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-white/70 transition group-hover:text-white">
          {learn}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180" />
        </span>
      </div>

      {featured && (
        <div className="relative hidden flex-1 sm:block">
          <DashboardMockup />
        </div>
      )}
    </Link>
    </Tilt>
  );
}

export default function SolutionsShowcase({ lang, dict }: { lang: Locale; dict: Products }) {
  const [category, setCategory] = useState<Category>("all");
  const categories = Object.keys(dict.categories) as Category[];
  const countOf = (c: Category) =>
    c === "all" ? dict.items.length : dict.items.filter((p) => p.category === c).length;
  const visible = dict.items.filter((p) => category === "all" || p.category === category);

  return (
    <section id="solutions" className="relative scroll-mt-16 overflow-hidden py-24 text-white sm:py-32">
      <div aria-hidden className="bg-grid-dark absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute -top-40 start-[10%] h-[28rem] w-[28rem] rounded-full bg-indigo-600/25 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 end-[5%] h-[26rem] w-[26rem] rounded-full bg-emerald-500/15 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-indigo-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {dict.eyebrow}
          </p>
          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
            <span className="bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
              {dict.title}
            </span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-400">{dict.subtitle}</p>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-2" role="group" aria-label={dict.eyebrow}>
          {categories.map((c) => {
            const active = c === category;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(c)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition duration-300 ${
                  active
                    ? "bg-white text-slate-900 shadow-lg shadow-white/10"
                    : "bg-white/5 text-slate-300 ring-1 ring-white/10 hover:bg-white/10 hover:text-white"
                }`}
              >
                {dict.categories[c]}
                <span
                  className={`grid h-5 min-w-5 place-items-center rounded-full px-1 text-[11px] font-semibold ${
                    active ? "bg-slate-900 text-white" : "bg-white/10 text-slate-400"
                  }`}
                >
                  {countOf(c)}
                </span>
              </button>
            );
          })}
        </div>

        <div key={category} className="mt-12 grid grid-flow-dense gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((item, i) => (
            <ProductCard
              key={item.id}
              item={item}
              lang={lang}
              featured={i === 0}
              index={i}
              learn={dict.learn}
              popular={item.id === dict.items[0].id ? dict.popular : undefined}
            />
          ))}

          <Link
            href={`/${lang}/quote?interest=custom`}
            onMouseMove={trackSpotlight}
            style={{ animationDelay: `${visible.length * 70}ms`, "--glow": "16 185 129" } as CSSProperties}
            className="fade-up group relative flex flex-col justify-between gap-6 overflow-hidden rounded-3xl border border-dashed border-white/20 bg-gradient-to-br from-indigo-500/10 via-transparent to-emerald-500/10 p-7 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/50 md:col-span-2 sm:flex-row sm:items-center"
          >
            <Spotlight />
            <div className="relative flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-emerald-300 ring-1 ring-white/15 transition duration-300 group-hover:bg-emerald-400 group-hover:text-slate-950">
                <Lightbulb className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-xl font-bold">{dict.custom.title}</h3>
                <p className="mt-1.5 max-w-md leading-relaxed text-slate-400">{dict.custom.text}</p>
              </div>
            </div>
            <span className="relative inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition group-hover:bg-emerald-300 sm:self-auto">
              {dict.custom.cta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
