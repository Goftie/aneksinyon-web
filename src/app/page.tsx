import type { Metadata } from "next";
import { Home } from "@/components/Home";

export const metadata: Metadata = { alternates: { languages: { th: "/", en: "/en" } } };

export default function Page() {
  return <Home lang="th" />;
}
