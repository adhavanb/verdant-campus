import DepartmentLayout, { Subject } from "@/components/DepartmentLayout";
import heroImg from "@/assets/page-academics.jpg";

const subjects: Subject[] = [
  {
    id: "plant-breeding-genetics",
    title: "Plant Breeding and Genetics",
    desc: "Plant Breeding is the science of changing the traits of plants to produce desired characteristics. It has been used to improve nutritional quality of products for humans and animals. International development agencies recognise breeding new crops as critical for food security — developing varieties that are higher yielding, disease resistant, drought tolerant and regionally adapted. Plant breeding ranges from selecting desirable plants for propagation to molecular techniques rooted in genetics and chromosomes.",
    courses: [
      { code: "PBG 101", title: "Introduction to Agricultural Botany", credits: "1+1" },
      { code: "PBG 201", title: "Fundamentals of Genetics", credits: "2+1" },
      { code: "PBG 301", title: "Fundamentals of Plant Breeding", credits: "2+1" },
      { code: "PBG 302", title: "Crop Improvement", credits: "2+1" },
    ],
  },
  {
    id: "seed-science",
    title: "Seed Science and Technology",
    desc: "Seed Technology is an interdisciplinary science encompassing seed production, handling, processing, storage, testing, certification, quality control, marketing and distribution. The seed acts as a carrier of the genetic potential of improved varieties and hybrids. Conjunctive use of quality seed with water, fertilizer and plant protection chemicals taps the superior potential of high-yielding varieties and brings real benefits to farmers.",
    courses: [
      { code: "SST 201", title: "Principles of Seed Technology", credits: "2+1" },
    ],
  },
  {
    id: "agricultural-biotechnology",
    title: "Agricultural Bio-Technology",
    desc: "Plant Biotechnology is a fast-emerging science that complements plant breeding by increasing the diversity of genes and germplasm available for incorporation into crops, and by significantly shortening the time required to produce new cultivars, varieties and hybrids. It is a helpful tool in maintaining crop productivity to sustain the food requirements of the people.",
    courses: [
      { code: "ABT 301", title: "Plant Bio-technology", credits: "2+1" },
    ],
  },
];

const CropImprovement = () => (
  <DepartmentLayout
    eyebrow="Department"
    title="Department of Crop Improvement"
    subtitle="Engineering tomorrow's varieties — combining classical breeding, seed science and modern biotechnology."
    intro="Crop Improvement refers to the genetic alteration of plants to satisfy human needs. As a result of the ever-increasing world population, modern scientific methods of crop improvement became necessary to increase productivity as well as maintain quality of food crops. The Department of Crop Improvement at JKKMCAS is involved in the teaching and research of scientific and conventional plant breeding techniques and biotechnological innovations."
    heroImage={heroImg}
    subjects={subjects}
  />
);

export default CropImprovement;
