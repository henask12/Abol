import type { Dictionary } from "@/i18n/dictionaries/en";
import { LogoMark } from "./Logo";
import { metaFor } from "./product-meta";
import { Reveal } from "./motion";

/** Dark section with a hub-and-spoke diagram showing modules sharing data. */
export default function ModuleHub({
  copy,
  products,
}: {
  copy: Dictionary["solutionsPage"]["together"];
  products: Dictionary["products"]["items"];
}) {
  const nodes = products.filter((p) => p.id !== "apps");
  const pos = nodes.map((_, i) => {
    const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
    return { x: 50 + 40 * Math.cos(a), y: 50 + 40 * Math.sin(a) };
  });

  return (
    <section className="relative overflow-hidden bg-slate-950 py-24 text-white sm:py-32">
      <div aria-hidden className="bg-grid-dark absolute inset-0" />
      <div aria-hidden className="blob pointer-events-none absolute -start-20 top-10 h-96 w-96 rounded-full bg-indigo-600/30 blur-[120px]" />
      <div aria-hidden className="blob blob-delay pointer-events-none absolute -end-20 bottom-0 h-96 w-96 rounded-full bg-emerald-500/20 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 lg:grid-cols-2">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-indigo-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {copy.eyebrow}
          </p>
          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
            <span className="bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">{copy.title}</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-400">{copy.subtitle}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {nodes.map((p) => {
              const meta = metaFor(p.id);
              return (
                <li key={p.id} className="inline-flex items-center gap-2 rounded-full bg-white/5 py-1 pe-3 ps-1 text-xs text-slate-300 ring-1 ring-white/10">
                  <span className={`h-5 w-5 rounded-full bg-gradient-to-br ${meta.gradient}`} />
                  {p.name}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={150}>
          <div aria-hidden className="relative mx-auto aspect-square w-full max-w-md">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
              <circle cx="50" cy="50" r="40" fill="none" stroke="rgb(255 255 255 / 0.06)" strokeWidth="0.4" />
              {pos.map((p, i) => (
                <line
                  key={i}
                  x1="50"
                  y1="50"
                  x2={p.x}
                  y2={p.y}
                  stroke="rgb(165 180 252 / 0.45)"
                  strokeWidth="0.5"
                  className="flow"
                  style={{ animationDelay: `${i * -0.25}s` }}
                />
              ))}
            </svg>

            <div className="absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2">
              <span className="pulse-ring absolute inset-0 rounded-3xl border-2 border-indigo-400/40" />
              <span className="pulse-ring absolute inset-0 rounded-3xl border-2 border-emerald-400/30 [animation-delay:1.5s]" />
              <LogoMark className="relative h-20 w-20 rounded-3xl shadow-2xl shadow-indigo-500/40 sm:h-24 sm:w-24" />
            </div>

            {nodes.map((p, i) => {
              const meta = metaFor(p.id);
              const Icon = meta.icon;
              return (
                <span
                  key={p.id}
                  title={p.name}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${pos[i].x}%`, top: `${pos[i].y}%` }}
                >
                  <span
                    className={`float-slow grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${meta.gradient} text-white shadow-lg ring-4 ring-background sm:h-14 sm:w-14`}
                    style={{ animationDelay: `${i * -0.7}s` }}
                  >
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </span>
                </span>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
