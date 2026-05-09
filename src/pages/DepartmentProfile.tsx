import { useParams, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import DepartmentLayout from "@/components/DepartmentLayout";
import { API_BASE_URL } from "@/config";
import { departmentsData } from "@/data/departmentsData";

export default function DepartmentProfile() {
  const { slug } = useParams();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);
    
    // Try to fetch from API
    fetch(`${API_BASE_URL}/department_api.php?slug=${slug}`)
      .then(res => res.json())
      .then(res => {
        const staticData = departmentsData[slug as string];
        
        if (res.status && res.department) {
          setData({
            name: res.department.name || staticData?.name,
            summary: (res.department.description || staticData?.overview)?.substring(0, 150) + "...",
            overview: res.department.description || staticData?.overview,
            cover: res.department.cover_image || staticData?.cover || `/images/academics/${slug}.jpg`,
            subjects: (res.subjects && res.subjects.length > 0) 
              ? res.subjects.map((s: any) => ({
                  id: s.title.toLowerCase().replace(/ /g, '-'),
                  title: s.title,
                  desc: s.description,
                  courses: s.courses?.map((c: any) => ({
                    code: c.course_code,
                    title: c.title,
                    credits: c.credit_hours || c.credits
                  })) || []
                }))
              : staticData?.subjects,
            gallery: res.gallery || []
          });
        } else if (staticData) {
          setData(staticData);
        } else {
          setError(true);
        }
      })
      .catch(() => {
        // Fallback to static data on error
        const staticData = departmentsData[slug as string];
        if (staticData) {
          setData(staticData);
        } else {
          setError(true);
        }
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-white/60 font-medium">Loading department profile...</p>
      </div>
    </div>
  );
  
  if (!data || error) return <Navigate to="/academics" replace />;

  return (
    <DepartmentLayout
      slug={slug}
      eyebrow="Department"
      title={data.name}
      subtitle={data.summary}
      intro={data.overview}
      heroImage={data.cover}
      subjects={data.subjects}
      gallery={data.gallery}
    />
  );
}
