import { metaFor } from "./product-meta";

type Kind = "list" | "chart" | "kanban" | "calendar" | "phone";

const kindFor: Record<string, Kind> = {
  inventory: "list",
  school: "list",
  sales: "chart",
  accounting: "chart",
  crm: "kanban",
  restaurant: "kanban",
  clinic: "calendar",
  hr: "calendar",
  apps: "phone",
};

function Bar({ w, className = "bg-white/10" }: { w: string; className?: string }) {
  return <span className={`block h-2 rounded-full ${className}`} style={{ width: w }} />;
}

function ListView({ g }: { g: string }) {
  const rows = [
    { a: "62%", v: "w-[85%]", s: "bg-emerald-400" },
    { a: "48%", v: "w-[22%]", s: "bg-amber-400" },
    { a: "70%", v: "w-[64%]", s: "bg-emerald-400" },
    { a: "40%", v: "w-[8%]", s: "bg-rose-400" },
    { a: "55%", v: "w-[47%]", s: "bg-emerald-400" },
  ];
  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-3 gap-2">
        {["1,284", "37", "96%"].map((v, i) => (
          <div key={v} className="rounded-xl bg-white/[0.04] p-3">
            <Bar w="50%" />
            <p className={`mt-2 text-lg font-bold ${i === 0 ? `bg-gradient-to-r ${g} bg-clip-text text-transparent` : "text-foreground"}`}>{v}</p>
          </div>
        ))}
      </div>
      {rows.map((r, i) => (
        <div key={i} className="fade-up flex items-center gap-3 rounded-xl bg-white/[0.04] px-3 py-2.5" style={{ animationDelay: `${200 + i * 80}ms` }}>
          <span className={`h-7 w-7 shrink-0 rounded-lg bg-gradient-to-br ${g} opacity-80`} />
          <Bar w={r.a} />
          <span className="ms-auto h-2 w-20 shrink-0 overflow-hidden rounded-full bg-white/10">
            <span className={`block h-full rounded-full ${r.v} ${r.s}`} />
          </span>
        </div>
      ))}
    </div>
  );
}

function ChartView({ g }: { g: string }) {
  const bars = [35, 55, 42, 70, 58, 88, 64, 95];
  return (
    <div>
      <div className="flex items-end justify-between">
        <div>
          <Bar w="5rem" />
          <p className="mt-2 text-3xl font-extrabold text-foreground">$48,210</p>
        </div>
        <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-semibold text-emerald-400">+24%</span>
      </div>
      <div className="mt-5 flex h-36 items-end gap-2 rounded-xl bg-white/[0.04] p-4">
        {bars.map((h, i) => (
          <span
            key={i}
            className={`bar-grow flex-1 rounded-t-md bg-gradient-to-t ${g} ${i === bars.length - 1 ? "" : "opacity-60"}`}
            style={{ height: `${h}%`, animationDelay: `${200 + i * 70}ms` }}
          />
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {[0, 1].map((i) => (
          <div key={i} className="flex items-center gap-2 rounded-xl bg-white/[0.04] p-3">
            <span className={`h-6 w-6 rounded-md bg-gradient-to-br ${g}`} />
            <Bar w="60%" />
          </div>
        ))}
      </div>
    </div>
  );
}

function KanbanView({ g }: { g: string }) {
  const cols = [3, 2, 2];
  return (
    <div className="grid grid-cols-3 gap-3">
      {cols.map((n, c) => (
        <div key={c} className="rounded-xl bg-white/[0.04] p-2.5">
          <div className="mb-2.5 flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-full bg-gradient-to-br ${g}`} />
            <Bar w="50%" />
          </div>
          <div className="space-y-2">
            {Array.from({ length: n }).map((_, i) => (
              <div
                key={i}
                className={`fade-up rounded-lg bg-card p-2.5 shadow-sm ring-1 ring-white/5 ${c === 1 && i === 0 ? "float-slow" : ""}`}
                style={{ animationDelay: `${200 + (c * 3 + i) * 70}ms` }}
              >
                <Bar w="80%" />
                <span className="mt-1.5 block"><Bar w="50%" className="bg-white/[0.06]" /></span>
                <span className="mt-2.5 flex items-center justify-between">
                  <span className={`h-4 w-4 rounded-full bg-gradient-to-br ${g} opacity-70`} />
                  <span className="text-[10px] font-semibold text-slate-400">{(c + 1) * 120 + i * 35}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function CalendarView({ g }: { g: string }) {
  const booked = new Set([2, 5, 8, 9, 13, 16, 20, 22, 23, 26]);
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <Bar w="6rem" />
        <span className="flex gap-1">
          <span className="h-6 w-6 rounded-md bg-white/[0.06]" />
          <span className="h-6 w-6 rounded-md bg-white/[0.06]" />
        </span>
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {Array.from({ length: 28 }).map((_, i) => (
          <span
            key={i}
            className={`fade-up grid aspect-square place-items-center rounded-lg text-[10px] font-semibold ${
              i === 16 ? `bg-gradient-to-br ${g} text-white shadow-md` : booked.has(i) ? "bg-white/10 text-slate-500" : "bg-white/[0.04] text-slate-400"
            }`}
            style={{ animationDelay: `${150 + i * 18}ms` }}
          >
            {i + 1}
          </span>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-3 rounded-xl bg-white/[0.04] p-3">
        <span className={`h-8 w-8 rounded-full bg-gradient-to-br ${g}`} />
        <span className="flex-1 space-y-1.5">
          <Bar w="60%" />
          <Bar w="35%" className="bg-white/[0.06]" />
        </span>
        <span className="text-xs font-bold text-slate-500">09:30</span>
      </div>
    </div>
  );
}

function PhoneView({ g }: { g: string }) {
  return (
    <div className="flex items-end justify-center gap-4">
      <div className="hidden w-48 rounded-2xl bg-white/[0.04] p-3 sm:block">
        <span className={`block h-16 rounded-xl bg-gradient-to-br ${g} opacity-80`} />
        <span className="mt-3 block space-y-1.5">
          <Bar w="80%" />
          <Bar w="60%" />
          <Bar w="70%" className="bg-white/[0.06]" />
        </span>
      </div>
      <div className="float-slow w-40 rounded-[1.75rem] border-[6px] border-slate-800 bg-card p-2.5 shadow-2xl">
        <span className="mx-auto mb-2 block h-1.5 w-10 rounded-full bg-slate-800" />
        <span className={`block h-20 rounded-xl bg-gradient-to-br ${g}`} />
        <span className="mt-2.5 grid grid-cols-2 gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="block h-10 rounded-lg bg-white/[0.06]" />
          ))}
        </span>
        <span className={`mt-2.5 block h-7 rounded-lg bg-gradient-to-r ${g}`} />
      </div>
    </div>
  );
}

/** Language-neutral illustrated preview, tinted with the product's colours. */
export default function ProductMockup({ id }: { id: string }) {
  const g = metaFor(id).gradient;
  const kind = kindFor[id] ?? "list";
  return (
    <div aria-hidden className="rounded-2xl border border-white/10 bg-card p-4 shadow-2xl shadow-slate-900/20 sm:p-5">
      <div className="mb-4 flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
        <span className="ms-3 h-5 flex-1 rounded-md bg-white/[0.06]" />
      </div>
      {kind === "list" && <ListView g={g} />}
      {kind === "chart" && <ChartView g={g} />}
      {kind === "kanban" && <KanbanView g={g} />}
      {kind === "calendar" && <CalendarView g={g} />}
      {kind === "phone" && <PhoneView g={g} />}
    </div>
  );
}
