import Image from "next/image";
import { Mail } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { team } from "@/data/team";
import { Reveal } from "./motion";

const palettes = [
  "from-indigo-500 to-violet-500",
  "from-emerald-500 to-teal-500",
  "from-amber-400 to-orange-500",
  "from-pink-500 to-rose-500",
  "from-sky-500 to-blue-600",
  "from-fuchsia-500 to-purple-600",
];

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");

export default function TeamGrid({ lang }: { lang: Locale }) {
  return (
    <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {team.map((m, i) => {
        const palette = palettes[i % palettes.length];
        return (
          <Reveal key={`${m.name}-${i}`} delay={i * 100}>
            <article className="group relative h-full overflow-hidden rounded-3xl border border-line bg-card text-center transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-indigo-900/10">
              <div className={`relative h-24 bg-gradient-to-br ${palette}`}>
                <div className="bg-grid-dark absolute inset-0 opacity-60" aria-hidden />
              </div>

              <div className="relative -mt-14 px-6 pb-7">
                <div className={`mx-auto w-fit rounded-full bg-gradient-to-br ${palette} p-1 transition duration-500 group-hover:rotate-6 group-hover:scale-105`}>
                  {m.photo ? (
                    <Image
                      src={m.photo}
                      alt={m.name}
                      width={104}
                      height={104}
                      className="h-26 w-26 rounded-full border-4 border-card object-cover"
                    />
                  ) : (
                    <span
                      aria-hidden
                      className="grid h-26 w-26 place-items-center rounded-full border-4 border-card bg-surface text-3xl font-extrabold text-foreground"
                    >
                      {initials(m.name)}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 text-lg font-bold text-foreground">{m.name}</h3>
                <p className={`mt-1 bg-gradient-to-r ${palette} bg-clip-text text-sm font-semibold text-transparent`}>
                  {m.role[lang]}
                </p>
                {m.bio && <p className="mt-3 text-sm leading-relaxed text-muted">{m.bio[lang]}</p>}

                {(m.linkedin || m.email) && (
                  <div className="mt-5 flex justify-center gap-2">
                    {m.linkedin && (
                      <a
                        href={m.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${m.name} on LinkedIn`}
                        className="grid h-9 w-9 place-items-center rounded-lg bg-surface text-sm font-black text-muted ring-1 ring-line transition hover:bg-[#0a66c2] hover:text-white"
                      >
                        in
                      </a>
                    )}
                    {m.email && (
                      <a
                        href={`mailto:${m.email}`}
                        aria-label={`Email ${m.name}`}
                        className="grid h-9 w-9 place-items-center rounded-lg bg-surface text-muted ring-1 ring-line transition hover:bg-brand hover:text-white"
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
