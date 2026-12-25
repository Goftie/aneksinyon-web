"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import { categories, links } from "@/data/home";
import { PartnerBrands } from "./PartnerBrands";
import { useLang } from "./lang";
import { Cta, MoreLink, Photo } from "./ui";

/** หมวดซ้าย · ภาพกลาง · ข้อมูลขวา ไม่มีกรอบและเส้นแบ่ง ใช้ระยะห่างแทน */
export function ProductExplorer() {
  const { lang, t } = useLang();
  const [cat, setCat] = useState(0);
  const [item, setItem] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const group = categories[cat];
  const product = group.products[item];
  const pick = (i: number) => { setCat(i); setItem(0); };

  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (cat + step + categories.length) % categories.length;
    pick(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="products" className="py-16 lg:pt-28 lg:pb-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2 max-md:flex-col max-md:items-center max-md:text-center">
          <h2 className="h-section">{t("เครื่องจักรกลหนักครบทุกงาน")}</h2>
          <MoreLink href={links.products}>{t("ดูสินค้าทั้งหมด")}</MoreLink>
        </div>

        <div className="mt-8 grid gap-y-6 lg:mt-12 lg:grid-cols-[280px_1fr] lg:gap-x-10 xl:grid-cols-[320px_1fr] xl:gap-x-8">
          <div role="tablist" aria-label={t("ประเภทสินค้า")} onKeyDown={onKey} className="grid grid-cols-3 gap-y-3 md:grid-cols-6 lg:grid-cols-1 lg:grid-rows-6 lg:gap-y-0">
            {categories.map((c, i) => (
              <button
                key={c.id}
                ref={(el) => { tabs.current[i] = el; }}
                role="tab"
                id={`tab-${c.id}`}
                aria-selected={i === cat}
                aria-controls="product-panel"
                tabIndex={i === cat ? 0 : -1}
                onClick={() => pick(i)}
                className="group relative flex flex-col items-center gap-2 px-1 py-3 text-center text-muted transition-colors hover:text-ink aria-selected:text-brand lg:flex-row lg:gap-4 lg:py-2 lg:pl-5 lg:text-left"
              >
                {/* แถบแดงบอกหมวดที่เลือก */}
                <span className="absolute inset-y-4 left-0 w-1 origin-center scale-y-0 bg-brand transition-transform duration-300 group-aria-selected:scale-y-100 max-lg:hidden" />
                <Photo photo={{ src: c.icon, alt: "" }} className="size-14 shrink-0 object-contain opacity-45 mix-blend-multiply transition-opacity group-hover:opacity-80 group-aria-selected:opacity-100" />
                <span>
                  <span className="block text-[15px] leading-snug font-medium text-balance lg:text-lg">{t(c.name)}</span>
                  {lang === "th" && <span className="text-sm text-muted max-lg:hidden">{c.en}</span>}
                </span>
              </button>
            ))}
          </div>

          <div role="tabpanel" id="product-panel" aria-labelledby={`tab-${group.id}`} className="grid items-center gap-x-10 gap-y-4 overflow-x-clip md:grid-cols-[1.6fr_1fr] xl:gap-x-14">
            <div key={product.en} className="panel-in mix-blend-multiply flex h-[300px] items-center justify-center sm:h-[420px] lg:h-[560px]">
              <Photo photo={product.photo} className="max-h-full max-w-full" />
            </div>
            <div className="max-md:text-center">
              <div aria-live="polite">
                {lang === "th" && <p className="text-muted">{product.en}</p>}
                <h3 className="mt-1 text-2xl leading-snug font-semibold text-balance lg:text-3xl lg:leading-snug">{t(product.name)}</h3>
                {product.spec && <p className="mt-2 text-xl font-semibold text-brand">{t(product.spec)}</p>}
              </div>
              <div className="mt-6 flex flex-wrap gap-3 max-md:justify-center">
                <Cta href="#quote">{t("ขอใบเสนอราคา")}</Cta>
                <Cta href={links.products} kind="outline">{t("ดูรายละเอียด")}</Cta>
              </div>
              {group.products.length > 1 && (
                <div role="group" aria-label={lang === "en" ? `Choose a machine in ${t(group.name)}` : `เลือกเครื่องในหมวด${group.name}`} className="mt-10 flex flex-col items-start max-md:items-center">
                  <p className="mb-1 text-sm text-muted">{t("เครื่องในหมวดนี้")}</p>
                  {group.products.map((p, i) => (
                    <button key={p.en} type="button" aria-pressed={i === item} onClick={() => setItem(i)} className="min-h-11 text-left font-medium text-muted transition-colors hover:text-ink aria-pressed:text-brand">
                      {t(p.name)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <PartnerBrands />
      </div>
    </section>
  );
}
