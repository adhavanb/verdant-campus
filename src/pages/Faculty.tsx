import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/page-faculty.jpg";
import { Mail, Linkedin, BookOpen } from "lucide-react";

const facultyData = [
  {
    department: "Agronomy & Agro-Forestry",
    members: [
      { name: "Dr. P. Manickasundaram", role: "Agronomy" },
      { name: "Mr. V. Mohankumar", role: "Agronomy" },
      { name: "Mr. K. Selvakumar", role: "Agronomy" },
      { name: "Dr. K. Sangeetha", role: "Agronomy" },
      { name: "Dr. S. Gowtham", role: "Agronomy" },
      { name: "Dr. V. Manimaran", role: "Agro-Forestry" },
    ]
  },
  {
    department: "Agricultural Economics, Maths & Computer Science",
    members: [
      { name: "Dr. P. Parama Sivam", role: "Agrl. Economics" },
      { name: "Dr. K. Kumaresh", role: "Agribusiness Management" },
      { name: "Dr. T. S. Senthilnathan", role: "Agribusiness Management" },
      { name: "Dr. T. Kumareswaran", role: "Agrl. Economics" },
      { name: "Dr. S. Muthusamy", role: "Agrl. Statistics" },
      { name: "Mrs. P. Latha", role: "Computer Science" },
    ]
  },
  {
    department: "Agricultural Extension & Communication",
    members: [
      { name: "Dr. M. Ganapathy Ramu", role: "Agrl. Extension" },
      { name: "Mr. C. Bhagavathsingh", role: "Agrl. Extension" },
      { name: "Mrs. R. Chitra", role: "English" },
      { name: "Dr. S. Anbuthangam", role: "Tamil" },
    ]
  },
  {
    department: "Entomology",
    members: [
      { name: "Dr. K. Gunasekaran", role: "Entomology" },
      { name: "Dr. P. Sakthivel", role: "Entomology" },
      { name: "Dr. R. Gowthami", role: "Entomology" },
      { name: "Dr. T. D. Jayabal", role: "Nematology" },
    ]
  },
  {
    department: "Genetics & Plant Breeding",
    members: [
      { name: "Dr. S. Sumathi", role: "Seed Science and Technology" },
      { name: "Dr. V. K. I. Sri Subalakhshmi", role: "Genetics & Plant Breeding" },
      { name: "Dr. S. B. Mariyappan", role: "Genetics & Plant Breeding" },
      { name: "Dr. V. Sandhiya", role: "Genetics & Plant Breeding" },
    ]
  },
  {
    department: "Horticulture",
    members: [
      { name: "Dr. P. Gunasekaran", role: "Horticulture" },
      { name: "Dr. V. Rajamanickam", role: "Horticulture" },
      { name: "Dr. C. Muniyappan", role: "Horticulture" },
      { name: "Mrs. M. Gowri", role: "Horticulture" },
      { name: "Dr. D. Malathi", role: "Food Science & Technology" },
      { name: "Dr. S. Jayabharathi", role: "Food Science & Technology" },
      { name: "Dr. A. Lavanya", role: "Food Science & Technology" },
    ]
  },
  {
    department: "Soil Science and Agricultural Chemistry",
    members: [
      { name: "Dr. M. Sudhakaran", role: "Environmental Sciences" },
      { name: "Dr. P. Gunavathi", role: "Soil Science & Agrl. Chemistry" },
      { name: "Mr. C. Dhayanithi", role: "Soil Science & Agrl. Chemistry" },
      { name: "Mr. M. Manojkumar", role: "Soil Science & Agrl. Chemistry" },
    ]
  },
  {
    department: "Plant Pathology",
    members: [
      { name: "Dr. R. Deepa Sankari", role: "Plant Pathology" },
      { name: "Dr. M. Dhivya", role: "Plant Pathology" },
      { name: "Dr. J. Shajith Basha", role: "Plant Pathology" },
    ]
  },
  {
    department: "Animal Sciences, Dairy & Poultry",
    members: [
      { name: "Mrs. V. Kokulavani", role: "Animal Sciences" },
    ]
  },
  {
    department: "Agricultural Engineering & Farm Management",
    members: [
      { name: "Dr. G. Vijayakumar", role: "Agrl. Engineering" },
      { name: "Mr. M. Sarathkumar", role: "Agrl. Management" },
    ]
  },
  {
    department: "Biochemistry & Crop Physiology",
    members: [
      { name: "Dr. D. Hamsa", role: "Biochemistry" },
      { name: "Mrs. N. Soundharya", role: "Crop Physiology" },
      { name: "Mr. N. Karthikeyan", role: "Biotechnology" },
    ]
  }
];

const getInitials = (name: string) => {
  const parts = name.replace(/Dr\.|Mr\.|Mrs\./g, "").trim().split(" ");
  if (parts.length > 1) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return parts[0].substring(0, 2).toUpperCase();
};

const Faculty = () => (
  <>
    <PageHero
      eyebrow="Faculty"
      title="Mentors who shape minds and fields."
      subtitle="Our distinguished faculty bring decades of research, industry expertise and a passion for cultivating agricultural innovation."
      image={heroImg}
      quickLinks={facultyData.map((d) => ({
        label: d.department.split(" ")[0],
        href: `#${d.department.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`
      }))}
    />

    <section id="profiles" className="container mx-auto px-6 lg:px-10 py-24 space-y-32">
      {facultyData.map((dept, deptIndex) => (
        <div key={deptIndex} id={dept.department.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="scroll-mt-32">
          
          <SectionReveal>
            <div className="flex items-center gap-4 mb-12">
              <div className="h-px bg-border flex-1 max-w-[50px] sm:max-w-[100px]" />
              <h2 className="font-heading text-3xl lg:text-4xl font-bold text-agri-deep text-center">
                {dept.department}
              </h2>
              <div className="h-px bg-border flex-1" />
            </div>
          </SectionReveal>

          <SectionReveal stagger className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-3 gap-y-6 md:gap-x-6 md:gap-y-10">
            {dept.members.map((member, idx) => (
              <div key={idx}>
                {/* 
                  Profile Card Layout - Compact Version
                  Maintains the overlapping aesthetic but in a much smaller footprint.
                */}
                <div className="relative w-full group isolate flex items-center">
                  
                  {/* Image Container (Background) */}
                  <div className="w-[60%] aspect-[3/4] rounded-2xl overflow-hidden bg-agri-soft/30 shadow-md relative flex-shrink-0">
                    <img 
                      src={`https://api.dicebear.com/7.x/notionists/svg?seed=${member.name.replace(/[^a-zA-Z]+/g, "")}&backgroundColor=e2e8f0`} 
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  {/* Overlapping Info Card (Dark Panel) */}
                  <div className="absolute right-0 w-[55%] bg-[#1a1a1a] rounded-2xl p-4 sm:p-5 shadow-xl transition-transform duration-500 group-hover:-translate-y-1 z-10">
                    <h3 className="text-white font-bold text-sm leading-snug mb-1">
                      {member.name}
                    </h3>
                    <p className="text-[#a1a1aa] text-xs font-medium mb-3 pb-3 border-b border-white/10 leading-tight">
                      {member.role}
                    </p>
                    
                    <div className="flex gap-2">
                      <button className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-agri-leaf hover:text-white transition-all duration-300">
                         <Mail className="w-3.5 h-3.5" />
                      </button>
                      <button className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-agri-leaf hover:text-white transition-all duration-300">
                         <BookOpen className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </SectionReveal>
        </div>
      ))}
    </section>

    {/* PUBLICATIONS SECTION */}
    <section id="publications" className="container mx-auto px-6 lg:px-10 pb-24 scroll-mt-28 space-y-16">
      <SectionReveal>
        <h2 className="font-heading text-4xl font-bold text-agri-deep mb-4">Publications</h2>
        <p className="text-muted-foreground max-w-2xl">
          Research papers, journal articles, books, and conference proceedings authored by our esteemed faculty.
        </p>
      </SectionReveal>

      {/* BOOKS SECTION */}
      <SectionReveal>
        <div className="flex items-center gap-3 mb-8">
          <BookOpen className="w-8 h-8 text-agri-leaf" />
          <h3 className="font-heading text-2xl font-bold text-agri-deep">Books & Test Papers</h3>
        </div>
        
        <div className="grid gap-4">
          {[
            {
              title: "AEX 101 - MOCK TEST PAPERS FOR FINAL THEORY EXAMINATION (eBook)",
              author: "Dr. M. Ganapathy Ramu, AP(AEX)",
              type: "eBook"
            },
            {
              title: "Multiple Choice Questions In Rural Sociology",
              author: "Dr. M. Ganapathy Ramu, AP(AEX)",
              type: "Paperback - 2022 Edition"
            },
            {
              title: "MULTIPLE CHOICE QUESTIONS IN RURAL SOCIOLOGY",
              author: "Dr. M. Ganapathy Ramu, AP(AEX)",
              type: "Paperback - 2023 Edition"
            },
            {
              title: "Mock Test Papers for Final Theory Examination AEX 101 Rural Sociology and Educational Psychology (2+0)",
              author: "Dr. M. Ganapathy Ramu, AP(AEX)",
              type: "Paperback - 2023 Edition"
            }
          ].map((book, idx) => (
            <div key={idx} className="group p-6 rounded-2xl border border-border bg-white hover:border-agri-leaf hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-agri-soft/50 text-agri-leaf flex items-center justify-center font-bold shrink-0">
                  {idx + 1}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-lg text-agri-deep group-hover:text-agri-green transition-colors">
                    {book.title}
                  </h4>
                  <p className="text-sm text-muted-foreground mt-1">Authored by <span className="font-semibold text-agri-deep">{book.author}</span></p>
                </div>
              </div>
              <div className="shrink-0">
                <span className="px-4 py-1.5 rounded-full bg-agri-soft/30 text-agri-deep text-xs font-bold tracking-wider uppercase">
                  {book.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </SectionReveal>

      {/* POPULAR ARTICLES SECTION */}
      <SectionReveal>
        <div className="flex items-center gap-3 mb-6">
          <BookOpen className="w-8 h-8 text-agri-leaf" />
          <h3 className="font-heading text-2xl font-bold text-agri-deep">Popular Articles</h3>
        </div>
        <div className="p-10 rounded-2xl border border-dashed border-border bg-agri-soft/10 text-center">
          <p className="text-muted-foreground italic">List of popular articles will be updated soon.</p>
        </div>
      </SectionReveal>
    </section>
  </>
);

export default Faculty;
