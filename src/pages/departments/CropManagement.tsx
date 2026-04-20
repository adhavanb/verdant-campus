import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "@/components/PageHero";
import heroImg from "@/assets/page-academics.jpg";

const subjects = [
  {
    id: "agronomy",
    title: "Agronomy",
    desc: "Crop management begins with sowing of seeds which continues with crop maintenance during growth and development, and ends with crop harvest, storage, and distribution. Crop management techniques enable better farm economy by elevating the utilization of land, water and nutrients with improved efficiency.",
    courses: [
      { code: "AGR 101", title: "Fundamentals of Agronomy and Agricultural Heritage", credits: "1+1" },
      { code: "AGR 102", title: "Introductory Agro-meteorology & Climate Change", credits: "1+1" },
      { code: "AGR 201", title: "Crop Production Technology – I (Kharif crops)", credits: "1+1" },
      { code: "AGR 204", title: "Farming System & Sustainable Agriculture", credits: "1+1" },
      { code: "AGR 202", title: "Study Tour Non Gradial compulsory", credits: "0+1*" },
      { code: "AGR 203", title: "Crop Production Technology – II (Rabi crops)", credits: "1+1" },
      { code: "AGR 301", title: "Practical Crop Production - I (Kharif crops)", credits: "0+2" },
      { code: "AGR 302", title: "Rainfed Agriculture & Watershed Management", credits: "1+1" },
      { code: "AGR 303", title: "Practical Crop Production - II (Rabi crops)", credits: "0+2" },
      { code: "AGR 304", title: "Principles of Organic Farming", credits: "1+1" },
    ],
  },
  {
    id: "soil-science",
    title: "Soil Science and Agricultural Chemistry",
    quote: "Soils are the heart of the terrestrial ecosystems. An understanding of the soil system is therefore key to the success and environmental harmony of any human endeavor on the land. – Ray R. Weil",
    desc: "Soils are the heart of the terrestrial ecosystems. An understanding of the soil system is therefore key to the success and environmental harmony of any human endeavor on the land. – Ray R. Weil\n\n“No life on the earth without Soil”. The department caters the urge and needs of soil in perspective of cultivation and conservation in young undergraduate students of JKKMCAS; and it covers area in the spectrum of sciences deals with fundamentals, soil resource inventory, soil fertility, remote sensing and management of problematic soils throughout the course curriculum of B.Sc. (Hons.) Agriculture.",
    courses: [
      { code: "SAC 101", title: "Fundamentals of Soil Science", credits: "2+1" },
      { code: "SAC 201", title: "Soil Resource Inventory", credits: "1+1" },
      { code: "SAC 202", title: "Problematic Soils and Their Management", credits: "2+0" },
      { code: "SCA 301", title: "Manures, Fertilizers and Soil Fertility Management", credits: "2+1" },
    ],
  },
  {
    id: "agricultural-microbiology",
    title: "Agricultural Microbiology",
    desc: "Agricultural Microbiology is a branch of agriculture dealing with plant-associated microbes and plant diseases. Agricultural microbiology is a scientific discipline oriented towards the soil fertility, such as microbial degradation of organic matter and soil nutrient transformations for the exploitation of microbial resources in the main frame of agricultural and agro-industrial processes. The knowledge of microbial pathogens will lead to tools for surveillance and disease prevention. Beneficial microbes may find uses in agriculture as biofertilizers, phytostimulators, bioherbicides, biopesticides, bioremediators etc.",
    courses: [
      { code: "AGM 201", title: "Fundamentals of Microbiology", credits: "2+1" },
      { code: "SAC 301", title: "Soil and Applied Microbiology", credits: "1+1" },
    ],
  },
  {
    id: "animal-husbandry",
    title: "Animal Husbandry",
    desc: "Animal Husbandry is a vital component of agriculture and rural economy. It plays a significant role in the livelihood of rural India. Promotion of knowledge on animal husbandry leads to more scientific and integrated farm management to obtain sustainable yield. It is an inseparable component of agro-forestry and agriculture to ensure the food security of the nation.",
    courses: [
      { code: "AMP 201", title: "Livestock and Poultry Management", credits: "2+1" },
    ],
  },
  {
    id: "crop-physiology",
    title: "Crop Physiology",
    desc: "Crop Physiology is the basic and also applied Science. It includes the study of all the internal activities of plants those chemical and physical processes associated with life of plants. Physio means functions and logy means, study of all the functions of a living plant. Fundamental process such as photosynthesis, respiration, plant nutrition, plant hormone functions, tropisms, nastic movements, Photoperiodism, photomorphogenesis, environmental stress physiology, seed germination, dormancy and stomata function and transpiration.",
    courses: [
      { code: "CRP 101", title: "Fundamentals of Crop Physiology", credits: "2+1" },
    ],
  },
  {
    id: "environmental-sciences",
    title: "Environmental Sciences",
    desc: "Environmental science is a field that deals with the interaction between human systems and natural systems. Nowadays, environmental and sustainability issues are of great importance. The study of environmental science includes the climate change, natural resources, energy, pollution, and environmental issues.",
    courses: [
      { code: "ENS 201", title: "Environmental Studies & Disaster Management", credits: "2+1" },
      { code: "ENS 301", title: "Environmental Pollution and Management", credits: "1+1" },
    ],
  },
  {
    id: "biochemistry",
    title: "Biochemistry",
    desc: "In agriculture, biochemistry plays a valuable role in farming, fishery, poultry, sericulture, beekeeping etc., It helps in prevention of disease, an idea for increase the plant growth, enhance the yield and find the adulteration in food material.",
    courses: [
      { code: "BIC 101", title: "Fundamentals of Plant Biochemistry", credits: "2+1" },
    ],
  },
  {
    id: "agricultural-engineering",
    title: "Agricultural Engineering",
    desc: "Agricultural Engineering is the area of engineering concerned with the design, construction and improvement of farming equipment and machinery. Agricultural engineering integrates the technology with farming. Agricultural engineers apply their knowledge of engineering technology and biological science to design agricultural machinery, equipment and structures.",
    courses: [
      { code: "SWE 101", title: "Soil and Water Conservation Engineering", credits: "2+1" },
      { code: "ERG 211", title: "Renewable Energy", credits: "1+0" },
      { code: "APE 311", title: "Post-Harvest and Food Engineering", credits: "1+1" },
      { code: "FMP 111", title: "Farm Machinery and Power", credits: "1+1" },
    ],
  },
];

export default function CropManagement() {
  const [activeTab, setActiveTab] = useState(subjects[0].id);

  return (
    <>
      <PageHero
        eyebrow="Department"
        title="Department of Crop Management"
        subtitle="Crop management begins with sowing of seeds which continues with crop maintenance during growth and development, and ends with crop harvest, storage, and distribution."
        image={heroImg}
        quickLinks={subjects.map((s) => ({ label: s.title, href: `#${s.id}` }))}
      />

      {/* Intro Section */}
      <section className="py-16 lg:py-20 bg-gradient-to-b from-background to-agri-soft/20">
        <div className="container mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-primary mb-3">
              Academic Focus
            </p>
            <h2 className="font-heading font-black text-3xl lg:text-4xl text-agri-deep mb-6">
              The department consists of
            </h2>
            <div className="flex flex-wrap gap-3">
              {subjects.map((s) => (
                <motion.button
                  key={s.id}
                  onClick={() => setActiveTab(s.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                    activeTab === s.id
                      ? "bg-agri-primary text-white shadow-lg shadow-agri-primary/30"
                      : "bg-white/70 text-agri-deep border border-agri-primary/10 hover:bg-agri-soft/50"
                  }`}
                >
                  {s.title}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content Sections */}
      {subjects.map((subject, idx) => (
        <section
          key={subject.id}
          id={subject.id}
          className={`py-16 lg:py-20 ${idx % 2 === 0 ? "bg-white" : "bg-gradient-to-b from-agri-soft/30 to-white"}`}
        >
          <div className="container mx-auto px-6 lg:px-10 max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-10"
            >
              <p className="text-xs tracking-[0.35em] uppercase font-semibold text-agri-primary mb-3">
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
              <p className="text-muted-foreground leading-relaxed">{subject.desc}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <p className="text-sm font-bold text-agri-deep mb-4">Courses Offered:</p>
              <div className="overflow-hidden rounded-2xl border border-border/60 bg-white shadow-sm">
                <table className="w-full">
                  <thead className="bg-agri-soft/60">
                    <tr>
                      <th className="text-left text-xs tracking-[0.15em] uppercase font-bold text-agri-primary px-5 py-3 w-14">S.NO</th>
                      <th className="text-left text-xs tracking-[0.15em] uppercase font-bold text-agri-primary px-5 py-3 w-28">COURSE CODE</th>
                      <th className="text-left text-xs tracking-[0.15em] uppercase font-bold text-agri-primary px-5 py-3">TITLE</th>
                      <th className="text-left text-xs tracking-[0.15em] uppercase font-bold text-agri-primary px-5 py-3 w-28">CREDIT HOURS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subject.courses.map((course, i) => (
                      <tr key={course.code} className="border-t border-border/40 hover:bg-agri-soft/20 transition-colors">
                        <td className="px-5 py-3 text-sm font-mono text-muted-foreground">{String(i + 1).padStart(2, "0")}</td>
                        <td className="px-5 py-3 text-sm font-bold text-agri-primary">{course.code}</td>
                        <td className="px-5 py-3 text-sm text-agri-deep">{course.title}</td>
                        <td className="px-5 py-3 text-sm text-muted-foreground">{course.credits}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </section>
      ))}
    </>
  );
}