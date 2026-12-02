import Link from "next/link";
import { ArrowRight, MessageCircleQuestion, Plus } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Reveal } from "./motion";

export default function Faq({
  lang,
  dict,
  className = "",
}: {
  lang: Locale;
  dict: Dictionary["faq"];
  className?: string;
}) {
  return (
    <section className={`mx-auto max-w-6xl px-5 py-24 sm:py-32 ${className}`}>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <p className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3.5 py-1 text-sm font-semibold text-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              {dict.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">{dict.title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{dict.subtitle}</p>

            <div className="mt-8 rounded-3xl bg-gradient-to-br from-brand to-indigo-500 p-6 text-white shadow-xl shadow-brand/20">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/15">
                <MessageCircleQuestion className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-bold">{dict.moreTitle}</h3>
              <p className="mt-1 text-sm leading-relaxed text-indigo-100">{dict.moreText}</p>
              <Link
                href={`/${lang}/quote`}
                className="group mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-cyan-100"
              >
                {dict.moreCta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="space-y-3">
          {dict.items.map((item, i) => (
            <Reveal key={item.q} delay={i * 60}>
              <details
                name="faq"
                open={i === 0}
                className="group rounded-2xl border border-line bg-card transition open:border-brand/30 open:shadow-lg open:shadow-indigo-900/5 hover:border-brand/30"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-start font-semibold text-foreground sm:p-6 [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface text-muted transition duration-300 group-open:rotate-45 group-open:bg-brand group-open:text-white">
                    <Plus className="h-4 w-4" />
                  </span>
                </summary>
                <p className="-mt-1 px-5 pb-6 leading-relaxed text-muted sm:px-6">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
