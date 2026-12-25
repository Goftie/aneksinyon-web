"use client";
import { useEffect, useRef, useState } from "react";
import { company, links, offices, regions, tel } from "@/data/home";
import { landRows, serviceProvinces } from "@/data/thailand-map";
import { useLang } from "./lang";
import { Cta, PhoneIcon, Phrases } from "./ui";

type View = "all" | (typeof regions)[number]["id"];
type Province = (typeof serviceProvinces)[number];

// กรอบแผนที่ 440 x 700 · x, y = จุดบนแผนที่ที่อยากให้อยู่กลางกรอบ, k = กำลังขยาย
const CAMERA: Record<View, { x: number; y: number; k: number }> = {
  all: { x: 156, y: 320, k: 1 },
  north: { x: 142, y: 128, k: 2.1 },
  isan: { x: 212, y: 200, k: 1.9 },
  central: { x: 152, y: 288, k: 2.3 },
  south: { x: 108, y: 470, k: 1.8 },
};
// จังหวัดที่ป้ายชื่ออยู่ทางซ้ายของจุด เพื่อไม่ให้ทับกัน
const LEFT = new Set(["นครสวรรค์", "ราชบุรี", "ชัยภูมิ", "ระยอง", "นครราชสีมา"]);
const hq = serviceProvinces.find((p) => p.region === "hq")!;
const MOVE = "transition-transform duration-[1100ms] ease-(--ease-out-soft)";

// เชียงราย (สำนักงานใหญ่) นับอยู่ในภาคเหนือ ผลรวมทุกภาคจึงเท่ากับ 15
const inView = (p: Province, v: View) => v === "all" || p.region === v || (p === hq && v === "north");
const TABS = [{ id: "all" as View, short: "ทั่วประเทศ" }, ...regions].map((t) => ({ ...t, count: serviceProvinces.filter((p) => inView(p, t.id)).length }));
/** สัดส่วนความกว้างของแต่ละแท็บ ใช้คำนวณตำแหน่งแผ่นแดงที่เลื่อนตาม */
const WIDTHS = { th: [1.3, 0.9, 0.9, 1.6, 0.8], en: [0.8, 0.9, 1.3, 1.7, 0.9] };
const pct = (FR: number[], n: number) => (FR.slice(0, n).reduce((a, b) => a + b, 0) / FR.reduce((a, b) => a + b, 0)) * 100;
/** เส้นโค้งจากสำนักงานใหญ่ไปจังหวัดปลายทาง */
const route = (p: Province) => {
  const [dx, dy] = [p.x - hq.x, p.y - hq.y];
  const bend = dx > 20 ? 0.2 : -0.16;
  return `M${hq.x} ${hq.y}Q${hq.x + dx / 2 + dy * bend} ${hq.y + dy / 2 - dx * bend} ${p.x} ${p.y}`;
};

export function ServiceNetwork() {
  const { lang, t } = useLang();
  const FR = WIDTHS[lang];
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  const [view, setView] = useState<View>("all");
  const [picked, setPicked] = useState(hq.name);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.2 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const list = serviceProvinces.filter((p) => inView(p, view));
  const tab = TABS.findIndex((t) => t.id === view);
  const cam = CAMERA[view];
  const at = (x: number, y: number) => `translate(${220 + (x - cam.x) * cam.k}px, ${350 + (y - cam.y) * cam.k}px)`;
  const office = offices.find((o) => o.province === picked);
  const phone = office?.phones[0] ?? company.phone;

  const change = (v: View) => {
    setView(v);
    setPicked(v === "all" || v === "north" ? hq.name : serviceProvinces.find((p) => p.region === v)!.name);
  };

  return (
    <section id="service" ref={ref} className="relative overflow-hidden bg-subtle">
      <div className="wrap relative grid lg:grid-cols-[minmax(0,46fr)_minmax(0,54fr)] lg:grid-rows-[auto_1fr]">
        <div className="relative z-10 pt-16 max-md:text-center">
          <h2 className="h-section"><Phrases text={t("ศูนย์บริการและคลังอะไหล่ |ครอบคลุมทั่วประเทศ")} /></h2>
          <p className="mt-4 max-w-[60ch] text-muted lg:max-w-[52ch]">
            <Phrases text={t("สำนักงานใหญ่ที่เชียงรายเป็นศูนย์กลาง |พร้อมศูนย์บริการและคลังอะไหล่ |กระจายตาม 4 ภูมิภาค รวม 15 จังหวัด")} />
          </p>
          <div role="group" aria-label={t("เลือกภูมิภาค")} className="relative mt-7 grid max-w-[540px] rounded-sm bg-surface" style={{ gridTemplateColumns: FR.map((f) => `minmax(0,${f}fr)`).join(" ") }}>
            <span aria-hidden className="absolute inset-y-0 rounded-sm bg-brand transition-[left,width] duration-500 ease-(--ease-out-soft)" style={{ left: `${pct(FR, tab)}%`, width: `${pct(FR, tab + 1) - pct(FR, tab)}%` }} />
            {TABS.map((r) => (
              <button key={r.id} type="button" aria-pressed={r.id === view} aria-label={lang === "en" ? `${t(r.short)}: ${r.count} provinces` : `${r.short} ${r.count} จังหวัด`} onClick={() => change(r.id)} className="group relative flex flex-col items-center gap-1 px-1 py-3 text-ink transition-colors duration-300 hover:text-brand aria-pressed:text-surface">
                <span className="text-2xl leading-none font-bold tabular-nums sm:text-3xl">{r.count}</span>
                <span className="text-[13px] leading-tight font-medium max-[359px]:text-[11px] whitespace-nowrap text-muted transition-colors duration-300 group-hover:text-brand group-aria-pressed:text-surface sm:text-[15px]">{t(r.short)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="relative max-lg:-mx-5 max-lg:mt-8 max-lg:h-[600px] md:max-lg:-mx-10 md:max-lg:h-[760px] lg:row-span-2">
          <div className="map-stage absolute inset-y-0 left-0 w-full lg:w-[calc(100%+max(40px,(100vw-1360px)/2+40px))]">
            <svg viewBox="0 0 440 700" role="img" aria-label={`${t("แผนที่ศูนย์บริการ")}: ${list.map((p) => t(p.name)).join(", ")}`} className="absolute inset-0 size-full overflow-visible">
              <g className={MOVE} style={{ transform: `${at(0, 0)} scale(${cam.k})` }}>
                {landRows.map((d, i) => (
                  <path key={i} d={d} className="fill-land transition-opacity duration-500" style={{ opacity: seen ? 1 : 0, transitionDelay: `${i * 9}ms` }} />
                ))}
                {serviceProvinces.map((p) => {
                  const on = inView(p, view) || p === hq;
                  const color = p.name === picked || p === hq ? "fill-brand" : on ? "fill-accent" : "fill-accent/40";
                  return (
                    <path key={p.name} d={p.d} onClick={on ? () => setPicked(p.name) : undefined} className={`${color} transition-[fill,opacity] duration-500 ${on ? "cursor-pointer" : ""}`} style={{ opacity: seen ? 1 : 0 }} />
                  );
                })}
                {seen && list.filter((p) => p !== hq).map((p, i) => {
                  const d = route(p);
                  const on = p.name === picked;
                  return (
                    <g key={view + p.name} fill="none" className="pointer-events-none">
                      <path d={d} pathLength={1} strokeWidth={(on ? 2.4 : 1.2) / cam.k} className={`route-line ${on ? "stroke-brand" : "stroke-ink/45"}`} style={{ animationDelay: `${500 + i * 70}ms` }} />
                      <path d={d} pathLength={1} strokeWidth={4 / cam.k} className="route-run stroke-brand" style={{ animationDelay: `${1500 + i * 310}ms` }} />
                    </g>
                  );
                })}
              </g>
              {serviceProvinces.map((p) => {
                const on = seen && (inView(p, view) || (p === hq && view === "north"));
                const left = LEFT.has(p.name);
                const active = p.name === picked;
                return (
                  <g key={p.name} className={MOVE} style={{ transform: at(p.x, p.y) }}>
                    <g className={`transition-opacity duration-500 ${on ? "cursor-pointer" : "pointer-events-none opacity-0"}`} onClick={() => setPicked(p.name)}>
                      <circle r={active ? 6 : 4} strokeWidth={active ? 3 : 2} className={`fill-surface ${active ? "stroke-brand" : "stroke-ink"}`} />
                      <text x={left ? -10 : 10} y="4.5" textAnchor={left ? "end" : "start"} paintOrder="stroke" strokeWidth="4" strokeLinejoin="round" className={`stroke-subtle font-medium fill-ink ${view === "all" ? "text-[13px]" : "text-[16px]"}`}>
                        {t(p.name)}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        <div className="relative z-10 flex flex-col pt-5 lg:min-h-[724px]">
          <ul className="grid max-w-[540px] grid-cols-2 gap-2 sm:grid-cols-3">
            {list.map((p) => {
              const active = p.name === picked;
              return (
                <li key={view + p.name} className="chip-in" style={{ animationDelay: `${list.indexOf(p) * 25}ms` }}>
                  <button type="button" aria-pressed={active} onClick={() => setPicked(p.name)} className={`group flex h-10 w-full items-center rounded-sm bg-surface text-left font-medium whitespace-nowrap transition-colors hover:text-brand aria-pressed:text-brand aria-pressed:inset-ring-2 aria-pressed:inset-ring-brand lg:max-xl:gap-2 lg:max-xl:px-2 lg:max-xl:text-[13px] ${lang === "en" ? "gap-2 px-2.5 text-sm max-[359px]:gap-1.5 max-[359px]:px-2 max-[359px]:text-xs" : "gap-2.5 px-3 text-[15px]"}`}>
                    {/* สีจุดตรงกับสีบนแผนที่ */}
                    <span className={`size-2.5 shrink-0 ${active || p === hq ? "bg-brand" : "bg-accent"}`} />
                    {t(p.name)}
                  </button>
                </li>
              );
            })}
          </ul>
          <div aria-live="polite" className="mt-6 max-w-[540px] max-md:text-center">
            <p className="text-lg font-semibold">{office ? t(office.name) : `${t("ศูนย์บริการและคลังอะไหล่")} ${t(picked)}`}</p>
            <p className="text-[15px] text-muted">{t(office?.address ?? "นัดช่างและสอบถามอะไหล่ผ่านสำนักงานใหญ่")}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 max-md:justify-center">
              <a href={tel(phone)} className="inline-flex min-h-11 items-center gap-2 text-lg font-semibold hover:text-brand"><PhoneIcon />{phone}</a>
              <Cta href={links.offices} kind="outline">{t("ติดต่อศูนย์บริการใกล้คุณ")}</Cta>
            </div>
          </div>
          <div className={`relative mt-auto w-[min(100%,480px)] max-md:mx-auto md:-ml-2 pt-6 pb-5 transition-transform duration-[1600ms] ease-(--ease-out-soft) lg:-ml-10 lg:w-[480px] ${seen ? "" : "-translate-x-[130%]"}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/service-truck-cutout.webp" alt={t("รถบริการหลังการขาย ALPHA")} width={1067} height={636} className="relative h-auto w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
