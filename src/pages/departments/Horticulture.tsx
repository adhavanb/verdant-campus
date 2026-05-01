import DepartmentLayout, { Subject } from "@/components/DepartmentLayout";
import heroImg from "@/assets/page-academics.jpg";

const subjects: Subject[] = [
  {
    id: "horticulture",
    title: "Horticulture",
    desc: "Horticulture is the science and art of production, utilization and improvement of horticultural crops — fruits and vegetables, spices and condiments, flowers, ornamental, plantation, medicinal and aromatic plants. It has gained importance in recent years as an important component in agriculture in India, with new impetus on fruits and vegetables that constitute an important segment of the Indian Dietary System.",
    courses: [
      { code: "HOR 111", title: "Fundamentals of Horticulture", credits: "1+1" },
      { code: "HOR 112", title: "Production Technology for Fruit and Plantation Crops", credits: "1+1" },
      { code: "HOR 211", title: "Production Technology for Vegetables and Spices", credits: "1+1" },
      { code: "HOR 212", title: "Production Technology for Ornamental Crops, MAP and Landscaping", credits: "1+1" },
      { code: "HOR 311", title: "Post-harvest management and value addition of fruits and vegetable crops", credits: "1+1" },
    ],
  },
  {
    id: "forestry",
    title: "Forestry",
    desc: "Forestry has key importance in present-day agriculture. Incorporating forest trees in agricultural fields supports the agriculturist by stabilizing soils and climate, regulating water flow, and providing habitat for pollinators and natural predators of agricultural pests. Agroforestry plays a vital role in protective environmental functions through soil erosion control, restoration of soil fertility and promotion of soil biodiversity.",
    courses: [
      { code: "FOR 111", title: "Introduction to Forestry", credits: "1+1" },
    ],
  },
  {
    id: "food-science-nutrition",
    title: "Food Science and Nutrition",
    quote:
      "The main purpose of food science is to keep our food supply safe and to offer options to our consumers that are healthy. — Fajardo-Lira",
    desc: "Most food materials are of biological origin. Food science is therefore concerned with processes including harvesting, processing, distribution, storage and preparation of food materials. The commitment of food science and nutrition is to advance the science of food, ensure a safe and abundant food supply, and contribute to healthier people everywhere.",
    courses: [
      { code: "FSN 111", title: "Principles of Food Science and Nutrition", credits: "1+1" },
    ],
  },
];

const Horticulture = () => (
  <DepartmentLayout
    eyebrow="Department"
    title="Department of Horticulture"
    subtitle="Where science meets art — cultivating, propagating, processing and marketing horticultural crops."
    intro="Horticulture is the branch of agriculture concerned with intensively cultured plants directly used by people for food, medicinal purposes or aesthetic gratification. It is unique among plant sciences because it involves science and technology while also incorporating art and principles of design. The Department of Horticulture at JKKMCAS teaches scientific methodologies and techniques for cultivation, marketing and value addition of a variety of horticultural crops."
    heroImage={heroImg}
    subjects={subjects}
  />
);

export default Horticulture;
