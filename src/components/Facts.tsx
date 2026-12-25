"use client";
import { useEffect, useRef, useState } from "react";
import { facts, links } from "@/data/home";
import { useLang } from "./lang";

const HREF = [links.about, "#service", "#products", "#brands"];

/** แถวตัวเลขใต้ Hero: ตัวเลขใหญ่ คำอธิบายอยู่ข้าง ๆ นับขึ้นครั้งเดียวตอนเลื่อนมาถึง */
export function Facts() {
  const { lang, t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const [part, setPart] = useState(1);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, Math.max(0, (t - t0) / 1200));
        setPart(1 - (1 - k) ** 3);
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={ref} aria-label={t("Aneksinyon ในตัวเลข")} className="bg-subtle">
      <ul className="mx-auto grid max-w-[1360px] grid-cols-2 lg:grid-cols-4 lg:px-10 lg:py-12">
        {facts.map((f, i) => (
          <li key={f.label} className="border-line max-lg:odd:border-r max-lg:nth-[n+3]:border-t lg:not-first:border-l">
            <a href={HREF[i]} className="group flex h-full items-center justify-center gap-x-4 gap-y-3 px-3 py-7 max-sm:flex-col max-sm:text-center lg:py-2">
              <span className="sr-only">{f.value} {t(f.unit)} {t(f.label).replace("|", lang === "en" ? " " : "")}</span>
              <span aria-hidden className="text-[60px] leading-[0.8] font-bold tracking-tighter text-brand tabular-nums xl:text-[92px]">
                {Math.round(Number(f.value) * part)}
              </span>
              <span aria-hidden>
                <span className="block text-xl leading-tight font-semibold transition-colors group-hover:text-brand xl:text-2xl">{t(f.unit)}</span>
                <span className="mt-1 block text-sm leading-snug text-muted xl:text-[15px]">
                  {t(f.label).split("|").map((t) => <span key={t} className="block whitespace-nowrap">{t}</span>)}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
