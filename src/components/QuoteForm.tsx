"use client";

import { useActionState, useState, type KeyboardEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Lightbulb, Loader2, Send, Sparkles } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { submitQuote, type QuoteState } from "@/app/[lang]/quote/actions";
import { metaFor } from "./product-meta";

const field =
  "mt-1.5 w-full rounded-xl border bg-white/[0.04] px-4 py-3 text-foreground outline-none transition placeholder:text-muted/70 focus:border-cyan/60 focus:bg-white/[0.06] focus:ring-4 focus:ring-cyan/10";
const label = "block text-sm font-medium text-foreground/90";
const CUSTOM = "custom";
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export default function QuoteForm({
  dict,
  products,
}: {
  dict: Dictionary["quote"];
  products: { id: string; name: string }[];
}) {
  const w = dict.wizard;
  const [state, action, pending] = useActionState<QuoteState, FormData>(submitQuote, { status: "idle" });
  const initial = useSearchParams().get("interest") ?? "";
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<Set<string>>(
    () => new Set(initial === CUSTOM || products.some((p) => p.id === initial) ? [initial] : []),
  );
  const [v, setV] = useState({ company: "", name: "", email: "", message: "" });
  const [showErrors, setShowErrors] = useState(false);

  const invalid = {
    picked: picked.size === 0,
    company: !v.company.trim(),
    name: !v.name.trim(),
    email: !emailOk(v.email),
    message: !v.message.trim(),
  };
  const stepInvalid = [invalid.picked, invalid.company, invalid.name || invalid.email || invalid.message];
  const err = (bad: boolean) => (showErrors && bad ? "border-rose-400/70 ring-4 ring-rose-500/10" : "border-white/10");

  const toggle = (id: string) =>
    setPicked((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const next = () => {
    if (stepInvalid[step]) {
      setShowErrors(true);
      return;
    }
    setShowErrors(false);
    setStep((s) => Math.min(s + 1, 2));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLFormElement>) => {
    if (e.key === "Enter" && step < 2 && (e.target as HTMLElement).tagName !== "TEXTAREA") {
      e.preventDefault();
      next();
    }
  };

  const interestValue = [...picked]
    .map((id) => (id === CUSTOM ? dict.customOption : products.find((p) => p.id === id)?.name ?? id))
    .join(", ");

  if (state.status === "success") {
    return (
      <div role="status" className="relative overflow-hidden py-14 text-center">
        <div className="relative mx-auto grid h-24 w-24 place-items-center">
          {[0, 1, 2].map((i) => (
            <span key={i} className="pulse-ring absolute inset-0 rounded-full border-2 border-accent/50" style={{ animationDelay: `${i * 0.8}s` }} />
          ))}
          <span className="relative grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-accent to-cyan text-slate-950 shadow-[0_0_60px_-6px] shadow-accent">
            <Check className="h-10 w-10" strokeWidth={3} />
          </span>
        </div>
        <p className="blur-in mx-auto mt-8 max-w-md text-xl font-semibold text-foreground">{dict.success}</p>
        <Sparkles aria-hidden className="float-slow absolute end-10 top-6 h-6 w-6 text-cyan/60" />
        <Sparkles aria-hidden className="float-slow-delayed absolute start-12 bottom-10 h-5 w-5 text-brand/70" />
      </div>
    );
  }

  return (
    <form action={action} onKeyDown={onKeyDown} noValidate>
      {/* Progress */}
      <ol className="grid grid-cols-3 gap-2">
        {w.steps.map((s, i) => (
          <li key={s}>
            <button
              type="button"
              onClick={() => (i < step ? setStep(i) : undefined)}
              disabled={i > step}
              className="w-full text-start disabled:cursor-default"
            >
              <span className="block h-1.5 overflow-hidden rounded-full bg-white/10">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-brand to-cyan transition-all duration-700"
                  style={{ width: i < step ? "100%" : i === step ? "50%" : "0%" }}
                />
              </span>
              <span className={`mt-2 flex items-center gap-1.5 text-xs font-semibold ${i <= step ? "text-foreground" : "text-muted"}`}>
                <span
                  className={`grid h-5 w-5 place-items-center rounded-full text-[10px] ${
                    i < step ? "bg-accent text-slate-950" : i === step ? "bg-white text-slate-900" : "bg-white/10"
                  }`}
                >
                  {i < step ? <Check className="h-3 w-3" strokeWidth={3} /> : i + 1}
                </span>
                <span className="truncate">{s}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      <h2 key={`t${step}`} className="blur-in mt-8 text-2xl font-bold tracking-tight sm:text-3xl">
        {w.titles[step]}
      </h2>

      {/* Step 1 — needs */}
      <div hidden={step !== 0} className="wizard-in mt-6">
        <p className="text-sm text-muted">{w.pick}</p>
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {[...products, { id: CUSTOM, name: dict.customOption }].map((p, i) => {
            const on = picked.has(p.id);
            const meta = p.id === CUSTOM ? null : metaFor(p.id);
            const Icon = meta?.icon ?? Lightbulb;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(p.id)}
                className={`fade-up group relative flex flex-col items-start gap-3 rounded-2xl border p-4 text-start text-sm font-medium transition duration-300 ${
                  on
                    ? "border-cyan/60 bg-cyan/10 text-foreground shadow-[0_0_30px_-10px] shadow-cyan"
                    : `${showErrors && invalid.picked ? "border-rose-400/50" : "border-white/10"} bg-white/[0.03] text-foreground/85 hover:border-white/25 hover:bg-white/[0.06]`
                }`}
                style={{ animationDelay: `${i * 35}ms` }}
              >
                <span
                  className={`grid h-10 w-10 place-items-center rounded-xl text-white transition group-hover:scale-110 ${
                    meta ? `bg-gradient-to-br ${meta.gradient}` : "bg-gradient-to-br from-amber-400 to-orange-500"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="leading-snug">{p.name}</span>
                <span
                  className={`absolute end-3 top-3 grid h-5 w-5 place-items-center rounded-full transition ${
                    on ? "scale-100 bg-cyan text-slate-950" : "scale-75 bg-white/10 text-transparent"
                  }`}
                >
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
              </button>
            );
          })}
        </div>
        <input type="hidden" name="interest" value={interestValue} />
      </div>

      {/* Step 2 — business */}
      <div hidden={step !== 1} className="wizard-in mt-6 space-y-5">
        <div>
          <label htmlFor="company" className={label}>{dict.company}</label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            value={v.company}
            onChange={(e) => setV({ ...v, company: e.target.value })}
            aria-invalid={showErrors && invalid.company}
            className={`${field} ${err(invalid.company)}`}
          />
        </div>
        <div>
          <label htmlFor="country" className={label}>{dict.country}</label>
          <input id="country" name="country" autoComplete="country-name" className={`${field} border-white/10`} />
        </div>
        <fieldset>
          <legend className={label}>{dict.size}</legend>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {dict.sizeOptions.map((o, i) => (
              <label key={o} className="cursor-pointer">
                <input type="radio" name="size" value={o} defaultChecked={i === 0} className="peer sr-only" />
                <span className="block rounded-xl border border-white/10 bg-white/[0.03] py-3 text-center text-sm font-semibold text-foreground/80 transition peer-checked:border-cyan/60 peer-checked:bg-cyan/10 peer-checked:text-foreground peer-checked:shadow-[0_0_24px_-10px] peer-checked:shadow-cyan peer-focus-visible:ring-2 peer-focus-visible:ring-cyan">
                  {o}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Step 3 — contact */}
      <div hidden={step !== 2} className="wizard-in mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={label}>{dict.name}</label>
            <input
              id="name"
              name="name"
              autoComplete="name"
              value={v.name}
              onChange={(e) => setV({ ...v, name: e.target.value })}
              aria-invalid={showErrors && invalid.name}
              className={`${field} ${err(invalid.name)}`}
            />
          </div>
          <div>
            <label htmlFor="email" className={label}>{dict.email}</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={v.email}
              onChange={(e) => setV({ ...v, email: e.target.value })}
              aria-invalid={showErrors && invalid.email}
              className={`${field} ${err(invalid.email)}`}
            />
          </div>
        </div>
        <div>
          <label htmlFor="phone" className={label}>{dict.phone}</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={`${field} border-white/10`} />
        </div>
        <div>
          <label htmlFor="message" className={label}>{dict.message}</label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder={dict.messagePlaceholder}
            value={v.message}
            onChange={(e) => setV({ ...v, message: e.target.value })}
            aria-invalid={showErrors && invalid.message}
            className={`${field} ${err(invalid.message)}`}
          />
        </div>
        <p className="text-xs text-muted">{dict.privacy}</p>
      </div>

      {/* Honeypot for bots */}
      <div className="hidden" aria-hidden>
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {(showErrors && stepInvalid[step]) || state.status === "error" ? (
        <p role="alert" className="mt-5 rounded-xl bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
          {state.status === "error" ? dict.error : w.required}
        </p>
      ) : null}

      <div className="mt-8 flex items-center justify-between gap-3 border-t border-white/10 pt-6">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => {
              setShowErrors(false);
              setStep((s) => s - 1);
            }}
            className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-muted transition hover:bg-white/5 hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
            {w.back}
          </button>
        ) : (
          <span />
        )}

        {step < 2 ? (
          <button
            type="button"
            onClick={next}
            className="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-slate-900 transition hover:bg-cyan-100"
          >
            {w.next}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={pending}
            onClick={(e) => {
              if (stepInvalid[2]) {
                e.preventDefault();
                setShowErrors(true);
              }
            }}
            className="shine inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand to-cyan px-6 py-3.5 font-semibold text-white shadow-[0_0_40px_-10px] shadow-brand transition disabled:opacity-70"
          >
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {pending ? dict.sending : dict.submit}
          </button>
        )}
      </div>
    </form>
  );
}
