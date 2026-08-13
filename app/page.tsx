import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import Stats from "@/components/Stats";
import DetailedServices from "@/components/DetailedServices";
import TechStack from "@/components/TechStack";
import WhyUs from "@/components/WhyUs";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";

export default function Home() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <ServicesGrid />
        <Stats />
        <DetailedServices />
        <TechStack />
        <WhyUs />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
