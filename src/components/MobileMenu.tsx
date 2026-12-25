"use client";
import { useEffect, useState } from "react";
import { categories, nav } from "@/data/home";
import { LangSwitch } from "./LangSwitch";
import { useLang } from "./lang";
import { Arrow, Cta, Photo } from "./ui";

/** เมนูเต็มจอ (มือถือและแท็บเล็ต): ภาษา > เมนูหลัก > ปุ่มขอใบเสนอราคา · ช่องทางติดต่ออยู่ที่ปุ่มลอย StickyContact */
export function MobileMenu({ onClose }: { onClose: () => void }) {
  const { t } = useLang();
  const [sub, setSub] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => { root.style.overflow = ""; };
  }, []);

  const row = "flex min-h-13 w-full items-center justify-between gap-4 text-left text-xl font-medium transition-colors hover:text-brand";
  return (
    <div className="absolute inset-x-0 top-full flex h-[calc(100dvh-72px)] flex-col overflow-y-auto overscroll-contain bg-surface xl:hidden">
      <div className="wrap pt-4 md:hidden"><LangSwitch inline /></div>
      <nav aria-label={t("เมนูหลัก")} className="wrap pt-4 pb-6">
        <ul>
          {nav.map((item, i) => {
            const isProducts = item.href === "#products";
            const open = sub === item.label;
            if (!item.children && !isProducts) {
              return <li key={item.label}><a href={item.href} onClick={onClose} aria-current={i === 0 ? "page" : undefined} className={`${row} aria-[current=page]:text-brand`}>{t(item.label)}</a></li>;
            }
            return (
              <li key={item.label}>
                <button type="button" aria-expanded={open} onClick={() => setSub(open ? null : item.label)} className={`${row} ${open ? "text-brand" : ""}`}>
                  {t(item.label)}
                  <span className={`text-muted transition-transform duration-300 ${open ? "-rotate-90" : "rotate-90"}`}><Arrow /></span>
                </button>
                <div className={`grid transition-[grid-template-rows,visibility] duration-300 ease-(--ease-out-soft) ${open ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    {isProducts ? (
                      <ul className="grid grid-cols-2 gap-2 pt-1 pb-4 md:grid-cols-3">
                        {categories.map((c) => (
                          <li key={c.id}>
                            <a href="#products" onClick={onClose} className="flex min-h-14 items-center gap-2.5 rounded-sm bg-subtle px-3 py-2 text-[15px] leading-snug text-balance">
                              <Photo photo={{ src: c.icon, alt: "" }} className="size-8 shrink-0 object-contain mix-blend-multiply" />
                              {t(c.name)}
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <ul className="mb-3 rounded-sm bg-subtle px-4 py-1.5">
                        {item.children?.map((s) => <li key={s.label}><a href={s.href} onClick={onClose} className="flex min-h-11 items-center">{t(s.label)}</a></li>)}
                      </ul>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <div onClick={onClose} className="mt-5 md:hidden"><Cta href="#quote" className="w-full">{t("ขอใบเสนอราคา")}</Cta></div>
      </nav>
    </div>
  );
}
