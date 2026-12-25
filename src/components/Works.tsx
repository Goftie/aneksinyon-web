"use client";
import { links, works } from "@/data/home";
import { News } from "./News";
import { useLang } from "./lang";
import { MoreLink, Photo } from "./ui";

/** ผลงานส่งมอบ: ภาพใหญ่ 1 + เล็ก 4 ชื่ออยู่บนภาพ เห็นครบในจอเดียว */
export function Works() {
  const { lang, t } = useLang();
  return (
    <section id="works" className="py-16 lg:py-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2 max-md:flex-col max-md:items-center max-md:text-center">
          <h2 className="h-section max-w-[24ch]">{t("ส่งมอบเครื่องจักรให้หน่วยงานภาครัฐและท้องถิ่นทั่วประเทศ")}</h2>
          <MoreLink href={links.works}>{t("ดูผลงานทั้งหมด")}</MoreLink>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-2 lg:mt-12 lg:grid-cols-4 lg:grid-rows-2 lg:gap-3">
          {works.map((w, i) => (
            <li key={w.agency} className={i ? "" : "col-span-2 lg:row-span-2"}>
              <a href={links.works} className={`group relative block h-full overflow-hidden text-surface ${i ? "aspect-square sm:aspect-[4/3] lg:aspect-[5/4]" : "aspect-[4/3] lg:aspect-auto"}`}>
                <Photo photo={{ src: w.photo, alt: lang === "en" ? `${t(w.machine)} delivered to ${t(w.agency)}` : `ส่งมอบ${w.machine}ให้${w.agency}` }} focus={w.focus} className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-(--ease-out-soft) group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 via-40% to-transparent to-70%" />
                <span className={`absolute inset-x-0 bottom-0 ${i ? "p-3 sm:p-5" : "p-5 lg:p-8"}`}>
                  <span className={`block leading-snug font-semibold ${i ? "sm:text-lg" : "text-2xl lg:text-4xl lg:leading-snug"}`}>{t(w.agency)}</span>
                  <span className={`block ${i ? "text-sm" : "text-lg"}`}>{t(w.machine)} · {t(w.province)}</span>
                </span>
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
        <News />
      </div>
    </section>
  );
}
