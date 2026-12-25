import HeroSection from "../components/home/HeroSection";
import WorkSection from "../components/home/WorkSection";
import ServicesSection from "../components/home/ServicesSection";
import ReviewsSection from "../components/home/ReviewsSection";
import WhySection from "../components/home/WhySection";
import CTASection from "../components/home/CTASection";
import "../styles/home/home.css";

export default function Home() {
  return (
    <>
      <HeroSection />
      <WorkSection />
      <ServicesSection />
      <ReviewsSection />
      <WhySection />
      <CTASection />
    </>
  );
}
