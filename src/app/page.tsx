import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import DealsBanner from "@/components/DealsBanner";
import MenuSection from "@/components/MenuSection";
import FeatureStrip from "@/components/FeatureStrip";
import WhyUs from "@/components/WhyUs";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import VisitUs from "@/components/VisitUs";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <DealsBanner />
        <MenuSection />
        <FeatureStrip />
        <WhyUs />
        <Gallery />
        <Reviews />
        <VisitUs />
      </main>
      <Footer />
    </>
  );
}
