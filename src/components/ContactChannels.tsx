import { Mail, MapPin, MessageCircle, Phone, Send, type LucideIcon } from "lucide-react";
import { brand } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

type Channel = { key: string; label: string; value: string; href?: string; icon: LucideIcon | null; color: string };

/** Contact channels from `brand`, skipping any left empty. */
export function getChannels(labels: Dictionary["contact"]): Channel[] {
  const all: (Channel | false)[] = [
    !!brand.email && {
      key: "email", label: labels.email, value: brand.email, href: `mailto:${brand.email}`,
      icon: Mail, color: "from-indigo-500 to-violet-500",
    },
    !!brand.phone && {
      key: "phone", label: labels.phone, value: brand.phone, href: `tel:${brand.phone.replace(/[^\d+]/g, "")}`,
      icon: Phone, color: "from-sky-500 to-blue-600",
    },
    !!brand.whatsapp && {
      key: "whatsapp", label: labels.whatsapp, value: `+${brand.whatsapp}`, href: `https://wa.me/${brand.whatsapp}`,
      icon: MessageCircle, color: "from-emerald-500 to-green-600",
    },
    !!brand.telegram && {
      key: "telegram", label: labels.telegram, value: `@${brand.telegram}`, href: `https://t.me/${brand.telegram}`,
      icon: Send, color: "from-sky-400 to-cyan-500",
    },
    !!brand.linkedin && {
      key: "linkedin", label: labels.linkedin, value: brand.name, href: brand.linkedin,
      icon: null, color: "from-blue-600 to-blue-700",
    },
    !!brand.location && {
      key: "location", label: labels.location, value: brand.location,
      icon: MapPin, color: "from-rose-500 to-pink-500",
    },
  ];
  return all.filter(Boolean) as Channel[];
}

export function ChannelIcon({ c, className = "h-10 w-10" }: { c: Channel; className?: string }) {
  const Icon = c.icon;
  return (
    <span className={`grid shrink-0 place-items-center rounded-xl bg-gradient-to-br ${c.color} text-white ${className}`}>
      {Icon ? <Icon className="h-[45%] w-[45%]" /> : <span className="text-sm font-black">in</span>}
    </span>
  );
}

const external = (href?: string) => !!href?.startsWith("http");

/** Card list used beside the quote form. */
export default function ContactChannels({ labels }: { labels: Dictionary["contact"] }) {
  const channels = getChannels(labels);
  if (!channels.length) return null;

  return (
    <div className="rounded-2xl border border-line bg-card p-6 shadow-sm">
      <h2 className="font-semibold">{labels.title}</h2>
      <p className="mt-1 text-sm text-muted">{labels.text}</p>
      <ul className="mt-5 space-y-2">
        {channels.map((c) => {
          const body = (
            <>
              <ChannelIcon c={c} />
              <span className="min-w-0">
                <span className="block text-xs font-medium text-muted">{c.label}</span>
                <span className="block truncate font-semibold text-foreground">{c.value}</span>
              </span>
            </>
          );
          return (
            <li key={c.key}>
              {c.href ? (
                <a
                  href={c.href}
                  {...(external(c.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-surface"
                >
                  {body}
                </a>
              ) : (
                <div className="flex items-center gap-3 p-2">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
