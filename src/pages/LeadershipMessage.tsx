import { useEffect, useState } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import { API_BASE_URL, getFullUrl } from "@/config";
import { ChevronLeft, Quote } from "lucide-react";

// Import default images as fallbacks
import founderImg from "@/assets/founder.jpg";
import chairpersonImg from "@/assets/chairperson.jpg";
import secretaryImg from "@/assets/secretary.jpg";
import principalImg from "@/assets/principl.jpg";

const DEFAULTS: any = {
  founder: {
    name: "Shri J.K.K.Munirajah",
    role: "Founder & Trustee",
    message: "Annai J.K.K. Sampoorani Ammal Charitable Trust, founded in 1971 by Shri J.K.K. Munirajah, stands as a symbol of service in education, healthcare, and social welfare. With over four decades of industrial and administrative experience, he established institutions ranging from hospitals and paramedical colleges to polytechnic and ITI campuses across Tamil Nadu. His vision was to create an educational ecosystem that empowers rural youth and provides them with world-class opportunities. Under his leadership, the JKKM Group has grown into a prestigious educational conglomerate, nurturing thousands of students and contributing significantly to the social and economic development of the region. His commitment to excellence and his compassionate approach to social service continue to inspire the entire JKKM family.",
    image: founderImg,
    tag: "Founder & Trustee"
  },
  chairperson: {
    name: "Mrs.M.Vasanthakumari Munirajah",
    role: "Chairperson",
    message: "With over 45 years of educational excellence, the JKKM Group of Institutions continues its commitment to quality education. Recognizing the growing importance of agriculture, J.K.K.Munirajah College of Agricultural Science was established in 2014 to develop skilled professionals and support farming communities through scientific knowledge and innovation. Our mission is to bridge the gap between traditional farming practices and modern agricultural technology. We believe that by empowering our students with the latest research and practical training, we are not just building careers but also securing the future of Indian agriculture. JKKMCAS provides a vibrant learning environment where innovation is encouraged, and students are prepared to face global challenges with confidence and integrity.",
    image: chairpersonImg,
    tag: "Chairperson Message"
  },
  secretary: {
    name: "Mrs.M.Kasthuri Priya Krupakar Murali MBA.,",
    role: "Secretary",
    message: "In a rapidly changing world, education must nurture growth in every dimension. JKKM Group of Institutions stands as a center of learning that promotes self-discipline, self-learning, and confidence in every student. We believe true education goes beyond academics—it is a collective effort of students, faculty, and management working together towards empowering a stronger India. Our focus is on holistic development, ensuring that our students are not only academically proficient but also socially responsible and ethically grounded. Through various co-curricular and extra-curricular activities, we aim to discover and nurture the unique talents of every individual, preparing them to lead and succeed in their chosen paths.",
    image: secretaryImg,
    tag: "Secretary Message"
  },
  principal: {
    name: "Dr.M.Kalyanasundaram, Ph.D.,",
    role: "Principal",
    message: "The agricultural sector today faces a critical need for skilled and quality human resources to address growing global challenges. At JKKMCAS, the B.Sc. (Hons.) Agriculture programme is designed to equip students with scientific knowledge, practical skills, and innovative thinking. Our goal is to nurture future professionals who can drive sustainable agricultural growth. With a state-of-the-art campus spanning 250 acres, we provide students with hands-on experience in various agricultural operations. Our faculty members are dedicated to providing quality education and mentoring students to achieve their full potential. We emphasize research and extension activities to ensure that our students are well-versed with the latest developments in the field and can contribute effectively to the farming community.",
    image: principalImg,
    tag: "Principal Message"
  }
};

const LeadershipMessage = () => {
  const { type } = useParams<{ type: string }>();
  const location = useLocation();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Map route path or param to person type
  const typeMap: any = {
    "founder-story": "founder",
    "chairperson-message": "chairperson",
    "secretary-message": "secretary",
    "principal-message": "principal"
  };

  const path = location.pathname.replace(/^\//, "");
  const personType = typeMap[type] || typeMap[path] || "founder";
  const defaults = DEFAULTS[personType];

  useEffect(() => {
    setLoading(true);
    fetch(`${API_BASE_URL}/about_persons_api.php?type=${personType}`)
      .then(res => res.json())
      .then(json => {
        if (json && !Array.isArray(json)) {
          setData(json);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
      
    // Scroll to top on mount
    window.scrollTo(0, 0);
  }, [personType]);

  const person = {
    name: data?.name || defaults.name,
    role: data?.role || defaults.role,
    heading: data?.heading || "Nurturing Excellence In Agricultural Science",
    quote: data?.quote || "Empowering the next generation of agricultural leaders through excellence in education and research.",
    official_label: data?.official_label || "Official Statement",
    message: data?.full_message || data?.message || defaults.message,
    image: data?.image_url ? getFullUrl(data.image_url) : defaults.image,
    tag: defaults.tag
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        slug="leadership"
        eyebrow={person.tag}
        title={person.name}
        subtitle={person.role}
        image={person.image}
      />

      <section className="py-16 md:py-24 relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-agri-soft/20 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-emerald-50/50 blur-3xl rounded-full translate-y-1/2 -translate-x-1/4" />

        <div className="container mx-auto px-6 lg:px-10 max-w-4xl relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link 
              to="/about" 
              className="inline-flex items-center gap-2 text-agri-primary font-medium mb-12 hover:gap-3 transition-all"
            >
              <ChevronLeft size={20} />
              Back to About Us
            </Link>

            <div className="prose prose-lg max-w-none">
              <div className="inline-block px-4 py-1 rounded-full bg-agri-soft text-agri-primary text-xs font-bold tracking-widest uppercase mb-6">
                 Message from the {personType.charAt(0).toUpperCase() + personType.slice(1)}
              </div>
              
              <h2 className="font-heading font-black text-3xl md:text-5xl text-agri-deep mb-10 leading-tight">
                {person.heading.split(' ').map((word: string, i: number, arr: string[]) => {
                  if (i >= arr.length - 3) return <span key={i} className="text-agri-primary">{word} </span>;
                  return word + " ";
                })}
              </h2>

              {/* Quote as a callout */}
              <div className="mb-12 p-8 md:p-10 rounded-[2rem] bg-agri-soft/50 border-l-8 border-agri-primary relative overflow-hidden">
                <Quote size={80} className="absolute -top-4 -right-4 text-agri-primary/10 -rotate-12" />
                <p className="relative z-10 text-agri-deep text-xl md:text-2xl font-heading font-bold italic leading-relaxed">
                  "{person.quote}"
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm bg-white">
                    <img src={person.image} alt={person.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-agri-deep font-bold text-sm">{person.name}</p>
                    <p className="text-agri-primary text-xs font-medium uppercase tracking-wider">{person.role}</p>
                  </div>
                </div>
              </div>

              {/* Main Message Content */}
              <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
                {person.message.split('\n').map((para: string, i: number) => (
                  para.trim() && <p key={i}>{para}</p>
                ))}
              </div>

              {/* Official Statement Footer */}
              <div className="mt-16 pt-8 border-t border-border/60">
                 <div className="flex items-center gap-4">
                    <div className="w-16 h-px bg-agri-primary" />
                    <p className="font-heading font-bold text-agri-deep uppercase tracking-widest text-sm">
                       {person.official_label}
                    </p>
                 </div>
              </div>

              <div className="mt-12">
                <Link 
                  to="/about" 
                  className="inline-flex items-center gap-2 text-agri-primary font-medium hover:gap-3 transition-all"
                >
                  <ChevronLeft size={20} />
                  Back to About Us
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LeadershipMessage;
