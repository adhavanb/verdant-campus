import { useEffect, useState } from "react";
import PageHero from "@/components/PageHero";
import ExperienceSectionContainer from "@/components/ExperienceSection";
import BlockRenderer from "@/components/BlockRenderer";
import { supabase } from "@/integrations/supabase/client";
import heroImg from "@/assets/page-about.jpg";

const DEFAULT_FOUNDER = {
  name: "Shri J.K.K.Munirajah",
  role: "Founder & Trustee",
  message:
    "Annai J.K.K. Sampoorani Ammal Charitable Trust, founded in 1971 by Shri J.K.K. Munirajah, stands as a symbol of service in education, healthcare, and social welfare. With over four decades of industrial and administrative experience, he established institutions ranging from hospitals and paramedical colleges to polytechnic and ITI campuses across Tamil Nadu. The Trust is also widely recognized for its humanitarian initiatives, including free education and care for differently-abled individuals, health camps, and rehabilitation programs.",
};

const DEFAULT_CHAIRPERSON = {
  name: "Mrs.M.Vasanthakumari Munirajah",
  role: "Chairperson",
  message:
    "With over 45 years of educational excellence, the JKKM Group of Institutions continues its commitment to quality education.Recognizing the growing importance of agriculture, J.K.K.Munirajah College of Agricultural Science was established in 2014 to develop skilled professionals and support farming communities through scientific knowledge and innovation.Set within a serene 250-acre green campus, the college provides an ideal environment for learning and research.With continuous improvements in infrastructure, curriculum, and industry exposure, we strive to shape the future careers of our students. “You don't have to be great to start, but you have to start to be great.”",
};

const DEFAULT_SECRETARY = {
  name: "Mrs.M.Kasthuri Priya Krupakar Murali MBA.,",
  role: "Secretary",
  message:
    "In a rapidly changing world, education must nurture growth in every dimension. JKKM Group of Institutions stands as a center of learning that promotes self-discipline, self-learning, and confidence in every student. We believe true education goes beyond academics—it is a collective effort of students, faculty, and management working together towards empowering a stronger India. We warmly welcome students to be part of our growing family and build a successful future through knowledge, values, and opportunity.",
};

const DEFAULT_PRINCIPAL = {
  name: "Dr.M.Kalyanasundaram, Ph.D.,",
  role: "Principal",
  message:
    "The agricultural sector today faces a critical need for skilled and quality human resources to address growing global challenges. With increasing food demand, limited natural resources, and climate uncertainties, the role of education in agriculture has become more important than ever. At JKKMCAS, the B.Sc. (Hons.) Agriculture programme is designed to equip students with scientific knowledge, practical skills, and innovative thinking. Our goal is to nurture future professionals who can drive sustainable agricultural growth and emerge as job creators rather than job seekers.",
};

const About = () => {
  const [page, setPage] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPage() {
      const { data } = await supabase.from("pages").select("*").eq("slug", "about").maybeSingle();
      if (data) setPage(data);
      setLoading(false);
    }
    fetchPage();
  }, []);

  if (loading) {
    return <div className="min-h-[70vh] flex items-center justify-center">Loading...</div>;
  }

  const body = page?.body || {};
  const blocks = body.blocks || [];

  // Use dynamic content if available in the 'body' JSON, otherwise fallback to defaults
  const founder = body.founder || DEFAULT_FOUNDER;
  const chairperson = body.chairperson || DEFAULT_CHAIRPERSON;
  const secretary = body.secretary || DEFAULT_SECRETARY;
  const principal = body.principal || DEFAULT_PRINCIPAL;

  return (
    <>
      <PageHero
        eyebrow={page?.hero_eyebrow || "About Us"}
        title={page?.title || "Rooted in heritage. Growing the future."}
        subtitle={page?.hero_subtitle || "A decade of cultivating excellence in agricultural science, research and rural transformation across Tamil Nadu and beyond."}
        image={page?.hero_image_url || heroImg}
        quickLinks={[
          { label: "Founder & Trustee", href: "#founder-trustee" },
          { label: "Vision & Mission", href: "/vision-mission" },
          { label: "Approval Orders", href: "/approval-orders" },
          { label: "Chairperson Message", href: "#chairperson-message" },
          { label: "Secretary Message", href: "#secretary-message" },
          { label: "Principal Message", href: "#principal-message" },
          { label: "Governance", href: "/governance" }
        ]}
      />

      <ExperienceSectionContainer
        founder={founder}
        chairperson={chairperson}
        secretary={secretary}
        principal={principal}
      />

      {blocks.length > 0 && (
        <section className="container mx-auto px-6 lg:px-10 py-24">
          <BlockRenderer blocks={blocks} />
        </section>
      )}
    </>
  );
};

export default About;