import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import HeroSection from "@/components/HeroSection";
import WelcomeSection from "@/components/WelcomeSection";
import NewsSection from "@/components/NewsSection";
import ScopeSection from "@/components/ScopeSection";
import DepartmentsSection from "@/components/DepartmentsSection";
import InfrastructureSection from "@/components/InfrastructureSection";

const Index = () => {
  const [content, setContent] = useState<any>(null);

  useEffect(() => {
    const fetchHome = async () => {
      const { data } = await supabase.from("pages").select("*").eq("slug", "home").maybeSingle();
      if (data) {
        setContent(data.body);
      }
    };
    fetchHome();
  }, []);

  return (
    <>
      <HeroSection slides={content?.hero_slides} />
      <WelcomeSection content={content?.welcome} />
      <NewsSection 
        eyebrow={content?.newsEyebrow} 
        title={content?.newsTitle} 
      />
      <ScopeSection 
        items={content?.scope_items} 
        eyebrow={content?.scopeEyebrow}
        title={content?.scopeTitle}
        subtitle={content?.scopeSubtitle}
      />
      <DepartmentsSection 
        eyebrow={content?.deptsEyebrow}
        title={content?.deptsTitle}
        subtitle={content?.deptsSubtitle}
      />
      <InfrastructureSection 
        items={content?.infrastructure_items} 
        eyebrow={content?.infraEyebrow}
        title={content?.infraTitle}
      />
    </>
  );
};

export default Index;
