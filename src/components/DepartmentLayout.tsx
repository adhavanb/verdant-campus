import { useState, ReactNode } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import g1 from "@/assets/gallery/g1.jpg";
import g2 from "@/assets/gallery/g2.jpg";
import g3 from "@/assets/gallery/g3.jpg";
import g4 from "@/assets/gallery/g4.jpg";
import g5 from "@/assets/gallery/g5.jpg";
import g6 from "@/assets/gallery/g6.jpg";
import g7 from "@/assets/gallery/g7.jpg";
import g8 from "@/assets/gallery/g8.jpg";
import g9 from "@/assets/gallery/g9.jpg";
import g10 from "@/assets/gallery/g10.jpg";
import g11 from "@/assets/gallery/g11.jpg";
import g12 from "@/assets/gallery/g12.jpg";

export interface Course {
  code: string;
  title: string;
  credits: string;
}

export interface Subject {
  id: string;
  title: string;
  desc: string;
  quote?: string;
  courses?: Course[];
}

export interface DepartmentLayoutProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  intro: string;
  heroImage: string;
  subjects: Subject[];
  /** Optional caption tag for the gallery image set */
  galleryEyebrow?: string;
}

const galleryImages = [g1, g2, g3, g4, g5, g6, g7, g8, g9, g10, g11, g12];

const galleryCaptions = [
  "Field Practicum",
  "Mechanised Sowing",
  "Plantation Drive",
  "Animal Husbandry",
  "Vermicompost Unit",
  "Crop Diagnostics",
  "Dairy Block",
  "Chemistry Lab",
  "Trial Plots",
  "Soil Analytics",
  "Organic Beds",
  "Entomology Lab",
];

const departmentsList = [
  { path: "/academics/departments/crop-management", name: "Crop Management" },
  { path: "/academics/departments/crop-improvement", name: "Crop Improvement" },
  { path: "/academics/departments/crop-protection", name: "Crop Protection" },
  { path: "/academics/departments/horticulture", name: "Horticulture" },
  { path: "/academics/departments/social-science", name: "Social Science" },
];

const DepartmentLayout = ({
  eyebrow = "Department",
  title,
  subtitle,
  intro,
  heroImage,
  subjects,
  galleryEyebrow = "Life at the Department",
}: DepartmentLayoutProps) => {
  const [activeTab, setActiveTab] = useState(subjects[0]?.id);
  const { pathname } = useLocation();

  const currentIndex = departmentsList.findIndex((d) => d.path === pathname);
  const prevDept = currentIndex > 0 ? departmentsList[currentIndex - 1] : null;
  const nextDept = currentIndex !== -1 && currentIndex < departmentsList.length - 1 ? departmentsList[currentIndex + 1] : null;

  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
        image={heroImage}
        quickLinks={[
          ...subjects.map((s) => ({ label: s.title, href: `#${s.id}` })),
          { label: "Gallery", href: "#gallery" },
        ]}
      />

      {/* Intro + sub-discipline tabs */}
      <section className="py-16 lg:py-20 bg-gradient-to-b from-background to-agri-soft/20">
        <div className="container mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid lg:grid-cols-12 gap-10 items-start"
          >
            <div className="lg:col-span-7">
              <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-leaf mb-3">
                Overview
              </p>
              <h2 className="font-heading font-black text-3xl lg:text-4xl text-agri-deep mb-5 leading-tight">
                {title}
              </h2>
              <p className="text-muted-foreground leading-relaxed text-base lg:text-lg whitespace-pre-line">
                {intro}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white border border-border/60 shadow-sm p-7">
                <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-leaf mb-3">
                  The department consists of
                </p>
                <ul className="space-y-2">
                  {subjects.map((s, i) => (
                    <li key={s.id}>
                      <button
                        onClick={() => {
                          setActiveTab(s.id);
                          document
                            .getElementById(s.id)
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className={`w-full flex items-center gap-3 text-left px-4 py-2.5 rounded-xl transition-all ${
                          activeTab === s.id
                            ? "bg-agri-deep text-white shadow-md"
                            : "hover:bg-agri-soft/50 text-agri-deep"
                        }`}
                      >
                        <span className="font-mono text-xs opacity-70 w-6">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-heading font-semibold text-sm">
                          {s.title}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Subject sections */}
      {subjects.map((subject, idx) => (
        <section
          key={subject.id}
          id={subject.id}
          className={`py-16 lg:py-20 scroll-mt-28 ${
            idx % 2 === 0 ? "bg-white" : "bg-gradient-to-b from-agri-soft/30 to-white"
          }`}
        >
          <div className="container mx-auto px-6 lg:px-10 max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-10"
            >
              <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-leaf mb-3">
                Subject Area {String(idx + 1).padStart(2, "0")}
              </p>
              <h2 className="font-heading font-black text-2xl lg:text-3xl text-agri-deep mb-4">
                {subject.title}
              </h2>
              {subject.quote && (
                <blockquote className="border-l-4 border-agri-yellow pl-4 italic text-muted-foreground mb-4">
                  {subject.quote}
                </blockquote>
              )}
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {subject.desc}
              </p>
            </motion.div>

            {subject.courses && subject.courses.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <p className="text-sm font-bold text-agri-deep mb-4">Courses Offered:</p>
                <div className="overflow-hidden rounded-2xl border border-border/60 bg-white shadow-sm overflow-x-auto">
                  <table className="w-full min-w-[640px]">
                    <thead className="bg-agri-soft/60">
                      <tr>
                        <th className="text-left text-xs tracking-[0.15em] uppercase font-bold text-agri-leaf px-5 py-3 w-14">S.NO</th>
                        <th className="text-left text-xs tracking-[0.15em] uppercase font-bold text-agri-leaf px-5 py-3 w-32">COURSE CODE</th>
                        <th className="text-left text-xs tracking-[0.15em] uppercase font-bold text-agri-leaf px-5 py-3">TITLE</th>
                        <th className="text-left text-xs tracking-[0.15em] uppercase font-bold text-agri-leaf px-5 py-3 w-32">CREDIT HOURS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {subject.courses.map((course, i) => (
                        <tr
                          key={`${subject.id}-${course.code}-${i}`}
                          className="border-t border-border/40 hover:bg-agri-soft/20 transition-colors"
                        >
                          <td className="px-5 py-3 text-sm font-mono text-muted-foreground">
                            {String(i + 1).padStart(2, "0")}
                          </td>
                          <td className="px-5 py-3 text-sm font-bold text-agri-leaf">
                            {course.code}
                          </td>
                          <td className="px-5 py-3 text-sm text-agri-deep">{course.title}</td>
                          <td className="px-5 py-3 text-sm text-muted-foreground">{course.credits}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </div>
        </section>
      ))}

      {/* 12-image collage gallery */}
      <section
        id="gallery"
        className="py-20 lg:py-28 bg-agri-deep relative overflow-hidden scroll-mt-28"
      >
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            background:
              "radial-gradient(60% 60% at 80% 20%, hsl(var(--agri-yellow) / 0.4), transparent 60%), radial-gradient(50% 50% at 10% 90%, hsl(var(--agri-leaf) / 0.5), transparent 60%)",
          }}
          aria-hidden
        />

        <div className="container mx-auto px-6 lg:px-10 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mb-14"
          >
            <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-yellow mb-3">
              {galleryEyebrow}
            </p>
            <h2 className="font-heading font-black text-3xl lg:text-5xl text-white leading-tight">
              From classrooms to <span className="text-agri-yellow">crop fields</span>.
            </h2>
            <p className="text-white/70 mt-4">
              A glimpse of practicals, field visits, lab work and farm life that shape every learner.
            </p>
          </motion.div>

          {/* Asymmetric 12-image masonry collage */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 auto-rows-[140px] md:auto-rows-[170px] gap-3 md:gap-4">
            {galleryImages.map((src, i) => {
              // Curated span pattern: tall/wide variations for editorial feel
              const spans = [
                "col-span-2 row-span-2",        // 1 — big
                "col-span-2 row-span-1",        // 2 — wide
                "col-span-2 row-span-2",        // 3 — big
                "col-span-1 row-span-1",        // 4
                "col-span-1 row-span-1",        // 5
                "col-span-2 row-span-2",        // 6 — big
                "col-span-2 row-span-1",        // 7 — wide
                "col-span-2 row-span-2",        // 8 — big
                "col-span-1 row-span-2",        // 9 — tall
                "col-span-1 row-span-1",        // 10
                "col-span-2 row-span-1",        // 11 — wide
                "col-span-2 row-span-2",        // 12 — big
              ];
              return (
                <motion.figure
                  key={i}
                  initial={{ opacity: 0, scale: 0.92, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.55, delay: (i % 6) * 0.06, ease: "easeOut" }}
                  whileHover={{ scale: 1.02 }}
                  className={`group relative overflow-hidden rounded-2xl ring-1 ring-white/10 shadow-2xl ${spans[i]}`}
                >
                  <img
                    src={src}
                    alt={galleryCaptions[i]}
                    width={800}
                    height={600}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 40%, hsl(var(--agri-deep) / 0.85))",
                    }}
                  />
                  <figcaption className="absolute bottom-3 left-3 right-3 text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                    <span className="text-[10px] tracking-[0.25em] uppercase text-agri-yellow font-bold">
                      0{((i % 9) + 1)}
                    </span>
                    <p className="font-heading font-semibold text-sm leading-tight">
                      {galleryCaptions[i]}
                    </p>
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* Department Navigation */}
      {(prevDept || nextDept) && (
        <section className="py-12 border-t border-border/40 bg-white">
          <div className="container mx-auto px-6 lg:px-10">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 max-w-5xl mx-auto">
              {prevDept ? (
                <Link
                  to={prevDept.path}
                  className="group flex flex-col w-full sm:w-1/2 items-start p-6 rounded-2xl hover:bg-agri-soft/20 transition-colors border border-transparent hover:border-border/40"
                >
                  <span className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-bold text-agri-leaf mb-2">
                    <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                    Previous Department
                  </span>
                  <span className="font-heading font-bold text-xl text-agri-deep group-hover:text-agri-green transition-colors">
                    {prevDept.name}
                  </span>
                </Link>
              ) : (
                <div className="w-full sm:w-1/2" />
              )}

              {nextDept ? (
                <Link
                  to={nextDept.path}
                  className="group flex flex-col w-full sm:w-1/2 items-end text-right p-6 rounded-2xl hover:bg-agri-soft/20 transition-colors border border-transparent hover:border-border/40"
                >
                  <span className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-bold text-agri-leaf mb-2">
                    Next Department
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="font-heading font-bold text-xl text-agri-deep group-hover:text-agri-green transition-colors">
                    {nextDept.name}
                  </span>
                </Link>
              ) : (
                <div className="w-full sm:w-1/2" />
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default DepartmentLayout;

export const __unused: ReactNode = null;
