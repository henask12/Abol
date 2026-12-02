import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/i18n/metadata";
import { CtaBanner } from "@/components/shared";
import SolutionsCommand from "@/components/SolutionsCommand";
import ProductExplorer from "@/components/ProductExplorer";
import ModuleHub from "@/components/ModuleHub";
import Faq from "@/components/Faq";

export async function generateMetadata({ params }: PageProps<"/[lang]/solutions">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return pageMetadata(lang, "/solutions", dict.solutionsPage.subtitle, dict.nav.solutions);
}

export default async function Solutions({ params }: PageProps<"/[lang]/solutions">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-surface">
        <div className="bg-grid absolute inset-0" aria-hidden />
        <div aria-hidden className="blob pointer-events-none absolute -top-24 start-[10%] h-80 w-80 rounded-full bg-brand/25 blur-3xl" />
        <div aria-hidden className="blob blob-delay pointer-events-none absolute -bottom-24 end-[10%] h-80 w-80 rounded-full bg-cyan/15 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-5 pb-20 pt-14 text-center sm:pb-24 sm:pt-20">
          <p className="blur-in glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-foreground/80">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_10px_2px] shadow-cyan/60" />
            {dict.solutionsPage.search.label}
          </p>
          <h1 className="blur-in mt-6 text-4xl font-bold tracking-tight [animation-delay:80ms] sm:text-6xl">
            <span className="text-gradient-animated">{dict.solutionsPage.title}</span>
          </h1>
          <p className="blur-in mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted [animation-delay:160ms]">
            {dict.solutionsPage.subtitle}
          </p>
          <div className="blur-in [animation-delay:240ms]">
            <SolutionsCommand lang={lang} items={dict.products.items} copy={dict.solutionsPage.search} />
          </div>
        </div>
      </section>

      <div className="bg-surface">
        <ProductExplorer
          lang={lang}
          products={dict.products}
          labels={{ includes: dict.solutionsPage.includes, cta: dict.solutionsPage.cta }}
        />
      </div>

      <ModuleHub copy={dict.solutionsPage.together} products={dict.products.items} />

      <Faq lang={lang} dict={dict.faq} />

      <CtaBanner lang={lang} dict={dict} />
    </>
  );
}
