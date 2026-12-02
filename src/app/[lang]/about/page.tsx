import { notFound } from "next/navigation";
import { Coffee, Handshake, Quote, ShieldCheck, Sparkles } from "lucide-react";
import { brand, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/i18n/metadata";
import { CtaBanner, SectionHeading } from "@/components/shared";
import { Reveal } from "@/components/motion";
import { LogoMark } from "@/components/Logo";
import TeamGrid from "@/components/TeamGrid";
import ScrollWords from "@/components/fx/ScrollWords";

const valueStyles = [
  { Icon: ShieldCheck, g: "from-indigo-500 to-violet-500" },
  { Icon: Sparkles, g: "from-emerald-500 to-teal-500" },
  { Icon: Handshake, g: "from-amber-400 to-orange-500" },
];

export async function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return pageMetadata(lang, "/about", dict.about.subtitle, dict.nav.about);
}

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const a = dict.about;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-surface">
        <div className="bg-grid absolute inset-0" aria-hidden />
        <div aria-hidden className="blob pointer-events-none absolute -top-24 start-[5%] h-96 w-96 rounded-full bg-brand/25 blur-3xl" />
        <div aria-hidden className="blob blob-delay pointer-events-none absolute -bottom-32 end-[5%] h-96 w-96 rounded-full bg-amber-500/15 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-5 py-20 text-center sm:py-28">
          <LogoMark className="fade-up float-slow mx-auto h-16 w-16 rounded-2xl shadow-xl shadow-brand/30" />
          <h1 className="fade-up mt-8 text-4xl font-extrabold tracking-tight [animation-delay:80ms] sm:text-6xl">
            {a.title}
          </h1>
          <p className="fade-up mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted [animation-delay:160ms] sm:text-xl">
            {a.subtitle}
          </p>
        </div>
      </section>

      {/* Mission statement */}
      <section className="mx-auto max-w-5xl px-5 py-28 sm:py-40">
        <div className="relative text-center">
          <Quote aria-hidden className="mx-auto h-14 w-14 rotate-180 text-cyan/30" />
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan">{a.missionTitle}</p>
          <ScrollWords
            text={a.mission}
            className="mt-8 font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl"
          />
        </div>
      </section>

      {/* The Abol story */}
      <section className="relative overflow-hidden bg-[#140f0c] py-24 text-white sm:py-32">
        <div aria-hidden className="bg-grid-dark absolute inset-0" />
        <div aria-hidden className="blob pointer-events-none absolute -start-24 top-0 h-[28rem] w-[28rem] rounded-full bg-amber-600/25 blur-[120px]" />
        <div aria-hidden className="blob blob-delay pointer-events-none absolute -end-24 bottom-0 h-[26rem] w-[26rem] rounded-full bg-orange-700/20 blur-[120px]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 lg:grid-cols-2">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-amber-200">
              <Coffee className="h-4 w-4" />
              {a.story.eyebrow}
            </p>
            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
              <span className="bg-gradient-to-br from-amber-100 via-amber-300 to-orange-400 bg-clip-text text-transparent">
                {a.story.title}
              </span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-stone-300">{a.story.text}</p>
            <p className="mt-8 text-sm font-semibold tracking-widest text-amber-300/70">{brand.name} · አቦል</p>
          </Reveal>

          <ol className="relative space-y-5">
            <div aria-hidden className="absolute bottom-10 start-9 top-10 w-px bg-gradient-to-b from-amber-400/60 via-amber-400/20 to-transparent" />
            {a.story.rounds.map((r, i) => (
              <Reveal key={r.name} delay={i * 150}>
                <li className="group relative flex gap-5 rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-amber-300/30 hover:bg-white/[0.07]">
                  <span className="relative shrink-0">
                    <span className="steam absolute -top-5 start-1/2 flex -translate-x-1/2 gap-1.5 rtl:translate-x-1/2" aria-hidden>
                      {[0, 1, 2].slice(0, 3 - i).map((s) => (
                        <span key={s} className="block h-4 w-0.5 rounded-full bg-amber-200/60" />
                      ))}
                    </span>
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-600 text-white shadow-lg shadow-orange-900/40 transition group-hover:scale-110">
                      <Coffee className="h-6 w-6" />
                    </span>
                  </span>
                  <span>
                    <span className="flex items-baseline gap-3">
                      <span className="text-2xl font-extrabold text-amber-200">{r.name}</span>
                      <span className="text-xs font-semibold text-stone-500">0{i + 1}</span>
                    </span>
                    <span className="mt-1 block font-semibold text-white">{r.title}</span>
                    <span className="mt-1.5 block leading-relaxed text-stone-400">{r.text}</span>
                  </span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
        <Reveal>
          <SectionHeading title={a.valuesTitle} />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {a.values.map((v, i) => {
            const { Icon, g } = valueStyles[i];
            return (
              <Reveal key={v.title} delay={i * 120}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-line bg-card p-8 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-900/10">
                  <span aria-hidden className={`absolute -end-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${g} opacity-10 blur-2xl transition group-hover:opacity-30`} />
                  <span className="absolute end-6 top-5 text-6xl font-extrabold text-white/[0.05]">0{i + 1}</span>
                  <span className={`relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${g} text-white shadow-lg transition group-hover:rotate-[-6deg] group-hover:scale-110`}>
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="relative mt-6 text-xl font-bold">{v.title}</h3>
                  <p className="relative mt-2 leading-relaxed text-muted">{v.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Team */}
      <section className="border-t border-line bg-surface py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <SectionHeading title={a.teamTitle} subtitle={a.teamText} />
          </Reveal>
          <TeamGrid lang={lang} />
        </div>
      </section>

      <div className="bg-surface">
        <CtaBanner lang={lang} dict={dict} />
      </div>
    </>
  );
}
