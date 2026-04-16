import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AnnouncementBar from "@/components/AnnouncementBar";
import WelcomeSection from "@/components/WelcomeSection";
import NewsSection from "@/components/NewsSection";
import ScopeSection from "@/components/ScopeSection";
import DepartmentsSection from "@/components/DepartmentsSection";
import InfrastructureSection from "@/components/InfrastructureSection";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";

const Index = () => (
  <div className="min-h-screen">
    <ScrollProgress />
    <Navbar />
    <HeroSection />
    <AnnouncementBar />
    <WelcomeSection />
    <NewsSection />
    <ScopeSection />
    <DepartmentsSection />
    <InfrastructureSection />
    <Footer />
  </div>
);

export default Index;
