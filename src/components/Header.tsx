"use client";
import { useState } from "react";
import { categories, company, nav } from "@/data/home";
import { LangSwitch } from "./LangSwitch";
import { MobileMenu } from "./MobileMenu";
import { useLang } from "./lang";
import { CloseIcon, Cta, MenuIcon, Photo, SearchIcon } from "./ui";

export function Header() {
  const { t } = useLang();
  const [open, setOpen] = useState<"menu" | "search" | null>(null);
  const toggle = (k: "menu" | "search") => setOpen(open === k ? null : k);
  const iconBtn = "grid size-11 place-items-center rounded-sm hover:bg-subtle";

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface" onKeyDown={(e) => e.key === "Escape" && setOpen(null)}>
      <div className="wrap flex h-[72px] items-center gap-8 min-[1400px]:gap-12">
        <a href="#main" aria-label={t("Aneksinyon หน้าหลัก")} className="shrink-0">
          {/* ไฟล์โลโก้มีขอบว่างซ้ายขวา จึงครอปให้ตัวโลโก้ชิดแนวเนื้อหา */}
          <Photo eager photo={{ src: company.logo, alt: "ALPHA" }} className="h-12 w-16 object-cover text-xs font-bold text-brand md:h-13 md:w-[72px]" />
        </a>

        <nav aria-label={t("เมนูหลัก")} className="hidden xl:block">
          <ul className="flex gap-5 text-lg font-medium whitespace-nowrap min-[1400px]:gap-7">
            {nav.map((item, i) => {
              const sub = item.label === "สินค้ารวม" ? categories.map((c) => ({ label: t(c.name), href: "#products" })) : item.children;
              return (
                <li key={item.label} className="group relative">
                  <a href={item.href} aria-current={i === 0 ? "page" : undefined} className="flex h-[72px] items-center border-b-[3px] border-transparent pt-[3px] hover:text-brand aria-[current=page]:border-brand">
                    {t(item.label)}
                  </a>
                  {/* การ์ดลอยซ้อนทับขอบล่าง navbar เล็กน้อย เลื่อนลงมาพร้อมจาง ปิดช้า 120ms กันเมาส์หลุด */}
                  {sub && (
                    <ul className="invisible absolute top-[calc(100%-10px)] -left-5 min-w-60 -translate-y-2 rounded-md bg-surface p-2 text-base opacity-0 shadow-float transition-[opacity,translate,visibility] delay-120 duration-250 ease-(--ease-out-soft) group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus-within:delay-0 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-hover:delay-0 motion-reduce:translate-y-0">
                      {sub.map((s) => (
                        <li key={s.label}>
                          <a href={s.href} className="flex min-h-11 items-center rounded-sm px-3 transition-colors hover:bg-subtle hover:text-brand">{t(s.label)}</a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1 max-xl:-mr-2.5">
          <button type="button" className={iconBtn} aria-label={t("ค้นหา")} aria-expanded={open === "search"} onClick={() => toggle("search")}>
            <SearchIcon />
          </button>
          <div className="max-md:hidden"><LangSwitch /></div>
          <Cta href="#quote" className="ml-2 max-md:hidden">{t("ขอใบเสนอราคา")}</Cta>
          <button type="button" className={`${iconBtn} xl:hidden`} aria-label={t(open === "menu" ? "ปิดเมนู" : "เปิดเมนู")} aria-expanded={open === "menu"} onClick={() => toggle("menu")}>
            {open === "menu" ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open === "search" && (
        <div className="absolute inset-x-0 top-full border-y border-line bg-surface py-5">
          <form className="wrap flex gap-3" onSubmit={(e) => e.preventDefault()}>
            <input autoFocus type="search" aria-label={t("ค้นหาสินค้า")} placeholder={t("ค้นหาชื่อเครื่องจักร เช่น รถขุด")} className="h-12 min-w-0 flex-1 rounded-sm border border-line px-4" />
            <button className="rounded-sm bg-brand px-6 font-semibold text-surface hover:bg-brand-dark">{t("ค้นหา")}</button>
          </form>
        </div>
      )}

      {open === "menu" && <MobileMenu onClose={() => setOpen(null)} />}
    </header>
  );
}
