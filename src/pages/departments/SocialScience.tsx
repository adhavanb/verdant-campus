import DepartmentLayout, { Subject } from "@/components/DepartmentLayout";
import heroImg from "@/assets/page-academics.jpg";

const subjects: Subject[] = [
  {
    id: "agricultural-economics",
    title: "Agricultural Economics",
    desc: "Agricultural Economics is an applied field of economics concerned with the application of economic theory in optimizing the production and distribution of food and fiber. It studies the allocation, distribution and utilization of resources used — along with the commodities produced — by farming.",
    courses: [
      { code: "AEC 101", title: "Fundamentals of Agricultural Economics", credits: "1+1" },
      { code: "AEC 201", title: "Farm Management, Production and Resource Economics", credits: "1+1" },
      { code: "AEC 301", title: "Agricultural Marketing Trade & Prices", credits: "2+1" },
      { code: "AEC 302", title: "Agricultural Finance and Co-Operation", credits: "1+1" },
    ],
  },
  {
    id: "agricultural-extension",
    title: "Agricultural Extension",
    desc: "Agricultural Extension is the application of scientific research and knowledge to agricultural practices through farmer education — the delivery of information inputs to farmers. Extension services are invaluable in teaching farmers how to improve productivity and are critical to moving research from the lab to the field, ensuring a return on investment in research by translating new knowledge into innovative practices.",
    courses: [
      { code: "AEX 101", title: "Rural Sociology & Educational Psychology", credits: "2+0" },
      { code: "AEX 102", title: "Fundamentals of Agricultural Extension Education", credits: "2+1" },
      { code: "AEX 201", title: "Communication Skills and Personality Development", credits: "1+1" },
      { code: "AEX 301", title: "Entrepreneurship Development and Business Communication", credits: "1+1" },
    ],
  },
  {
    id: "agricultural-statistics",
    title: "Agricultural Statistics",
    desc: "Statistical science is fundamental to agriculture, where the collection, analysis and interpretation of numerical data are concerned. Agricultural research is mainly based on the application of statistical methods that help interpret the data measured in agricultural experiments. Because of the variability inherent in biological and agricultural data, knowledge of statistics is necessary for their understanding and interpretation.",
    courses: [
      { code: "MAT 111", title: "Elementary Mathematics", credits: "1+1" },
      { code: "STA 211", title: "Statistical Methods", credits: "1+1" },
    ],
  },
  {
    id: "rural-management",
    title: "Agricultural and Rural Management",
    desc: "Management and administration in rural and agro-based setups require a dedicated team of qualified professionals with domain expertise. The Agri-business Management and Rural Development course bridges the gap of skilled professionals by nurturing young graduates with industry-relevant and market-specific knowledge that enhances their employability.",
    courses: [
      { code: "ARM 301", title: "Entrepreneurship Development and Business Management", credits: "1+1" },
    ],
  },
  {
    id: "humanities-cs",
    title: "Humanities, Physical Science and Computer Science",
    desc: "Language courses develop interpersonal and communication skills. Computer courses teach essential digital operating skills. Physical activities and yoga improve quality of life, physical and mental fitness, and the overall health of students.",
    courses: [
      { code: "TAM 101", title: "Ilakkiyangalil Vaelanmaiyum Ariviyal Thamizh Payanakkamum", credits: "0+1" },
      { code: "ENG 101", title: "Development Education", credits: "0+1" },
      { code: "ENG 101", title: "Comprehension & Communication Skills in English", credits: "1+1" },
      { code: "NSS/NCC 101", title: "NSS / NCC", credits: "0+1" },
      { code: "PED 101", title: "Physical Education", credits: "0+1" },
      { code: "PED 102", title: "Yoga for Human Excellence", credits: "0+1" },
    ],
  },
];

const SocialScience = () => (
  <DepartmentLayout
    eyebrow="Department"
    title="Department of Social Science"
    subtitle="Society, economics and extension — equipping graduates to translate science into community impact."
    intro="Social science is an academic discipline concerned with society and the relationships among individuals within it, often relying on empirical approaches. The Department of Social Sciences at JKKMCAS aims to teach economic strategies at both farm and national level and a range of extension methodologies — to undergraduate students and to the farming community of this region."
    heroImage={heroImg}
    subjects={subjects}
  />
);

export default SocialScience;
