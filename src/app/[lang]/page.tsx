import { notFound } from "next/navigation";
import { brand, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { CtaBanner, SectionHeading } from "@/components/shared";
import SolutionsShowcase from "@/components/SolutionsShowcase";
import { whyVisuals } from "@/components/WhyVisuals";
import { CountUp, Reveal } from "@/components/motion";
import { Tilt } from "@/components/fx/Interactive";
import Faq from "@/components/Faq";
import Hero from "@/components/home/Hero";
import ChaosToClarity from "@/components/home/ChaosToClarity";
import ProcessBeam from "@/components/home/ProcessBeam";

const whySpans = ["lg:col-span-2", "", "", "lg:col-span-2"];

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const industries = dict.industries.items;
  const half = Math.ceil(industries.length / 2);
  const rows = [industries.slice(0, half), industries.slice(half)];

  return (
    <>
      <Hero lang={lang} dict={dict} />

      {/* ---------- Industries: dual marquee ---------- */}
      <section className="relative py-14">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-muted">
          {dict.industries.title}
        </p>
        <div className="marquee-wrap mt-8 space-y-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
          {rows.map((row, r) => (
            <ul key={r} className={`flex w-max ${r ? "marquee-reverse" : "marquee"}`}>
              {[...row, ...row, ...row, ...row].map((t, i) => (
                <li
                  key={i}
                  aria-hidden={i >= row.length}
                  className="glass me-3 flex items-center gap-2.5 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium text-foreground/85"
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${r ? "bg-cyan" : "bg-brand"} shadow-[0_0_8px_2px] ${r ? "shadow-cyan/60" : "shadow-brand/60"}`} />
                  {t}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      <SolutionsShowcase lang={lang} dict={dict.products} />

      <ChaosToClarity copy={dict.compare} brandName={brand.name} />

      {/* ---------- Why us (bento) ---------- */}
      <section className="relative py-28 sm:py-36">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <SectionHeading eyebrow={dict.why.eyebrow} title={dict.why.title} />
          </Reveal>
          <div className="mt-16 grid gap-5 lg:grid-cols-3">
            {dict.why.items.map((w, i) => {
              const Visual = whyVisuals[i];
              return (
                <Reveal key={w.title} delay={(i % 2) * 120} className={`h-full ${whySpans[i]}`}>
                  <Tilt className="h-full rounded-3xl" max={5}>
                    <article className="glow-border glow-border-hover flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm">
                      <div className="relative grid h-60 place-items-center overflow-hidden bg-gradient-to-br from-brand/15 via-transparent to-cyan/10 p-6">
                        <div className="bg-grid absolute inset-0" aria-hidden />
                        <div className="relative flex w-full justify-center">
                          <Visual />
                        </div>
                      </div>
                      <div className="p-7">
                        <h3 className="text-xl font-bold text-foreground">{w.title}</h3>
                        <p className="mt-2 leading-relaxed text-muted">{w.text}</p>
                      </div>
                    </article>
                  </Tilt>
                </Reveal>
              );
            })}
          </div>

          {/* Stats */}
          <Reveal className="mt-20">
            <dl className="glass grid grid-cols-2 gap-y-10 rounded-3xl px-6 py-12 md:grid-cols-4 md:divide-x md:divide-white/10 rtl:md:divide-x-reverse">
              {dict.stats.map((s) => (
                <div key={s.label} className="text-center">
                  <dt className="font-display text-5xl font-bold sm:text-6xl">
                    <span className="text-gradient drop-shadow-[0_0_25px_rgba(124,92,255,0.45)]">
                      <CountUp value={s.value} />
                    </span>
                  </dt>
                  <dd className="mt-3 text-sm font-medium text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <ProcessBeam copy={dict.process} />

      <Faq lang={lang} dict={dict.faq} />

      <CtaBanner lang={lang} dict={dict} />
    </>
  );
}
