import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import AboutUs from "./components/AboutUs";
import Features from "./components/Features";
import Projects from "./components/Projects";
import Industries from "./components/Industries";
import Technologies from "./components/Technologies";
import ScrollFeatures from "./components/ScrollFeatures";
import Process from "./components/Process";
import PricingModels from "./components/PricingModels";
import Testimonials from "./components/Testimonials";
import ReviewBadges from "./components/ReviewBadges";
import FAQ from "./components/FAQ";
import ContactUs from "./components/ContactUs";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <div id="home"><Hero /></div>
      <div style={{ position: "relative", zIndex: 2 }}>
        <div id="services"><Features /></div>
        <Projects />
        <Industries />
        <AboutUs />
        <Technologies />
        <div id="features"><ScrollFeatures /></div>
        <Process />
        <PricingModels />
        <Testimonials />
        <ReviewBadges />
        <FAQ />
        <ContactUs />
        <Footer />
        <TrustBar />
      </div>
    </>
  );
}
