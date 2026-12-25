"use client";
/* eslint-disable @next/next/no-img-element -- ธงขนาดเล็ก */
import { useEffect, useRef, useState } from "react";
import { Arrow, CheckIcon } from "./ui";

const LANGS = [
  { id: "th", label: "TH", name: "ภาษาไทย" },
  { id: "en", label: "EN", name: "English" },
];
const Flag = ({ id }: { id: string }) => <img src={`/img/flag-${id}.webp`} alt="" width={24} height={16} className="h-4 w-6 shrink-0 rounded-[2px] ring-1 ring-ink/15" />;

/** เลือกภาษา: dropdown บน navbar · inline = ปุ่มคู่ในเมนูมือถือ · TODO ต่อระบบแปลจริง ตอนนี้เปลี่ยนแค่ปุ่ม */
export function LangSwitch({ inline }: { inline?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [lang, setLang] = useState(LANGS[0]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    addEventListener("pointerdown", close);
    return () => removeEventListener("pointerdown", close);
  }, [open]);

  if (inline) {
    return (
      <div role="group" aria-label="เปลี่ยนภาษา" className="grid grid-cols-2 gap-2.5">
        {LANGS.map((l) => (
          <button key={l.id} type="button" lang={l.id} aria-pressed={l.id === lang.id} onClick={() => setLang(l)} className="group flex min-h-12 items-center gap-2.5 rounded-sm bg-subtle px-3.5 text-left whitespace-nowrap max-[359px]:gap-2 max-[359px]:px-2.5 transition-colors aria-pressed:bg-brand-soft">
            <img src={`/img/flag-${l.id}.webp`} alt="" width={24} height={24} className="size-6 shrink-0 rounded-full object-cover ring-1 ring-ink/10" />
            <span className="flex-1 text-base text-muted max-[359px]:text-[15px] group-aria-pressed:font-medium group-aria-pressed:text-ink">{l.name}</span>
            <span className="text-brand opacity-0 transition-opacity group-aria-pressed:opacity-100"><CheckIcon /></span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="relative"
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        ref.current?.querySelector("button")?.focus();
      }}
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <button type="button" aria-label={`เปลี่ยนภาษา ตอนนี้ ${lang.name}`} aria-expanded={open} onClick={() => setOpen(!open)} className="flex h-11 items-center gap-2 rounded-sm px-2 text-sm font-medium transition-colors hover:bg-subtle aria-expanded:bg-subtle">
        <Flag id={lang.id} />
        {lang.label}
        <span className={`transition-transform duration-200 ${open ? "-rotate-90" : "rotate-90"}`}><Arrow /></span>
      </button>
      {open && (
        <ul className="chip-in absolute top-full right-0 mt-1.5 w-44 rounded-md bg-surface p-2 shadow-float">
          {LANGS.map((l) => (
            <li key={l.id}>
              <button type="button" lang={l.id} aria-pressed={l.id === lang.id} onClick={() => { setLang(l); setOpen(false); }} className="flex min-h-11 w-full items-center gap-3 rounded-sm px-3 text-left text-[15px] hover:bg-subtle aria-pressed:font-medium aria-pressed:text-brand">
                <Flag id={l.id} />
                {l.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
