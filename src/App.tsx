import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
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
import DepartmentProfile from "./pages/DepartmentProfile";
import WardCounseling from "./pages/students/WardCounseling";
import StudyLink from "./pages/students/StudyLink";
import NotFound from "./pages/NotFound";
import Admissions from "./pages/Admissions";

import AdminLayout from "./layouts/AdminLayout";
import Login from "./pages/admin/Login";
import Dashboard from "./pages/admin/Dashboard";
import AdminFaculty from "./pages/admin/Faculty";
import AdminTenders from "./pages/admin/Tenders";
import AdminMessages from "./pages/admin/Messages";
import AdminGallery from "./pages/admin/Gallery";
import AdminNewsletter from "./pages/admin/Newsletter";
import AdminAdmins from "./pages/admin/Admins";
import AdminSettings from "./pages/admin/Settings";
import GenericPage from "./pages/admin/GenericPage";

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
                  <Route path="/academics/departments/:slug" element={<DepartmentProfile />} />
                  <Route path="/faculty" element={<Faculty />} />
                  <Route path="/faculty/:name" element={<FacultyProfile />} />
                  <Route path="/students" element={<Students />} />
                  <Route path="/students/ward-counseling" element={<WardCounseling />} />
                  <Route path="/students/study-link" element={<StudyLink />} />
                  <Route path="/newsletter" element={<Newsletter />} />
                  <Route path="/campus" element={<Campus />} />
                  <Route path="/tender" element={<Tender />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/admissions" element={<Admissions />} />
                </Route>

                <Route path="/admin/login" element={<Login />} />
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<Dashboard />} />
                  <Route path="home" element={<GenericPage />} />
                  <Route path="about/:section" element={<GenericPage />} />
                  <Route path="academics/department/:slug" element={<GenericPage />} />
                  <Route path="academics/:section" element={<GenericPage />} />
                  <Route path="faculty/profile" element={<AdminFaculty />} />
                  <Route path="faculty/publication" element={<GenericPage />} />
                  <Route path="students/:section" element={<GenericPage />} />
                  <Route path="newsletter" element={<AdminNewsletter />} />
                  <Route path="gallery/:category" element={<AdminGallery />} />
                  <Route path="tenders" element={<AdminTenders />} />
                  <Route path="messages" element={<AdminMessages />} />
                  <Route path="admins" element={<AdminAdmins />} />
                  <Route path="settings" element={<AdminSettings />} />
                </Route>

                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </>
        )}
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
