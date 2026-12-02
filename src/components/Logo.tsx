import { brand } from "@/i18n/config";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <span
      className={`relative grid place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-brand via-indigo-500 to-accent shadow-sm ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-[58%] w-[58%] text-white" fill="none" aria-hidden>
        <path d="M5 20 12 4l7 16" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="15" r="2" fill="currentColor" />
      </svg>
    </span>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className={`text-xl font-extrabold tracking-tight ${light ? "text-white" : "text-foreground"}`}>
        {brand.name}
      </span>
    </span>
  );
}
