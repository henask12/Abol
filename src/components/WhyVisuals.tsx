import { Check, Cloud, Database, Headset, KeyRound, ShieldCheck } from "lucide-react";
import { metaFor } from "./product-meta";

function Modules() {
  const rows = [
    { id: "inventory", w: "max-w-[60%]" },
    { id: "sales", w: "max-w-[45%]" },
    { id: "school", w: "max-w-[70%]" },
  ];
  return (
    <div className="w-full max-w-sm space-y-3">
      {rows.map((r, i) => {
        const m = metaFor(r.id);
        const Icon = m.icon;
        return (
          <div
            key={r.id}
            className="flex items-center gap-3 rounded-2xl bg-card p-3 shadow-sm ring-1 ring-line transition duration-500 group-hover:translate-x-1"
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <span className={`grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br ${m.gradient} text-white`}>
              <Icon className="h-4 w-4" />
            </span>
            <span className={`h-2 flex-1 rounded-full bg-white/10 ${r.w}`} />
            <span
              className="toggle relative ms-auto h-5 w-9 shrink-0 rounded-full bg-white/15"
              style={{ animationDelay: `${i * 0.9}s` }}
            >
              <span className="absolute start-0.5 top-0.5 h-4 w-4 rounded-full bg-card shadow" />
            </span>
          </div>
        );
      })}
    </div>
  );
}

function Onboarding() {
  return (
    <div className="w-full max-w-[15rem]">
      <div className="relative flex items-center justify-between">
        <div className="absolute inset-x-4 top-1/2 h-1 -translate-y-1/2 rounded-full bg-white/10">
          <div className="fill-loop h-full rounded-full bg-gradient-to-r from-brand to-accent" />
        </div>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="pop relative grid h-10 w-10 place-items-center rounded-full bg-card text-accent shadow-md ring-1 ring-line"
            style={{ animationDelay: `${i * 0.9}s` }}
          >
            <Check className="h-5 w-5" strokeWidth={3} />
          </span>
        ))}
      </div>
      <div className="mt-6 space-y-2 rounded-2xl bg-card p-4 shadow-sm ring-1 ring-line">
        <span className="block h-2 w-3/4 rounded-full bg-white/10" />
        <span className="block h-2 w-1/2 rounded-full bg-white/10" />
        <span className="mt-3 block h-7 w-24 rounded-lg bg-brand" />
      </div>
    </div>
  );
}

function Security() {
  return (
    <div className="relative grid h-40 w-40 place-items-center">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="pulse-ring absolute inset-0 rounded-full border-2 border-brand/30"
          style={{ animationDelay: `${i}s` }}
        />
      ))}
      <span className="relative grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-brand to-accent text-white shadow-xl shadow-brand/30">
        <ShieldCheck className="h-10 w-10" />
      </span>
      {[
        { I: KeyRound, pos: "-start-2 top-4" },
        { I: Database, pos: "-end-3 top-10" },
        { I: Cloud, pos: "bottom-0 start-6" },
      ].map(({ I, pos }) => (
        <span key={pos} className={`absolute ${pos} grid h-9 w-9 place-items-center rounded-xl bg-card text-muted shadow-md ring-1 ring-line`}>
          <I className="h-4 w-4" />
        </span>
      ))}
    </div>
  );
}

function Support() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex items-end gap-2">
        <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-pink-500 to-rose-500 text-white">
          <Headset className="h-4 w-4" />
          <span className="absolute -bottom-0.5 -end-0.5 h-3 w-3 rounded-full border-2 border-card bg-emerald-400" />
        </span>
        <span className="space-y-1.5 rounded-2xl rounded-bl-sm bg-card px-4 py-3 shadow-sm ring-1 ring-line">
          <span className="block h-2 w-40 rounded-full bg-white/10" />
          <span className="block h-2 w-24 rounded-full bg-white/10" />
        </span>
      </div>
      <div className="flex justify-end">
        <span className="space-y-1.5 rounded-2xl rounded-br-sm bg-brand px-4 py-3 shadow-md shadow-brand/20 transition duration-500 group-hover:-translate-x-1">
          <span className="block h-2 w-32 rounded-full bg-white/60" />
          <span className="block h-2 w-20 rounded-full bg-white/40" />
        </span>
      </div>
      <div className="flex items-end gap-2">
        <span className="h-9 w-9 shrink-0" />
        <span className="typing flex gap-1 rounded-2xl rounded-bl-sm bg-card px-4 py-3.5 shadow-sm ring-1 ring-line">
          <span className="h-2 w-2 rounded-full bg-white/40" />
          <span className="h-2 w-2 rounded-full bg-white/40" />
          <span className="h-2 w-2 rounded-full bg-white/40" />
        </span>
      </div>
    </div>
  );
}

export const whyVisuals = [Modules, Onboarding, Security, Support];
