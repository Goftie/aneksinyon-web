"use client";
import { useState } from "react";
import { slides } from "@/data/home";
import { useLang } from "./lang";
import { Cta, Photo, Phrases } from "./ui";

const num = (i: number) => String(i + 1).padStart(2, "0");
const shade = "absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-ink/5";

/** จอใหญ่: แผงเฉียงกดเพื่อขยาย · จอเล็ก: ปัดซ้าย-ขวา */
export function Hero() {
  const { lang, t } = useLang();
  const [active, setActive] = useState(0);
  return (
    <section aria-label={t("สินค้าแนะนำ")} className="overflow-hidden bg-ink text-surface">
      {/* desktop */}
      <div className="-mx-10 hidden h-[clamp(520px,calc(100svh-150px),680px)] gap-1.5 bg-surface lg:flex">
        {slides.map((s, i) => {
          const on = i === active;
          const last = i === slides.length - 1; // กว้างกว่าแผงอื่น เผื่อที่ให้ปุ่มติดต่อลอยมุมขวาล่าง
          const Title = i === 0 ? "h1" : "h2";
          return (
            <div key={s.name} className="group relative min-w-0 basis-0 -skew-x-6 overflow-hidden bg-ink transition-[flex-grow] duration-700 ease-out-soft" style={{ flexGrow: on ? 7.5 : i === 0 ? 1.7 : last ? 1.55 : 1 }}>
              <div className="absolute inset-y-0 -inset-x-12 skew-x-6">
                <Photo photo={s.photo} focus={s.focus} eager={i === 0} className="size-full object-cover" />
                <div className={shade} />
                {on && <div className="absolute inset-0 bg-gradient-to-r from-ink/60 to-transparent to-60%" />}
              </div>
              {on ? (
                <div className={`absolute bottom-0 left-0 w-[60vw] skew-x-6 pr-6 pb-12 ${i === 0 ? "pl-[calc(max(40px,(100vw-1280px)/2)+56px)]" : "pl-16"}`}>
                  {/* หน้าอังกฤษ ชื่อซ้ำกับหัวข้อ จึงซ่อน */}
{lang === "th" && <p className="font-medium">{s.name}</p>}
                  <Title className="mt-2 text-[clamp(1.875rem,3vw,2.875rem)] leading-[1.3] font-semibold"><Phrases text={t(s.title)} /></Title>
                  <p className="mt-3 max-w-[52ch] text-surface/90">{t(s.text)}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Cta href={s.cta.href}>{t(s.cta.label)}</Cta>
                    <Cta href="#quote" kind="onDark">{t("ขอใบเสนอราคา")}</Cta>
                  </div>
                </div>
              ) : (
                <button type="button" onClick={() => setActive(i)} className={`absolute inset-y-0 ${i === 0 ? "left-0" : "-left-9"} flex w-full skew-x-6 flex-col items-center justify-end pb-12 text-center ${last ? "pr-[calc(35.5%+8px)] pl-2" : "px-4"} focus-visible:outline-offset-[-6px]`}>
                  <span className="text-3xl font-semibold tabular-nums">{num(i)}</span>
                  <span className="mt-1 text-sm leading-snug font-medium text-balance">{t(s.name)}</span>
                  <span className="mt-4 h-1 w-8 bg-surface/50 transition-all group-hover:w-14 group-hover:bg-accent" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* mobile + tablet */}
      <div className="lg:hidden">
        <div
          className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto"
          onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        >
          {slides.map((s, i) => (
            <div key={s.name} className="relative flex h-[520px] w-full shrink-0 snap-start flex-col justify-end sm:h-[560px]">
              <Photo photo={s.photo} focus={s.focus} eager={i === 0} className="absolute inset-0 size-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/65 via-45% to-transparent to-85%" />
              <div className="wrap relative pb-6 max-md:flex max-md:flex-col max-md:items-center max-md:text-center">
                {/* หน้าอังกฤษ ชื่อซ้ำกับหัวข้อ จึงซ่อน */}
{lang === "th" && <p className="font-medium">{s.name}</p>}
                <h2 className="mt-1 max-w-[20ch] text-[1.75rem] leading-[1.35] font-semibold sm:text-4xl sm:leading-[1.3]"><Phrases text={t(s.title)} /></h2>
                <p className="mt-2 max-w-[46ch] text-balance text-surface/90">{t(s.text)}</p>
                <Cta href={s.cta.href} className="mt-5">{t(s.cta.label)}</Cta>
              </div>
            </div>
          ))}
        </div>
        <div className="wrap flex items-center gap-2 py-4" aria-hidden="true">
          {slides.map((s, i) => (
            <span key={s.name} className={`h-1 flex-1 -skew-x-[24deg] ${i === active ? "bg-accent" : "bg-surface/30"}`} />
          ))}
          <span className="ml-3 text-sm tabular-nums">{num(active)} / {num(slides.length - 1)}</span>
        </div>
      </div>
    </section>
  );
}
