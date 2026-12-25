"use client";
/* eslint-disable @next/next/no-img-element -- wireframe ใช้ภาพจาก UAT ตรง ๆ ยังไม่ผ่าน next/image */
import type { ReactNode } from "react";
import type { Photo as PhotoData } from "@/data/home";
import { useLang } from "./lang";

/** หัวข้อไทย: ใส่ | คั่นวลีที่ห้ามตัดกลางบรรทัด */
export const Phrases = ({ text }: { text: string }) => text.split("|").map((p) => <span key={p} className="inline-block whitespace-pre-wrap">{p}</span>);

/** ภาพจาก UAT ถ้าโหลดไม่ได้จะสลับไปใช้ภาพในเครื่อง */
export function Photo({ photo, className = "", eager, focus }: { photo: PhotoData; className?: string; eager?: boolean; focus?: string }) {
  const { t } = useLang();
  const swap = (el: HTMLImageElement) => {
    if (el.dataset.swapped) return;
    el.dataset.swapped = "1";
    if (photo.fallback) el.src = photo.fallback;
  };
  return (
    <img
      key={photo.src}
      ref={(el) => {
        if (el?.complete && el.naturalWidth === 0) swap(el);
      }}
      src={photo.src}
      alt={t(photo.alt)}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={(e) => swap(e.currentTarget)}
      className={className}
      style={{ objectPosition: focus, clipPath: photo.clip }}
    />
  );
}

const styles = {
  primary: "bg-brand text-surface hover:bg-brand-dark",
  outline: "border border-ink/30 text-ink hover:border-brand hover:text-brand",
  onDark: "border border-surface/50 text-surface hover:bg-surface hover:text-ink",
};
export function Cta({ href, children, kind = "primary", className = "" }: { href: string; children: ReactNode; kind?: keyof typeof styles; className?: string }) {
  return (
    <a href={href} className={`inline-flex min-h-12 items-center justify-center rounded-sm whitespace-nowrap px-6 font-semibold transition-colors ${styles[kind]} ${className}`}>
      {children}
    </a>
  );
}

export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="inline-flex min-h-11 items-center gap-2 font-medium text-brand hover:text-brand-dark">
      {children}
      <Arrow />
    </a>
  );
}

const Svg = ({ children, className = "size-5" }: { children: ReactNode; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">
    {children}
  </svg>
);
export const Arrow = () => <Svg className="size-4"><path d="m9 5 7 7-7 7" /></Svg>;
export const SearchIcon = () => <Svg><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></Svg>;
export const MenuIcon = () => <Svg className="size-6"><path d="M4 7h16M4 12h16M4 17h16" /></Svg>;
export const CloseIcon = () => <Svg className="size-6"><path d="M6 6l12 12M18 6 6 18" /></Svg>;
export const PhoneIcon = () => <Svg><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></Svg>;
export const ChatIcon = ({ className }: { className?: string }) => <Svg className={className}><path d="M12 4c5 0 9 3.100 9 7s-4 7-9 7c-.8 0-1.500-.1-2.200-.2L6 20.500V16.700C4.100 15.400 3 13.300 3 11c0-3.900 4-7 9-7" /></Svg>;
export const CheckIcon = () => <Svg><path d="m5 12.500 4.500 4.500L19 7.500" /></Svg>;
export const MailIcon = () => <Svg><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m3.5 7 8.500 6 8.500-6" /></Svg>;

// โลโก้ช่องทางแชท (Simple Icons, CC0)
const Logo = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="currentColor" className="size-6 shrink-0" aria-hidden="true"><path d={d} /></svg>;
export const LineIcon = () => <Logo d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />;
export const WeChatIcon = () => <Logo d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z" />;
export const FacebookIcon = () => <Logo d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />;
