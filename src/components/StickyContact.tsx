"use client";
import { useEffect, useRef, useState } from "react";
import { channels, type Channel } from "./channels";
import { useLang } from "./lang";
import { Arrow, ChatIcon } from "./ui";

/** ไอคอนหนึ่งช่องทาง: เมาส์ชี้ หรือแตะบนมือถือ แล้วยืดออกทางซ้ายเป็นแถบข้อมูล (แตะซ้ำเพื่อเก็บ) */
function Tile({ c, open, onOpen }: { c: Channel; open: boolean; onOpen: (open: boolean) => void }) {
  const { t } = useLang();
  const touch = useRef(false);
  const icon = `grid size-12 shrink-0 place-items-center ${c.color}`;
  const onFocus = (e: React.FocusEvent) => e.currentTarget.matches(":focus-visible") && onOpen(true);
  return (
    <li
      className="flex w-max items-center rounded-sm bg-surface shadow-float"
      onPointerDown={(e) => { touch.current = e.pointerType !== "mouse"; }}
      onPointerEnter={(e) => e.pointerType === "mouse" && onOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && onOpen(false)}
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && onOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && onOpen(false)}
    >
      {c.href
        ? <a href={c.href} aria-label={t(c.name)} onFocus={onFocus} className={`${icon} order-2`}>{c.icon}</a>
        : <button type="button" aria-label={t(c.name)} aria-expanded={open} onFocus={onFocus} onClick={() => onOpen(touch.current ? !open : true)} className={`${icon} order-2`}>{c.icon}</button>}
      <div className={`order-1 grid transition-[grid-template-columns,visibility] duration-400 ease-(--ease-out-soft) ${open ? "grid-cols-[1fr]" : "invisible grid-cols-[0fr]"}`}>
        <div className="overflow-hidden">
          <div className="flex items-center gap-5 pr-2 pl-5 text-[15px]">
            <span aria-hidden className="whitespace-nowrap text-muted max-md:hidden">{t(c.name)}</span>
            {c.detail}
          </div>
        </div>
      </div>
    </li>
  );
}

/** ช่องทางติดต่อลอยมุมขวาล่าง ใช้แบบเดียวกันทุกขนาดจอ
 *  ค่าเริ่มต้น: จอ 1400px ขึ้นไปกางไว้ (ไม่ทับเนื้อหา) แคบกว่านั้นเก็บเป็นปุ่มเดียว */
export function StickyContact() {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<boolean | null>(null);
  const [active, setActive] = useState<string | null>(null);

  // แตะนอกปุ่มแล้วเก็บแถบข้อมูลที่ยืดอยู่
  useEffect(() => {
    if (!active) return;
    const close = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setActive(null);
    addEventListener("pointerdown", close);
    return () => removeEventListener("pointerdown", close);
  }, [active]);

  const shown = open === null ? "hidden min-[1400px]:flex" : open ? "flex" : "hidden";
  const less = open === null ? "hidden min-[1400px]:grid" : open ? "grid" : "hidden";
  const more = open === null ? "grid min-[1400px]:hidden" : open ? "hidden" : "grid";
  return (
    <aside ref={ref} aria-label={t("ช่องทางติดต่อ")} className="pointer-events-none fixed right-3 bottom-6 z-40 flex flex-col items-end gap-2 max-md:bottom-4 [&_a]:pointer-events-auto [&_button]:pointer-events-auto [&_li]:pointer-events-auto">
      <ul className={`flex-col items-end gap-2 ${shown}`}>
        {channels.map((c) => <Tile key={c.id} c={c} open={active === c.id} onOpen={(o) => setActive((a) => (o ? c.id : a === c.id ? null : a))} />)}
      </ul>
      <button type="button" aria-label={t("ซ่อนช่องทางติดต่อ")} onClick={() => { setOpen(false); setActive(null); }} className={`size-12 place-items-center text-muted transition-colors hover:text-brand ${less}`}><span className="grid size-8 place-items-center rounded-full bg-surface shadow-float"><Arrow /></span></button>
      <button type="button" aria-label={t("เปิดช่องทางติดต่อ")} onClick={() => setOpen(true)} className={`size-12 place-items-center rounded-sm bg-brand text-surface shadow-float transition-colors hover:bg-brand-dark ${more}`}><ChatIcon /></button>
    </aside>
  );
}
