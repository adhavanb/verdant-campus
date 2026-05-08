import { useEffect, useState } from "react";
import PageHero from "@/components/PageHero";
import ExperienceSectionContainer from "@/components/ExperienceSection";
import heroImg from "@/assets/page-about.jpg";
import { API_BASE_URL, getFullUrl } from "@/config";

const DEFAULTS = {
  founder: {
    name: "Shri J.K.K.Munirajah", role: "Founder & Trustee",
    message: "Annai J.K.K. Sampoorani Ammal Charitable Trust, founded in 1971 by Shri J.K.K. Munirajah, stands as a symbol of service in education, healthcare, and social welfare. With over four decades of industrial and administrative experience, he established institutions ranging from hospitals and paramedical colleges to polytechnic and ITI campuses across Tamil Nadu.",
  },
  chairperson: {
    name: "Mrs.M.Vasanthakumari Munirajah", role: "Chairperson",
    message: "With over 45 years of educational excellence, the JKKM Group of Institutions continues its commitment to quality education. Recognizing the growing importance of agriculture, J.K.K.Munirajah College of Agricultural Science was established in 2014 to develop skilled professionals and support farming communities through scientific knowledge and innovation.",
  },
  secretary: {
    name: "Mrs.M.Kasthuri Priya Krupakar Murali MBA.,", role: "Secretary",
    message: "In a rapidly changing world, education must nurture growth in every dimension. JKKM Group of Institutions stands as a center of learning that promotes self-discipline, self-learning, and confidence in every student. We believe true education goes beyond academics—it is a collective effort of students, faculty, and management working together towards empowering a stronger India.",
  },
  principal: {
    name: "Dr.M.Kalyanasundaram, Ph.D.,", role: "Principal",
    message: "The agricultural sector today faces a critical need for skilled and quality human resources to address growing global challenges. At JKKMCAS, the B.Sc. (Hons.) Agriculture programme is designed to equip students with scientific knowledge, practical skills, and innovative thinking. Our goal is to nurture future professionals who can drive sustainable agricultural growth.",
  },
};

const About = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/about_persons_api.php?type=all`)
      .then(res => res.json())
      .then((rows: any[]) => {
        const mapped: any = {};
        rows.forEach(r => { mapped[r.person_type] = r; });
        setData(mapped);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const resolve = (type: string) => {
    const db = data?.[type];
    const def = (DEFAULTS as any)[type];
    if (!db) return def;
    return {
      name:      db.name      || def.name,
      role:      db.role      || def.role,
      message:   db.message   || def.message,
      image_url: db.image_url ? getFullUrl(db.image_url) : undefined,
    };
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <>
      <PageHero
        slug="about"
        eyebrow="About Us"
        title="Rooted in heritage. Growing the future."
        subtitle="A decade of cultivating excellence in agricultural science, research and rural transformation across Tamil Nadu and beyond."
        image={heroImg}
        quickLinks={[
          { label: "Founder & Trustee",   href: "#founder-trustee" },
          { label: "Vision & Mission",    href: "/vision-mission" },
          { label: "Approval Orders",     href: "/approval-orders" },
          { label: "Chairperson Message", href: "#chairperson-message" },
          { label: "Secretary Message",   href: "#secretary-message" },
          { label: "Principal Message",   href: "#principal-message" },
          { label: "Governance",          href: "/governance" },
        ]}
      />

      <ExperienceSectionContainer
        founder={resolve("founder")}
        chairperson={resolve("chairperson")}
        secretary={resolve("secretary")}
        principal={resolve("principal")}
      />
    </>
  );
};

export default About;