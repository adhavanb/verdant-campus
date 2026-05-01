import DepartmentLayout, { Subject } from "@/components/DepartmentLayout";
import heroImg from "@/assets/page-academics.jpg";

const subjects: Subject[] = [
  {
    id: "agricultural-entomology",
    title: "Agricultural Entomology",
    desc: "The Department of Agricultural Entomology was started in 2015. B.Sc. (Hons.) Agriculture students are offered courses on fundamentals, economic entomology, and pest management of field and horticultural crop pests. A Sericulture Unit established in 2015 in the SNI Block supports the Experiential Learning course on Commercial Cocoon Production and entrepreneurship training. The unit's focus is not only on insect pests but also on beneficial arthropods that contribute to ecosystem services such as biological control and pollination.",
    courses: [
      { code: "AEN 201", title: "Fundamentals of Entomology", credits: "2+1" },
      { code: "AEN 202", title: "Beneficial Insects and Principles of Insect Pest Management", credits: "2+1" },
      { code: "AEN 301", title: "Pests of Crops and Stored Grain and their Management", credits: "2+1" },
    ],
  },
  {
    id: "plant-pathology",
    title: "Plant Pathology",
    desc: "Plant diseases are an important threat in crop production, causing losses of up to 40%. Plant pathology is a branch of science that deals with the study of cause and management of plant diseases. The discipline has been astoundingly successful in providing knowledge about identification and eco-friendly management of plant diseases to students.",
    courses: [
      { code: "PAT 101", title: "Fundamentals of Plant Pathology", credits: "2+1" },
      { code: "PAT 201", title: "Principles and Integrated Plant Disease Management", credits: "1+1" },
      { code: "PAT 301", title: "Diseases of Field and Horticultural Crops and their Management - I", credits: "1+1" },
      { code: "PAT 302", title: "Diseases of Field and Horticultural Crops and their Management - II", credits: "2+1" },
    ],
  },
  {
    id: "plant-nematology",
    title: "Plant Nematology",
    desc: "Nematology is the scientific study of nematodes — small roundworms that thrive in virtually all environments throughout the world. Plant-parasitic nematodes affect plants in different ways, so the discipline focuses on aspects such as taxonomy, morphology, phylogeny and biology of nematodes with respect to plants.",
    courses: [
      { code: "ANM 201", title: "Introductory Nematology", credits: "1+1" },
    ],
  },
];

const CropProtection = () => (
  <DepartmentLayout
    eyebrow="Department"
    title="Department of Crop Protection"
    subtitle="Defending yields through entomology, pathology and nematology — a triad of integrated, eco-friendly crop care."
    intro="The Department of Crop Protection encompasses the study of insect pests, plant diseases and parasitic nematodes that threaten crop productivity. Through integrated pest management, biological control and eco-friendly chemical strategies, students learn to safeguard crops while preserving beneficial organisms and ecosystem services."
    heroImage={heroImg}
    subjects={subjects}
  />
);

export default CropProtection;
