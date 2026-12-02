import { Bell, Search } from "lucide-react";

/** Decorative, language-neutral product preview shown in the featured card. */
export default function DashboardMockup() {
  const bars = [42, 68, 54, 82, 61, 96, 74];
  const kpis = [
    { v: "1,284", d: "+12%", up: true },
    { v: "$48.2k", d: "+8%", up: true },
    { v: "23", d: "-4%", up: false },
  ];
  const rows = [
    { w: "w-24", s: "bg-emerald-400", f: "w-[82%]" },
    { w: "w-16", s: "bg-amber-400", f: "w-[34%]" },
    { w: "w-20", s: "bg-emerald-400", f: "w-[67%]" },
    { w: "w-14", s: "bg-rose-400", f: "w-[12%]" },
  ];

  return (
    <div aria-hidden className="relative w-full">
      <div className="float-slow relative rounded-2xl border border-white/10 bg-slate-900/90 p-4 shadow-2xl shadow-indigo-950/50 backdrop-blur">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ms-3 flex h-6 flex-1 items-center gap-1.5 rounded-md bg-white/5 px-2">
            <Search className="h-3 w-3 text-slate-500" />
            <span className="h-1.5 w-16 rounded bg-white/10" />
          </span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {kpis.map((k) => (
            <div key={k.v} className="rounded-lg bg-white/5 p-2.5">
              <span className="block h-1.5 w-10 rounded bg-white/15" />
              <span className="mt-2 block text-sm font-bold text-white">{k.v}</span>
              <span className={`text-[10px] font-semibold ${k.up ? "text-emerald-400" : "text-rose-400"}`}>
                {k.d}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-3 flex h-24 items-end gap-1.5 rounded-lg bg-white/[0.03] p-3">
          {bars.map((h, i) => (
            <div
              key={i}
              className="bar-grow flex-1 rounded-t bg-gradient-to-t from-indigo-500 to-emerald-400"
              style={{ height: `${h}%`, animationDelay: `${300 + i * 90}ms` }}
            />
          ))}
        </div>

        <ul className="mt-3 space-y-2">
          {rows.map((r, i) => (
            <li key={i} className="flex items-center gap-2.5 rounded-md bg-white/[0.03] px-2.5 py-2">
              <span className={`h-2 w-2 rounded-full ${r.s}`} />
              <span className={`h-1.5 ${r.w} rounded bg-white/15`} />
              <span className="ms-auto h-1.5 w-20 overflow-hidden rounded bg-white/10">
                <span className={`block h-full ${r.f} rounded bg-white/40`} />
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="float-slow-delayed absolute -bottom-4 -start-4 flex items-center gap-2 rounded-xl border border-white/10 bg-slate-800/95 px-3 py-2 shadow-xl">
        <span className="relative grid h-7 w-7 place-items-center rounded-lg bg-amber-400/20 text-amber-300">
          <Bell className="h-3.5 w-3.5" />
          <span className="absolute -end-0.5 -top-0.5 h-2 w-2 animate-ping rounded-full bg-amber-400" />
        </span>
        <span className="space-y-1">
          <span className="block h-1.5 w-16 rounded bg-white/30" />
          <span className="block h-1.5 w-10 rounded bg-white/15" />
        </span>
      </div>
    </div>
  );
}
