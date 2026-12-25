import type { Metadata } from "next";
import "@fontsource/ibm-plex-sans-thai/400.css";
import "@fontsource/ibm-plex-sans-thai/500.css";
import "@fontsource/ibm-plex-sans-thai/600.css";
import "@fontsource/ibm-plex-sans-thai/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aneksinyon — เครื่องจักรกลหนัก ALPHA",
  description:
    "นำเข้าและจำหน่ายเครื่องจักรกลหนัก ALPHA แต่เพียงผู้เดียวในประเทศไทย พร้อมบริการหลังการขายและคลังอะไหล่",
  robots: { index: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
