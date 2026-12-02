import Header from "../components/LandingPageComponent/Header/Header";
import Hero from "../components/LandingPageComponent/HeroSection/Hero";
import State from "../components/LandingPageComponent/LandingState/State";
import WorkerBanner from "../components/LandingPageComponent/WorkerBanner";
import HowWorksBanner from "../components/LandingPageComponent/HowWorksBanner";
import Footer from "../components/LandingPageComponent/Footer";
import Services from "../components/LandingPageComponent/Services";

export default function LandingPage() {
  return (
    <div className="overflow-hidden bg-(--text-primary)">
      <Header />
      <Hero />
      <State />
      <Services />
      <HowWorksBanner />
      <WorkerBanner />
      <Footer />
    </div>
  );
}
