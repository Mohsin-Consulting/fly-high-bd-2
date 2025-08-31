import Navbar from "@/components/Navbar";
import HeroCarousel from "@/components/HeroCarousel";
import AboutUs from "@/components/AboutUs";
import TestimonialGallery from "@/components/TestimonialGallery";
import OurServices from "@/components/OurServices";
import StudyCountries from "@/components/StudyCountries";
import WorkCountries from "@/components/WorkCountries";
import ParallaxMotivation from "@/components/ParallaxMotivation";
import ContactUs from "@/components/ContactUs";
import VisitOffice from "@/components/VisitOffice";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroCarousel />
      <AboutUs />
      <TestimonialGallery />
      <OurServices />
      <StudyCountries />
      <WorkCountries />
      <ParallaxMotivation />
      <ContactUs />
      <VisitOffice />
      <Footer />
    </div>
  );
}
