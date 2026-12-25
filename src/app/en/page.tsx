import type { Metadata } from "next";
import { Home } from "@/components/Home";

export const metadata: Metadata = {
  title: "Aneksinyon — ALPHA Heavy Machinery",
  description: "Sole importer and distributor of ALPHA heavy machinery in Thailand, with after-sales service and spare parts.",
  alternates: { languages: { th: "/", en: "/en" } },
};

export default function Page() {
  return <Home lang="en" />;
}
