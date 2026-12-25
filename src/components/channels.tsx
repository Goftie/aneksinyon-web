"use client";
import { useState, type ReactNode } from "react";
import { company, tel } from "@/data/home";
import { T, useLang } from "./lang";
import { FacebookIcon, LineIcon, MailIcon, PhoneIcon, WeChatIcon } from "./ui";

/** ไอดีที่กดแล้วคัดลอก (LINE, WeChat) · TODO ได้ลิงก์จริงแล้วเปลี่ยนเป็นลิงก์เปิดแชท */
function CopyId({ app }: { app: string }) {
  const { t } = useLang();
  const [done, setDone] = useState(false);
  return (
    <button type="button" aria-label={`${t("คัดลอกไอดี")} ${app}`} onClick={() => navigator.clipboard?.writeText(company.phone2).then(() => setDone(true), () => {})} className="group/copy flex min-h-12 items-center gap-3 whitespace-nowrap">
      <span className="font-medium tabular-nums">{company.phone2}</span>
      <span aria-live="polite" className="text-sm text-brand group-hover/copy:text-brand-dark">{t(done ? "คัดลอกแล้ว" : "คัดลอก")}</span>
    </button>
  );
}

export type Channel = { id: string; name: string; icon: ReactNode; color: string; href?: string; detail: ReactNode };
const text = "flex min-h-12 items-center font-medium whitespace-nowrap hover:text-brand";

/** ช่องทางติดต่อชุดเดียว ใช้ในปุ่มลอย StickyContact */
export const channels: Channel[] = [
  {
    id: "phone",
    name: "โทร",
    icon: <PhoneIcon />,
    color: "text-brand",
    detail: <span className="flex gap-x-5 max-[359px]:gap-x-2.5">{[company.phone, company.phone2].map((p) => <a key={p} href={tel(p)} className={`${text} tabular-nums`}>{p}</a>)}</span>,
  },
  { id: "line", name: "LINE", icon: <LineIcon />, color: "text-line-app", detail: <CopyId app="LINE" /> },
  { id: "wechat", name: "WeChat", icon: <WeChatIcon />, color: "text-wechat", detail: <CopyId app="WeChat" /> },
  { id: "facebook", name: "Facebook", icon: <FacebookIcon />, color: "text-facebook", href: company.facebook, detail: <a href={company.facebook} className={text}><T>เปิดเพจ</T></a> },
  { id: "email", name: "อีเมล", icon: <MailIcon />, color: "text-ink", href: `mailto:${company.email}`, detail: <a href={`mailto:${company.email}`} className={text}>{company.email}</a> },
];
