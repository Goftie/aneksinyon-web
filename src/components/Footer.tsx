"use client";
import { categories, company, footerLinks, offices, tel } from "@/data/home";
import { useLang } from "./lang";

export function Footer() {
  const { lang, t } = useLang();
  const head = "mb-3 font-semibold text-accent";
  const link = "inline-flex min-h-9 items-center text-surface/85 hover:text-surface hover:underline";
  return (
    <footer className="bg-ink text-surface">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.9fr_1.5fr] lg:gap-12">
        <div>
          <p className="text-lg leading-snug font-semibold">{t(company.nameTh)}</p>
          {lang === "th" && <p className="mt-2 text-sm text-surface/70">{company.nameEn}</p>}
          <a href={`mailto:${company.email}`} className={`${link} mt-4`}>{company.email}</a>
          <br />
          <span className="inline-flex min-h-9 items-center text-surface/85">LINE / WeChat {company.phone2}</span>
          <br />
          <a href={company.facebook} className={link}>Facebook</a>
        </div>
        <div>
          <p className={head}>{t("สินค้า")}</p>
          <ul>{categories.map((c) => <li key={c.id}><a href="#products" className={link}>{t(c.name)}</a></li>)}</ul>
        </div>
        <div>
          <p className={head}>{t("บริการและบริษัท")}</p>
          <ul>{footerLinks.map((l) => <li key={l.label}><a href={l.href} className={link}>{t(l.label)}</a></li>)}</ul>
        </div>
        <div>
          <p className={head}>{t("ติดต่อ")}</p>
          {offices.map((o) => (
            <address key={o.name} className="mb-4 text-[15px] not-italic">
              <strong className="font-medium">{t(o.name)}</strong>
              <br />
              <span className="text-surface/80">{t(o.address)}</span>
              <br />
              {o.phones.map((p) => <a key={p} href={tel(p)} className={`${link} mr-4`}>{p}</a>)}
            </address>
          ))}
        </div>
      </div>
      <div className="border-t border-surface/15">
        <p className="wrap py-5 text-sm text-surface/70">{t("© 2569")} {t(company.nameTh)}</p>
      </div>
    </footer>
  );
}
