import { Suspense } from "react";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import QuoteForm from "@/components/QuoteForm";
import ContactChannels from "@/components/ContactChannels";
import Faq from "@/components/Faq";
import { pageMetadata } from "@/i18n/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/quote">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return pageMetadata(lang, "/quote", dict.quote.subtitle, dict.quote.title);
}

export default async function Quote({ params }: PageProps<"/[lang]/quote">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const q = dict.quote;

  return (
    <section className="relative overflow-clip">
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-5 lg:py-24">
        <div className="lg:col-span-2">
          <h1 className="blur-in text-4xl font-bold tracking-tight sm:text-6xl">
            <span className="text-gradient-animated">{q.title}</span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{q.subtitle}</p>
          <div className="mt-10 rounded-2xl border border-line bg-card p-6 shadow-sm">
            <h2 className="font-semibold">{q.side.title}</h2>
            <ol className="mt-4 space-y-4">
              {q.side.points.map((p, i) => (
                <li key={p} className="flex gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="text-muted">{p}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-6">
            <ContactChannels labels={dict.contact} />
          </div>
        </div>
        <div className="glow-border glass self-start rounded-3xl p-6 shadow-[0_30px_80px_-30px_rgba(124,92,255,0.5)] sm:p-9 lg:sticky lg:top-24 lg:col-span-3">
          <Suspense>
            <QuoteForm
              dict={q}
              products={dict.products.items.map(({ id, name }) => ({ id, name }))}
            />
          </Suspense>
        </div>
      </div>
      <div className="relative border-t border-line bg-surface">
        <Faq lang={lang} dict={dict.faq} />
      </div>
    </section>
  );
}
