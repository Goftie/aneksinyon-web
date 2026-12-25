"use client";
/* eslint-disable @next/next/no-img-element -- โลโก้ขนาดเล็ก ไม่ต้องผ่าน next/image */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { partnerBrands } from "@/data/home";
import { useLang } from "./lang";
import { Phrases } from "./ui";

/** โลโก้เป็นเทา แล้วสีจริงไล่ติดทีละแบรนด์ · ชี้หรือโฟกัสเพื่อหยุดที่แบรนด์นั้น */
export function PartnerBrands() {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [running, setRunning] = useState(false);
  const [held, setHeld] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setSeen(true);
      setRunning(e.isIntersecting);
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running || held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((n) => (n + 1) % partnerBrands.length), 2200);
    return () => clearInterval(t);
  }, [running, held]);

  return (
    <div ref={ref} id="brands" className="mt-20 lg:mt-28">
      <h3 className="text-center text-xl font-semibold lg:text-2xl">{t("ผู้แทนจำหน่ายแต่เพียงผู้เดียวในไทย")}</h3>
      <ul className="mt-6 grid grid-cols-2 gap-y-8 lg:mt-10 lg:grid-cols-4" onPointerLeave={() => setHeld(false)}>
        {partnerBrands.map((b, i) => {
          const on = i === active;
          return (
            <li
              key={b.name}
              onPointerEnter={() => { setActive(i); setHeld(true); }}
              className={`flex flex-col items-center text-center transition-[opacity,translate] duration-700 ease-(--ease-out-soft) ${seen ? "" : "translate-y-8 opacity-0"}`}
              style={{ transitionDelay: seen ? `${i * 110}ms` : undefined }}
            >
              <span className={`flex h-24 items-center transition-[filter,opacity,scale] duration-700 ease-(--ease-out-soft) motion-reduce:opacity-100 motion-reduce:grayscale-0 ${on ? "scale-110" : "opacity-40 grayscale"}`}>
                <img src={b.logo} alt={b.name} width={b.w} height={b.h} loading="lazy" style={{ "--w": `${b.w}px` } as CSSProperties} className="h-auto w-[calc(var(--w)*0.8)] md:w-[calc(var(--w)*1.15)]" />
              </span>
              <span className={`mt-1 max-w-[24ch] text-[15px] leading-snug transition-colors duration-700 ${on ? "text-ink" : "text-muted"}`}><Phrases text={t(b.text)} /></span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
