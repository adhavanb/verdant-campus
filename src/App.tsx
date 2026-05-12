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
import NotFound from "./pages/NotFound";
import Admissions from "./pages/Admissions";
import NewsDetail from "./pages/NewsDetail";
import Feedback from "./pages/Feedback";
import LeadershipMessage from "./pages/LeadershipMessage";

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
import AdminPublications from "./pages/admin/Publications";
import HomeManager from "./pages/admin/HomeManager";
import AboutManager from "./pages/admin/AboutManager";
import ApprovalOrdersManager from "./pages/admin/ApprovalOrders";
import GovernanceManager from "./pages/admin/GovernanceManager";
import AboutPersonsManager from "./pages/admin/AboutPersonsManager";
import HeroManager from "./pages/admin/HeroManager";
import HomeSliderManager from "./pages/admin/HomeSliderManager";
import FooterSettings from "./pages/admin/FooterSettings";
import DepartmentManager from "./pages/admin/DepartmentManager";
import LifeAtDeptManager from "./pages/admin/LifeAtDeptManager";
import CoCurricularManager from "./pages/admin/CoCurricularManager";
import PlacementAdmin from "./pages/admin/PlacementAdmin";
import ScholarshipAdmin from "./pages/admin/ScholarshipAdmin";
import StudentSupportAdmin from "./pages/admin/StudentSupportAdmin";
import AdmissionAdmin from "./pages/admin/AdmissionAdmin";
import MenuAdmin from "./pages/admin/MenuAdmin";
import AdminFeedback from "./pages/admin/FeedbackManager";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const token = sessionStorage.getItem("admin_token");
  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }
  return <>{children}</>;
};

const LandingRedirect = () => {
  const user = JSON.parse(sessionStorage.getItem("admin_user") || "{}");
  if (user.role === 'editor') return <Navigate to="/admin/home/slider" replace />;
  if (user.role === 'admin') return <Navigate to="/admin/academics/programmes" replace />;
  return <Dashboard />;
};

const App = () => {
  // Clear session on every full page reload to force re-login
  sessionStorage.removeItem("admin_token");
  sessionStorage.removeItem("admin_user");
  
  const [isLoading, setIsLoading] = useState(true);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Preloader onComplete={() => setIsLoading(false)} />
        {!isLoading && (
          <>
            <Toaster />
            <Sonner />
            <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
              <Routes>
                <Route element={<Layout />}>
                  <Route path="/" element={<Index />} />
                  <Route path="/news/:id" element={<NewsDetail />} />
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
                  <Route path="/students/ward-counseling" element={<Navigate to="/students#counseling" replace />} />
                  <Route path="/students/study-link" element={<Navigate to="/students#study-link" replace />} />
                  <Route path="/newsletter" element={<Newsletter />} />
                  <Route path="/campus" element={<Campus />} />
                  <Route path="/tender" element={<Tender />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/admissions" element={<Admissions />} />
                  <Route path="/feedback" element={<Feedback />} />
                  <Route path="/founder-story" element={<LeadershipMessage />} />
                  <Route path="/chairperson-message" element={<LeadershipMessage />} />
                  <Route path="/secretary-message" element={<LeadershipMessage />} />
                  <Route path="/principal-message" element={<LeadershipMessage />} />
                </Route>

                <Route path="/admin/login" element={<Login />} />
                <Route 
                  path="/admin" 
                  element={
                    <ProtectedRoute>
                      <AdminLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<LandingRedirect />} />
                  <Route path="hero" element={<HeroManager />} />
                  <Route path="home" element={<HomeManager />} />
                  <Route path="home/slider" element={<HomeSliderManager />} />
                  <Route path="about" element={<AboutManager />} />
                  <Route path="about/approval" element={<ApprovalOrdersManager />} />
                  <Route path="about/governance" element={<GovernanceManager />} />
                  <Route path="about/founder" element={<AboutPersonsManager />} />
                  <Route path="about/chairperson" element={<AboutPersonsManager />} />
                  <Route path="about/secretary" element={<AboutPersonsManager />} />
                  <Route path="about/principal" element={<AboutPersonsManager />} />
                  <Route path="about/:section" element={<GenericPage />} />
                  <Route path="academics/department/:slug" element={<DepartmentManager />} />
                  <Route path="academics/department/life" element={<LifeAtDeptManager />} />
                  <Route path="academics/co-curricular" element={<CoCurricularManager />} />
                  <Route path="academics/:section" element={<GenericPage />} />
                  <Route path="faculty/profile" element={<AdminFaculty />} />
                  <Route path="faculty/publication" element={<AdminPublications />} />
                  <Route path="students/placement" element={<PlacementAdmin />} />
                  <Route path="students/scholarship" element={<ScholarshipAdmin />} />
                  <Route path="students/anti-ragging" element={<StudentSupportAdmin />} />
                  <Route path="students/ward-counseling" element={<StudentSupportAdmin />} />
                  <Route path="students/study-link" element={<StudentSupportAdmin />} />
                  <Route path="students/support" element={<StudentSupportAdmin />} />
                  <Route path="students/:section" element={<GenericPage />} />
                  <Route path="admissions" element={<AdmissionAdmin />} />
                  <Route path="menus" element={<MenuAdmin />} />
                  <Route path="newsletter" element={<AdminNewsletter />} />
                  <Route path="gallery/:category" element={<AdminGallery />} />
                  <Route path="tenders" element={<AdminTenders />} />
                  <Route path="messages" element={<AdminMessages />} />
                  <Route path="admins" element={<AdminAdmins />} />
                  <Route path="feedback" element={<AdminFeedback />} />
                  <Route path="settings" element={<AdminSettings />} />
                  <Route path="settings/footer" element={<FooterSettings />} />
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
