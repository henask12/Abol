import Link from "next/link";
import { brand, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import Logo from "./Logo";
import { ChannelIcon, getChannels } from "./ContactChannels";

export default function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const channels = getChannels(dict.contact);
  const linkable = channels.filter((c) => c.href);

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#03040b]/80 text-slate-300 backdrop-blur">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand to-transparent" />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">{dict.footer.tagline}</p>
          {linkable.length > 0 && (
            <div className="mt-6 flex gap-2">
              {linkable.map((c) => (
                <a
                  key={c.key}
                  href={c.href}
                  aria-label={c.label}
                  {...(c.href!.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="opacity-80 transition hover:-translate-y-0.5 hover:opacity-100"
                >
                  <ChannelIcon c={c} className="h-9 w-9" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">{dict.footer.solutions}</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {dict.products.items.slice(0, 6).map((p) => (
              <li key={p.id}>
                <Link href={`/${lang}/solutions#${p.id}`} className="hover:text-white">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">{dict.footer.company}</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href={`/${lang}/about`} className="hover:text-white">
                {dict.nav.about}
              </Link>
            </li>
            <li>
              <Link href={`/${lang}/solutions`} className="hover:text-white">
                {dict.nav.solutions}
              </Link>
            </li>
            <li>
              <Link href={`/${lang}/quote`} className="hover:text-white">
                {dict.nav.quote}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">{dict.footer.contact}</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {channels.map((c) => (
              <li key={c.key}>
                <span className="block text-xs text-slate-500">{c.label}</span>
                {c.href ? (
                  <a
                    href={c.href}
                    {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="break-all hover:text-white"
                  >
                    {c.value}
                  </a>
                ) : (
                  <span>{c.value}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none relative -mb-[4vw] select-none px-5 text-center">
        <span className="block bg-gradient-to-b from-white/[0.14] to-transparent bg-clip-text font-display text-[26vw] font-bold leading-none tracking-tighter text-transparent">
          {brand.name}
        </span>
      </div>
      <div className="relative border-t border-white/10 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {brand.name}. {dict.footer.rights}
      </div>
    </footer>
  );
}
