import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Preloader from "./components/Preloader";
import Layout from "./components/Layout";
import Index from "./pages/Index";
import About from "./pages/About";
import ApprovalOrders from "./pages/ApprovalOrders";
import VisionMission from "./pages/VisionMission";
import Governance from "./pages/Governance";
import Academics from "./pages/Academics";
import Faculty from "./pages/Faculty";
import FacultyProfile from "./pages/FacultyProfile";
import Students from "./pages/Students";
import Newsletter from "./pages/Newsletter";
import Campus from "./pages/Campus";
import Tender from "./pages/Tender";
import Contact from "./pages/Contact";
import CoCurricular from "./pages/CoCurricular";
import CropManagement from "./pages/departments/CropManagement";
import CropImprovement from "./pages/departments/CropImprovement";
import CropProtection from "./pages/departments/CropProtection";
import Horticulture from "./pages/departments/Horticulture";
import SocialScience from "./pages/departments/SocialScience";
import WardCounseling from "./pages/students/WardCounseling";
import StudyLink from "./pages/students/StudyLink";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Preloader onComplete={() => setIsLoading(false)} />
        {!isLoading && (
          <>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route element={<Layout />}>
                  <Route path="/" element={<Index />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/approval-orders" element={<ApprovalOrders />} />
                  <Route path="/vision-mission" element={<VisionMission />} />
                  <Route path="/governance" element={<Governance />} />
                  <Route path="/academics" element={<Academics />} />
                  <Route path="/academics/co-curricular" element={<CoCurricular />} />
                  <Route path="/academics/departments/crop-management" element={<CropManagement />} />
                  <Route path="/academics/departments/crop-improvement" element={<CropImprovement />} />
                  <Route path="/academics/departments/crop-protection" element={<CropProtection />} />
                  <Route path="/academics/departments/horticulture" element={<Horticulture />} />
                  <Route path="/academics/departments/social-science" element={<SocialScience />} />
                  <Route path="/faculty" element={<Faculty />} />
                  <Route path="/faculty/:name" element={<FacultyProfile />} />
                  <Route path="/students" element={<Students />} />
                  <Route path="/students/ward-counseling" element={<WardCounseling />} />
                  <Route path="/students/study-link" element={<StudyLink />} />
                  <Route path="/newsletter" element={<Newsletter />} />
                  <Route path="/campus" element={<Campus />} />
                  <Route path="/tender" element={<Tender />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </>
        )}
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
