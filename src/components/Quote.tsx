"use client";
import { useState, type ReactNode } from "react";
import { categories, company, quotePhoto, tel } from "@/data/home";
import { Dust } from "./Dust";
import { useLang } from "./lang";
import { Arrow, ChatIcon, MailIcon, PhoneIcon, Photo, Phrases } from "./ui";

const FIELD = "h-12 w-full rounded-sm border border-muted/50 bg-surface px-4 text-ink transition-colors placeholder:text-muted/70 hover:border-muted focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand";
const TOPICS = ["ขอใบเสนอราคา", "ปรึกษาเลือกรุ่นเครื่องจักร", "บริการหลังการขาย / อะไหล่", "อื่น ๆ"];

function Field({ label, required, wide, children }: { label: string; required?: boolean; wide?: boolean; children: ReactNode }) {
  return (
    <label className={wide ? "sm:col-span-2" : ""}>
      <span className="mb-1.5 block text-[15px] font-medium">
        {label}
        {required && <span className="text-brand"> *</span>}
      </span>
      {children}
    </label>
  );
}

const Select = ({ name, required, children }: { name: string; required?: boolean; children: ReactNode }) => (
  <span className="relative block">
    <select name={name} required={required} className={`${FIELD} appearance-none pr-11`}>{children}</select>
    <span className="pointer-events-none absolute inset-y-0 right-4 flex rotate-90 items-center justify-center text-muted"><Arrow /></span>
  </span>
);

/** ฟอร์มเดียวกับหน้า /contact/ ของ UAT: ชื่อ field ตรงกันทุกช่อง ต่อระบบส่งเดิมได้ */
export function Quote() {
  const { t } = useLang();
  const [sent, setSent] = useState(false);
  const contact = "flex min-h-12 items-center gap-3 hover:text-accent";
  return (
    <section id="quote" className="relative isolate overflow-clip bg-ink">
      {/* ภาพหน้างาน ค่อย ๆ ซูมตามการเลื่อน + ฝุ่นลอย */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <Photo photo={quotePhoto} focus="35% 40%" className="drift size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 to-ink/55 lg:bg-gradient-to-r lg:from-ink/95 lg:from-10% lg:via-ink/75 lg:via-35% lg:to-ink/20 lg:to-75%" />
        <Dust />
      </div>
      <div className="wrap grid gap-x-16 gap-y-10 py-16 lg:grid-cols-[1fr_1.35fr] lg:py-24">
        <div className="text-surface max-md:text-center lg:pt-6">
          <h2 className="h-section"><Phrases text={t("ต้องการใบเสนอราคา|หรือคำปรึกษา|เรื่องเครื่องจักร")} /></h2>
          <p className="mt-4 text-lg text-surface/85">{t("ฝากข้อมูลไว้ ทีมงานช่วยแนะนำรุ่นที่เหมาะกับงาน")}</p>
          <div className="mt-8 grid justify-items-start gap-1 max-md:justify-items-center">
            {[company.phone, company.phone2].map((p) => (
              <a key={p} href={tel(p)} className={`${contact} text-2xl font-semibold`}><span className="text-accent"><PhoneIcon /></span>{p}</a>
            ))}
            <p className="flex min-h-12 items-center gap-3 font-medium"><span className="text-accent"><ChatIcon /></span>LINE / WeChat {company.phone2}</p>
            <a href={`mailto:${company.email}`} className={`${contact} font-medium`}><span className="text-accent"><MailIcon /></span>{company.email}</a>
          </div>
        </div>

        <form className="grid content-start gap-x-5 gap-y-5 rounded-sm bg-surface p-5 sm:grid-cols-2 sm:p-8 lg:p-10" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <Field label={t("ชื่อ")} required><input name="first_name" required autoComplete="given-name" className={FIELD} /></Field>
          <Field label={t("นามสกุล")}><input name="last_name" autoComplete="family-name" className={FIELD} /></Field>
          <Field label={t("เบอร์โทรศัพท์")} required><input name="phone" type="tel" required autoComplete="tel" className={FIELD} /></Field>
          <Field label={t("อีเมล")}><input name="email" type="email" autoComplete="email" className={FIELD} /></Field>
          <Field label={t("หน่วยงาน / บริษัท")} wide><input name="organization" autoComplete="organization" placeholder={t("เช่น เทศบาลตำบล..., อบต....")} className={FIELD} /></Field>
          <Field label={t("เรื่องที่ติดต่อ")} required>
            <Select name="topic" required>{TOPICS.map((x) => <option key={x} value={x}>{t(x)}</option>)}</Select>
          </Field>
          <Field label={t("สินค้าที่สนใจ")}>
            <Select name="product">
              <option value="">{t("— ไม่ระบุ —")}</option>
              {categories.map((c) => <option key={c.id} value={c.en}>{t(c.name)}</option>)}
            </Select>
          </Field>
          <Field label={t("รายละเอียด")} required wide>
            <textarea name="message" required rows={4} placeholder={t("จำนวน รุ่น ลักษณะงาน หรือคำถามที่ต้องการสอบถาม")} className={`${FIELD} h-auto min-h-32 py-3`} />
          </Field>
          <label className="flex cursor-pointer items-start gap-3 text-[15px] sm:col-span-2">
            <input name="consent" type="checkbox" required className="mt-1 size-5 shrink-0 accent-brand" />
            <span className="text-muted">{t("ยินยอมให้บริษัทใช้ข้อมูลข้างต้นเพื่อติดต่อกลับเกี่ยวกับคำขอนี้")}</span>
          </label>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
            <button className="min-h-13 rounded-sm bg-brand px-10 text-lg font-semibold text-surface transition-colors hover:bg-brand-dark max-sm:w-full">{t("ส่งข้อความ")}</button>
            <p role="status" className="text-sm text-muted">{sent && t("นี่เป็น wireframe ยังไม่ได้ส่งข้อมูลจริง")}</p>
          </div>
        </form>
      </div>
    </section>
  );
}
