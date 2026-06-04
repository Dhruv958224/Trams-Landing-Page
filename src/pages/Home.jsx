import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import Footer from "../components/Footer";
import ProgressSection from "../components/ProgressSection";
import Testimonials from "../components/Testimonials";
import ServicesSection from "../components/ServicesSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <AboutSection />
      <ProgressSection />
      <ServicesSection />
      <Testimonials />
      <Footer />
    </>
  );
}
