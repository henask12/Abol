"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CornerDownLeft, Lightbulb, Search, Sparkles } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { metaFor } from "./product-meta";

type Item = Dictionary["products"]["items"][number];

const norm = (s: string) => s.toLocaleLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");
// Very light stemming so "fees" matches "fee", "appointments" matches "appointment".
const stem = (w: string) => (w.length > 4 && /[a-z]s$/.test(w) ? w.slice(0, -1) : w);

function score(item: Item, query: string): number {
  const hay = norm([item.name, item.tagline, item.description, ...item.features].join(" "));
  const words = norm(query)
    .split(/[\s,.;:!?'’-]+/)
    .filter((w) => w.length >= 3 || /[ሀ-፿]/.test(w))
    .map(stem);
  let s = 0;
  for (const w of words) {
    if (norm(item.name).includes(w)) s += 3;
    else if (hay.includes(w)) s += 1;
  }
  return s;
}

/** Search-style hero: type a need, products light up live. */
export default function SolutionsCommand({
  lang,
  items,
  copy,
}: {
  lang: Locale;
  items: Item[];
  copy: Dictionary["solutionsPage"]["search"];
}) {
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const [focused, setFocused] = useState(false);
  const [typed, setTyped] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return items
      .map((it) => ({ it, s: score(it, query) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s)
      .map((r) => r.it);
  }, [items, query]);

  // Typewriter hint while the box is idle.
  useEffect(() => {
    if (query || focused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let hint = 0;
    let i = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = copy.hints[hint];
      if (!deleting) {
        i++;
        setTyped(word.slice(0, i));
        if (i === word.length) {
          deleting = true;
          timer = setTimeout(tick, 1600);
          return;
        }
      } else {
        i--;
        setTyped(word.slice(0, i));
        if (i === 0) {
          deleting = false;
          hint = (hint + 1) % copy.hints.length;
        }
      }
      timer = setTimeout(tick, deleting ? 35 : 75);
    };
    timer = setTimeout(tick, 600);
    return () => clearTimeout(timer);
  }, [query, focused, copy.hints]);

  // "/" or Ctrl/Cmd+K focuses the search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing = target.tagName === "INPUT" || target.tagName === "TEXTAREA";
      if ((e.key === "/" && !typing) || (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey))) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const open = (id: string) => {
    window.location.hash = id;
    inputRef.current?.blur();
  };

  const matchIds = new Set(results.map((r) => r.id));
  const hasQuery = query.trim().length > 0;

  return (
    <div className="mx-auto mt-10 max-w-2xl text-start">
      <label htmlFor="solution-search" className="sr-only">
        {copy.label}
      </label>
      <div className="glow-border relative rounded-2xl">
        <div className="glass flex items-center gap-3 rounded-2xl px-5 py-4 shadow-[0_20px_60px_-20px_rgba(124,92,255,0.6)]">
          <Search className="h-5 w-5 shrink-0 text-cyan" />
          <div className="relative flex-1">
            <input
              id="solution-search"
              ref={inputRef}
              value={query}
              autoComplete="off"
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onChange={(e) => {
                setQuery(e.target.value);
                setCursor(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setCursor((c) => Math.min(c + 1, Math.max(results.length - 1, 0)));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setCursor((c) => Math.max(c - 1, 0));
                } else if (e.key === "Enter" && results[cursor]) {
                  open(results[cursor].id);
                } else if (e.key === "Escape") {
                  setQuery("");
                }
              }}
              placeholder={focused ? copy.placeholder : ""}
              className="w-full bg-transparent text-lg text-foreground outline-none placeholder:text-muted"
            />
            {!query && !focused && (
              <span aria-hidden className="pointer-events-none absolute inset-y-0 start-0 flex items-center text-lg text-muted">
                <span className="me-2 text-foreground/50">{copy.try}:</span>
                {typed}
                <span className="ms-0.5 inline-block h-5 w-0.5 animate-pulse bg-cyan" />
              </span>
            )}
          </div>
          <kbd className="hidden shrink-0 rounded-md border border-white/15 bg-white/5 px-2 py-0.5 font-sans text-xs text-muted sm:block">/</kbd>
        </div>
      </div>

      {/* Live results */}
      {hasQuery && (
        <div className="glass mt-3 overflow-hidden rounded-2xl" role="listbox" aria-label={copy.label}>
          {results.length > 0 ? (
            <ul>
              {results.slice(0, 5).map((it, i) => {
                const meta = metaFor(it.id);
                const Icon = meta.icon;
                const on = i === cursor;
                return (
                  <li key={it.id} role="option" aria-selected={on}>
                    <button
                      type="button"
                      onMouseEnter={() => setCursor(i)}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => open(it.id)}
                      className={`fade-up flex w-full items-center gap-4 px-5 py-3.5 text-start transition ${on ? "bg-white/[0.07]" : ""}`}
                      style={{ animationDelay: `${i * 40}ms` }}
                    >
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${meta.gradient} text-white shadow-lg`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-foreground">{it.name}</span>
                        <span className="block truncate text-sm text-muted">{it.tagline}</span>
                      </span>
                      {on && <CornerDownLeft className="h-4 w-4 shrink-0 text-muted" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="flex flex-col items-start gap-3 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
              <span className="flex items-center gap-3 text-muted">
                <Lightbulb className="h-5 w-5 shrink-0 text-amber-300" />
                {copy.empty}
              </span>
              <Link
                href={`/${lang}/quote?interest=custom`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900"
              >
                {copy.emptyCta}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Product constellation: dims non-matches while searching */}
      <div className="mt-8 flex flex-wrap justify-center gap-2.5">
        {items.map((it, i) => {
          const meta = metaFor(it.id);
          const Icon = meta.icon;
          const dim = hasQuery && !matchIds.has(it.id);
          const hit = hasQuery && matchIds.has(it.id);
          return (
            <span key={it.id} className="blur-in inline-flex" style={{ animationDelay: `${300 + i * 60}ms` }}>
            <button
              type="button"
              onClick={() => open(it.id)}
              className={`group inline-flex items-center gap-2 rounded-full py-1.5 pe-4 ps-1.5 text-sm font-medium transition duration-300 ${
                dim ? "scale-95 opacity-25 blur-[1px]" : "opacity-100"
              } ${hit ? "bg-white/10 text-foreground ring-1 ring-cyan/50 shadow-[0_0_24px_-6px] shadow-cyan" : "glass text-foreground/85 hover:bg-white/10"}`}
            >
              <span className={`grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br ${meta.gradient} text-white transition group-hover:scale-110`}>
                <Icon className="h-3.5 w-3.5" />
              </span>
              {it.name}
              {hit && <Sparkles className="h-3.5 w-3.5 text-cyan" />}
            </button>
            </span>
          );
        })}
      </div>
    </div>
  );
}
