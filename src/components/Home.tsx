import { Company } from "./Company";
import { Facts } from "./Facts";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { ProductExplorer } from "./ProductExplorer";
import { Quote } from "./Quote";
import { ServiceNetwork } from "./ServiceNetwork";
import { StickyContact } from "./StickyContact";
import { Works } from "./Works";
import { LangProvider, type Lang } from "./lang";

/** หน้า Home ชุดเดียว ใช้ทั้ง / (ไทย) และ /en (อังกฤษ) */
export function Home({ lang }: { lang: Lang }) {
  return (
    <LangProvider lang={lang}>
      <Header />
      <main id="main">
        <Hero />
        <Facts />
        <Company />
        <ProductExplorer />
        <Works />
        <ServiceNetwork />
        <Quote />
      </main>
      <Footer />
      <StickyContact />
    </LangProvider>
  );
}
