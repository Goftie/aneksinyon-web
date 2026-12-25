"use client";
import { createContext, useContext, useEffect, type ReactNode } from "react";
import { en } from "@/data/en";

export type Lang = "th" | "en";
const LangContext = createContext<Lang>("th");
const KEY = "lang-scroll";

/** t("ข้อความไทย") คืนข้อความตามภาษาของหน้า · คำแปลอยู่ใน src/data/en.ts */
export function useLang() {
  const lang = useContext(LangContext);
  return { lang, t: (th: string) => (lang === "en" ? en[th] ?? th : th) };
}
export function T({ children }: { children: string }) {
  return useLang().t(children);
}

/** จำส่วนที่อ่านอยู่ก่อนสลับภาษา หน้าใหม่จะเปิดที่เดิม */
export function rememberPlace() {
  const at = [...document.querySelectorAll<HTMLElement>("main > section")].findLast((s) => s.getBoundingClientRect().top <= innerHeight / 3);
  try {
    if (at) sessionStorage.setItem(KEY, JSON.stringify([[...at.parentElement!.children].indexOf(at), at.getBoundingClientRect().top]));
  } catch {}
}

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      const saved = sessionStorage.getItem(KEY);
      if (!saved) return;
      sessionStorage.removeItem(KEY);
      const [index, top] = JSON.parse(saved);
      const section = document.querySelectorAll("main > section")[index];
      const restore = () => section && scrollTo({ top: scrollY + section.getBoundingClientRect().top - top, behavior: "instant" });
      restore();
      // หน้ายังจัดวางไม่เสร็จตอนเริ่ม จึงจัดตำแหน่งอีกครั้งเมื่อโหลดครบ
      if (document.readyState !== "complete") addEventListener("load", () => requestAnimationFrame(restore), { once: true });
    } catch {}
  }, [lang]);
  return <LangContext value={lang}><div lang={lang}>{children}</div></LangContext>;
}
