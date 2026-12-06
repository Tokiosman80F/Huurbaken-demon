import { useTranslations } from "next-intl";

// ponytail: placeholder that proves messages load per locale; the real homepage is P2-13.
export default function Home() {
  const t = useTranslations("Hero");

  return (
    <main id="main" className="mx-auto max-w-[1200px] px-6 py-30">
      <h1 className="text-[40px] font-semibold leading-[1.05] tracking-[-0.02em] md:text-[64px]">
        {t("title")}
      </h1>
    </main>
  );
}
