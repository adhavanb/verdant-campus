import DepartmentLayout, { Subject } from "@/components/DepartmentLayout";
import heroImg from "@/assets/page-academics.jpg";

const subjects: Subject[] = [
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
    quote:
      "Soils are the heart of the terrestrial ecosystems. An understanding of the soil system is therefore key to the success and environmental harmony of any human endeavor on the land. – Ray R. Weil",
    desc: "“No life on the earth without Soil”. The department caters the urge and needs of soil in perspective of cultivation and conservation in young undergraduate students of JKKMCAS; and it covers area in the spectrum of sciences deals with fundamentals, soil resource inventory, soil fertility, remote sensing and management of problematic soils throughout the course curriculum of B.Sc. (Hons.) Agriculture.",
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
    desc: "Agricultural Microbiology is a branch of agriculture dealing with plant-associated microbes and plant diseases. It is oriented towards soil fertility — microbial degradation of organic matter and soil nutrient transformations for the exploitation of microbial resources in agriculture and agro-industrial processes. Beneficial microbes find uses as biofertilizers, phytostimulators, bioherbicides, biopesticides and bioremediators.",
    courses: [
      { code: "AGM 201", title: "Fundamentals of Microbiology", credits: "2+1" },
      { code: "SAC 301", title: "Soil and Applied Microbiology", credits: "1+1" },
    ],
  },
  {
    id: "animal-husbandry",
    title: "Animal Husbandry",
    desc: "Animal Husbandry is a vital component of agriculture and rural economy. Promotion of knowledge on animal husbandry leads to scientific and integrated farm management for sustainable yield. It is inseparable from agro-forestry and agriculture in ensuring the food security of the nation, and assures employment for rural women — contributing greatly to women empowerment.",
    courses: [
      { code: "AMP 201", title: "Livestock and Poultry Management", credits: "2+1" },
    ],
  },
  {
    id: "crop-physiology",
    title: "Crop Physiology",
    desc: "Crop Physiology studies all the internal activities of plants — the chemical and physical processes associated with their life. It covers photosynthesis, respiration, plant nutrition, plant hormone functions, tropisms, photoperiodism, photomorphogenesis, environmental stress physiology, seed germination, dormancy, stomatal function and transpiration. All applied sciences depend on crop physiology for information about how crops grow, develop and respond.",
    courses: [
      { code: "CRP 101", title: "Fundamentals of Crop Physiology", credits: "2+1" },
    ],
  },
  {
    id: "environmental-sciences",
    title: "Environmental Sciences",
    desc: "Environmental science deals with the study of interaction between human systems and natural systems. It covers climate change, natural resources, energy, pollution and environmental issues. The demand for experts in agricultural and environmental sciences is rising as new envisioning approaches enrich agriculture and forestry research.",
    courses: [
      { code: "ENS 201", title: "Environmental Studies & Disaster Management", credits: "2+1" },
      { code: "ENS 301", title: "Environmental Pollution and Management", credits: "1+1" },
    ],
  },
  {
    id: "biochemistry",
    title: "Biochemistry",
    desc: "In agriculture, biochemistry plays a valuable role in farming, fishery, poultry, sericulture and beekeeping. It helps in the prevention of disease, supports plant growth, enhances yield and detects adulteration in food material.",
    courses: [
      { code: "BIC 101", title: "Fundamentals of Plant Biochemistry", credits: "2+1" },
    ],
  },
  {
    id: "agricultural-engineering",
    title: "Agricultural Engineering",
    desc: "Agricultural Engineering is concerned with the design, construction and improvement of farming equipment and machinery. It integrates engineering technology with biological science to design machinery, equipment and structures, manage agricultural resources, and engineer food and post-harvest processes.",
    courses: [
      { code: "SWE 101", title: "Soil and Water Conservation Engineering", credits: "2+1" },
      { code: "ERG 211", title: "Renewable Energy", credits: "1+0" },
      { code: "APE 311", title: "Post-Harvest and Food Engineering", credits: "1+1" },
      { code: "FMP 111", title: "Farm Machinery and Power", credits: "1+1" },
    ],
  },
];

const CropManagement = () => (
  <DepartmentLayout
    eyebrow="Department"
    title="Department of Crop Management"
    subtitle="From sowing to harvest, storage and distribution — building farm economies through better land, water and nutrient efficiency."
    intro="Crop management begins with sowing of seeds, continues with crop maintenance during growth and development, and ends with harvest, storage and distribution. These techniques enable better farm economy by elevating the utilization of land, water and nutrients with improved efficiency. The Department of Crop Management at JKKMCAS teaches diverse crop management strategies to undergraduate students through laboratory analysis and farm management."
    heroImage={heroImg}
    subjects={subjects}
  />
);

export default CropManagement;
