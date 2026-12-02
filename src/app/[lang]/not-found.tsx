"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Compass } from "lucide-react";
import { defaultLocale, hasLocale, type Locale } from "@/i18n/config";

const copy: Record<Locale, { title: string; text: string; home: string; solutions: string }> = {
  en: {
    title: "This page wandered off",
    text: "The page you're looking for doesn't exist or has moved. Let's get you back on track.",
    home: "Back to home",
    solutions: "Explore solutions",
  },
  am: {
    title: "ገጹ አልተገኘም",
    text: "የሚፈልጉት ገጽ የለም ወይም ተዛውሯል። ወደ ትክክለኛው መንገድ እንመልስዎ።",
    home: "ወደ መነሻ ይመለሱ",
    solutions: "መፍትሔዎችን ይመልከቱ",
  },
  fr: {
    title: "Cette page s'est égarée",
    text: "La page que vous cherchez n'existe pas ou a été déplacée. Reprenons le bon chemin.",
    home: "Retour à l'accueil",
    solutions: "Découvrir les solutions",
  },
};

export default function NotFound() {
  const seg = usePathname()?.split("/")[1] ?? "";
  const lang: Locale = hasLocale(seg) ? seg : defaultLocale;
  const t = copy[lang];

  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div aria-hidden className="blob pointer-events-none absolute -top-20 start-1/4 h-80 w-80 rounded-full bg-brand/25 blur-3xl" />
      <div aria-hidden className="blob blob-delay pointer-events-none absolute bottom-0 end-1/4 h-72 w-72 rounded-full bg-cyan/15 blur-3xl" />

      <div className="relative mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-5 py-24 text-center">
        <span className="float-slow grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-brand to-accent text-white shadow-2xl shadow-brand/30">
          <Compass className="h-10 w-10" />
        </span>
        <p className="mt-8 bg-gradient-to-r from-brand to-accent bg-clip-text text-7xl font-extrabold tracking-tight text-transparent sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{t.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{t.text}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/${lang}`}
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark"
          >
            {t.home}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
          </Link>
          <Link
            href={`/${lang}/solutions`}
            className="rounded-xl border border-line bg-card px-6 py-3.5 font-semibold text-foreground transition hover:shadow-md"
          >
            {t.solutions}
          </Link>
        </div>
      </div>
    </section>
  );
}
