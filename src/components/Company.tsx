"use client";
import { alphaPoints, links } from "@/data/home";
import { useLang } from "./lang";
import { Cta, MoreLink, Photo, Phrases } from "./ui";

/** บริษัท + แบรนด์ ALPHA รวมเป็น section เดียว */
export function Company() {
  const { t } = useLang();
  return (
    <section id="about" className="pt-16 pb-4 lg:pt-24 lg:pb-8">
      <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="lg:py-4">
          <h2 className="h-section max-md:text-center"><Phrases text={t("จากช่างเครื่องจักรกลหนัก |สู่เจ้าของแบรนด์ ALPHA")} /></h2>
          <p className="mt-5 max-w-[60ch] text-muted">
            {t("เริ่มจากคุณเอนก พรมแตง อดีตวิศวกรผู้ดูแลเครื่องจักรกลหนักให้ Union Oil, Thai Rock, Cat และ Komatsu ก่อนก่อตั้ง “ชัยแทรกเตอร์” ที่เชียงราย วันนี้เราเป็นเจ้าของ ALPHA แบรนด์เครื่องจักรกลหนักที่จดลิขสิทธิ์ในประเทศไทย และเป็น Service Partner ของ Massey Ferguson, Nagano และ CLAAS")}
          </p>
          <dl className="mt-7 border-b border-line">
            {alphaPoints.map((p) => (
              <div key={p.title} className="grid gap-x-6 border-t border-line py-3 sm:grid-cols-[210px_1fr]">
                <dt className="font-semibold">{p.title}</dt>
                <dd className="text-muted">{t(p.text)}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-7 flex flex-wrap items-center max-md:justify-center gap-x-7 gap-y-2">
            <Cta href={links.alpha}>{t("ดูสินค้า ALPHA")}</Cta>
            <MoreLink href={links.about}>{t("อ่านประวัติบริษัท")}</MoreLink>
          </div>
        </div>
        <Photo photo={{ src: "/img/alpha-lineup.jpg", alt: "รถขุด รถตักล้อยาง รถบด และรถเกรด ALPHA จอดเรียงกัน" }} focus="50% 78%" className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-0 lg:min-h-full" />
      </div>
    </section>
  );
}
