"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Products } from "@/i18n/dictionaries/products/en";
import { metaFor } from "./product-meta";
import ProductMockup from "./ProductMockup";

type Category = keyof Products["categories"];

export default function ProductExplorer({
  lang,
  products,
  labels,
}: {
  lang: Locale;
  products: Products;
  labels: { includes: string; cta: string };
}) {
  const items = products.items;
  const [active, setActive] = useState(items[0].id);
  const sectionRef = useRef<HTMLElement>(null);

  // Sync with #hash links (home cards, footer, navbar menu).
  useEffect(() => {
    const fromHash = (scroll: boolean) => {
      const id = window.location.hash.slice(1);
      if (!items.some((p) => p.id === id)) return;
      setActive(id);
      const el = sectionRef.current;
      if (scroll && el) {
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 64, behavior: "instant" });
      }
    };
    // Defer the first scroll so it runs after the router's own scroll handling.
    const t = setTimeout(() => fromHash(true), 60);
    const onHash = () => fromHash(true);
    window.addEventListener("hashchange", onHash);
    return () => {
      clearTimeout(t);
      window.removeEventListener("hashchange", onHash);
    };
  }, [items]);

  const select = (id: string) => {
    setActive(id);
    history.replaceState(null, "", `#${id}`);
    const el = sectionRef.current;
    if (el && el.getBoundingClientRect().top < 0) {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 64, behavior: "smooth" });
    }
  };

  const categories = (Object.keys(products.categories) as Category[]).filter((c) => c !== "all");
  const index = items.findIndex((p) => p.id === active);
  const next = items[(index + 1) % items.length];

  return (
    <section ref={sectionRef} className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14 lg:py-20">
      <div className="grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-10">
        {/* Mobile: horizontal pills */}
        <div className="-mx-5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:hidden">
          <div className="flex w-max gap-2">
            {items.map((p) => {
              const meta = metaFor(p.id);
              const Icon = meta.icon;
              const on = p.id === active;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => select(p.id)}
                  aria-pressed={on}
                  className={`inline-flex items-center gap-2 rounded-full py-1.5 pe-4 ps-1.5 text-sm font-medium transition ${
                    on ? "bg-white text-slate-900 shadow-lg" : "bg-card text-foreground ring-1 ring-line"
                  }`}
                >
                  <span className={`grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br ${meta.gradient} text-white`}>
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  {p.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop: grouped sticky list */}
        <nav className="hidden lg:block" aria-label={products.eyebrow}>
          <div className="sticky top-24 space-y-6">
            {categories.map((c) => (
              <div key={c}>
                <p className="px-3 text-xs font-semibold uppercase tracking-wider text-muted">{products.categories[c]}</p>
                <ul className="mt-2 space-y-1">
                  {items
                    .filter((p) => p.category === c)
                    .map((p) => {
                      const meta = metaFor(p.id);
                      const Icon = meta.icon;
                      const on = p.id === active;
                      return (
                        <li key={p.id}>
                          <button
                            type="button"
                            onClick={() => select(p.id)}
                            aria-current={on ? "true" : undefined}
                            className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start text-sm font-medium transition ${
                              on ? "bg-card text-foreground shadow-md ring-1 ring-line" : "text-muted hover:bg-card/70 hover:text-foreground"
                            }`}
                          >
                            <span
                              className={`absolute inset-y-2 start-0 w-1 rounded-full bg-gradient-to-b ${meta.gradient} transition ${on ? "opacity-100" : "opacity-0"}`}
                            />
                            <span
                              className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${meta.gradient} text-white transition ${
                                on ? "scale-100" : "scale-90 opacity-70 group-hover:opacity-100"
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                            </span>
                            {p.name}
                          </button>
                        </li>
                      );
                    })}
                </ul>
              </div>
            ))}
          </div>
        </nav>

        {/* Detail panel (all rendered for SEO; only the active one is shown) */}
        <div>
          {items.map((p) => {
            const meta = metaFor(p.id);
            const Icon = meta.icon;
            return (
              <article
                key={p.id}
                id={`panel-${p.id}`}
                hidden={p.id !== active}
                className="fade-up overflow-hidden rounded-[2rem] border border-line bg-card shadow-xl shadow-indigo-900/5"
              >
                <div className={`relative overflow-hidden bg-gradient-to-br ${meta.gradient} px-6 pt-10 sm:px-14`}>
                  <div className="bg-grid-dark absolute inset-0 opacity-70" aria-hidden />
                  <div aria-hidden className="absolute -end-16 -top-16 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
                  <div className="relative mx-auto max-w-xl translate-y-6">
                    <ProductMockup id={p.id} />
                  </div>
                </div>

                <div className="p-7 sm:p-10">
                  <div className="flex items-center gap-3">
                    <span className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${meta.gradient} text-white shadow-md`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                      {products.categories[p.category as Category]}
                    </span>
                  </div>
                  <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">{p.name}</h2>
                  <p className={`mt-2 bg-gradient-to-r ${meta.gradient} bg-clip-text text-lg font-semibold text-transparent`}>
                    {p.tagline}
                  </p>
                  <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{p.description}</p>

                  <h3 className="mt-8 text-sm font-semibold uppercase tracking-wider text-muted">{labels.includes}</h3>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 rounded-xl bg-surface p-3.5">
                        <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-br ${meta.gradient} text-white`}>
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </span>
                        <span className="text-foreground">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-9 flex flex-col gap-3 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
                    <Link
                      href={`/${lang}/quote?interest=${p.id}`}
                      className="group inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 font-semibold text-white shadow-lg shadow-brand/25 transition hover:-translate-y-0.5 hover:bg-brand-dark"
                    >
                      {labels.cta}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => select(next.id)}
                      className="group inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-muted transition hover:bg-surface hover:text-foreground"
                    >
                      {next.name}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
