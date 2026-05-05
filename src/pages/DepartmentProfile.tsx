import { useEffect, useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import DepartmentLayout from "@/components/DepartmentLayout";

export default function DepartmentProfile() {
  const { slug } = useParams();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDept = async () => {
      setLoading(true);
      const { data: dept, error } = await supabase
        .from("departments")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      
      if (dept) {
        setData(dept);
      } else {
        setData(null);
      }
      setLoading(false);
    };
    if (slug) fetchDept();
  }, [slug]);

  if (loading) {
    return <div className="min-h-[70vh] flex items-center justify-center">Loading...</div>;
  }

  if (!data) {
    return <Navigate to="/academics" replace />;
  }

  const content = data.content || {};
  const subjects = content.subjectAreas || [];

  return (
    <DepartmentLayout
      eyebrow="Department"
      title={data.name}
      subtitle={data.summary || ""}
      intro={content.overview || "Overview content coming soon..."}
      heroImage={data.cover_url || "https://images.unsplash.com/photo-1592982537447-6f2a6a0a0307?q=80&w=2000"}
      subjects={subjects}
    />
  );
}
