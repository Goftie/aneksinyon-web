import { Company } from "@/components/Company";
import { Facts } from "@/components/Facts";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProductExplorer } from "@/components/ProductExplorer";
import { Quote } from "@/components/Quote";
import { ServiceNetwork } from "@/components/ServiceNetwork";
import { StickyContact } from "@/components/StickyContact";
import { Works } from "@/components/Works";

export default function Home() {
  return (
    <>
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
    </>
  );
}
