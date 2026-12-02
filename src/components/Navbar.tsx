"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Lightbulb, Menu, X } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { metaFor } from "./product-meta";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const products = dict.products.items;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const openMenu = () => {
    clearTimeout(closeTimer.current);
    setMenuOpen(true);
  };
  const closeMenuSoon = () => {
    closeTimer.current = setTimeout(() => setMenuOpen(false), 120);
  };
  const closeAll = () => {
    setMenuOpen(false);
    setMobileOpen(false);
  };

  const isActive = (href: string) => pathname === href;
  const linkClass = (href: string) =>
    `rounded-lg px-3.5 py-2 text-sm font-medium transition hover:bg-surface ${
      isActive(href) ? "text-brand" : "text-muted hover:text-foreground"
    }`;

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={`mx-auto max-w-6xl rounded-2xl border transition-all duration-500 ${
          scrolled || mobileOpen
            ? "border-white/10 bg-[#0a0c1f]/85 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.7)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
      <div className="flex h-16 items-center justify-between px-4 sm:px-5">
        <Link href={`/${lang}`} aria-label="Home" onClick={closeAll}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <Link href={`/${lang}`} aria-current={isActive(`/${lang}`) ? "page" : undefined} className={linkClass(`/${lang}`)}>
            {dict.nav.home}
          </Link>

          {/* Solutions mega-menu */}
          <div className="relative" onMouseEnter={openMenu} onMouseLeave={closeMenuSoon}>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-haspopup="true"
              onClick={() => setMenuOpen((o) => !o)}
              className={`inline-flex items-center gap-1 ${linkClass(`/${lang}/solutions`)}`}
            >
              {dict.nav.solutions}
              <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${menuOpen ? "rotate-180" : ""}`} />
            </button>

            <div
              className={`absolute start-1/2 top-full w-[min(52rem,calc(100vw-2.5rem))] -translate-x-1/2 pt-3 transition duration-200 rtl:translate-x-1/2 ${
                menuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
              }`}
            >
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0b0d22]/90 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] backdrop-blur-2xl">
                <div className="grid grid-cols-3 gap-1 p-3">
                  {products.map((p) => {
                    const meta = metaFor(p.id);
                    const Icon = meta.icon;
                    return (
                      <Link
                        key={p.id}
                        href={`/${lang}/solutions#${p.id}`}
                        onClick={closeAll}
                        className="group flex items-start gap-3 rounded-2xl p-3 transition hover:bg-surface"
                      >
                        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${meta.gradient} text-white shadow-sm transition group-hover:scale-110`}>
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-foreground">{p.name}</span>
                          <span className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted">{p.tagline}</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-line bg-surface px-6 py-4">
                  <Link
                    href={`/${lang}/solutions`}
                    onClick={closeAll}
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand"
                  >
                    {dict.nav.allSolutions}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
                  </Link>
                  <Link
                    href={`/${lang}/quote?interest=custom`}
                    onClick={closeAll}
                    className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground"
                  >
                    <Lightbulb className="h-4 w-4 text-amber-500" />
                    <span>
                      {dict.products.custom.title}{" "}
                      <span className="font-semibold text-foreground">{dict.products.custom.cta}</span>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <Link
            href={`/${lang}/about`}
            aria-current={isActive(`/${lang}/about`) ? "page" : undefined}
            className={linkClass(`/${lang}/about`)}
          >
            {dict.nav.about}
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher lang={lang} />
          <Link
            href={`/${lang}/quote`}
            className="shine rounded-xl bg-gradient-to-r from-brand to-cyan px-4 py-2 text-sm font-semibold text-white shadow-[0_0_24px_-6px] shadow-brand transition hover:shadow-[0_0_32px_-4px]"
          >
            {dict.nav.quote}
          </Link>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-foreground hover:bg-surface md:hidden"
          aria-label={dict.nav.menu}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="max-h-[calc(100vh-6rem)] overflow-y-auto border-t border-line px-4 pb-6 pt-3 md:hidden">
          <nav className="flex flex-col">
            <Link href={`/${lang}`} onClick={closeAll} className="rounded-lg px-3 py-3 text-base font-medium text-foreground hover:bg-surface">
              {dict.nav.home}
            </Link>
            <Link href={`/${lang}/solutions`} onClick={closeAll} className="rounded-lg px-3 py-3 text-base font-medium text-foreground hover:bg-surface">
              {dict.nav.solutions}
            </Link>
            <div className="grid grid-cols-2 gap-1 ps-2">
              {products.map((p) => {
                const meta = metaFor(p.id);
                const Icon = meta.icon;
                return (
                  <Link
                    key={p.id}
                    href={`/${lang}/solutions#${p.id}`}
                    onClick={closeAll}
                    className="flex items-center gap-2 rounded-lg p-2 text-sm text-muted hover:bg-surface"
                  >
                    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${meta.gradient} text-white`}>
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="line-clamp-1">{p.name}</span>
                  </Link>
                );
              })}
            </div>
            <Link href={`/${lang}/about`} onClick={closeAll} className="rounded-lg px-3 py-3 text-base font-medium text-foreground hover:bg-surface">
              {dict.nav.about}
            </Link>
          </nav>
          <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-4">
            <LanguageSwitcher lang={lang} />
            <Link href={`/${lang}/quote`} onClick={closeAll} className="rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white">
              {dict.nav.quote}
            </Link>
          </div>
        </div>
      )}
      </div>
    </header>
  );
}
