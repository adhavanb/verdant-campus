import { useParams, Navigate } from "react-router-dom";
import DepartmentLayout from "@/components/DepartmentLayout";

const DEPTS: Record<string, { name: string; summary: string; overview: string; subjects: string[]; cover: string }> = {
  "crop-management": {
    name: "Crop Management",
    summary: "Sustainable agronomic practices and farm productivity systems.",
    overview: "The Department of Crop Management focuses on principles and practices of crop production, agronomy and sustainable farming systems.",
    subjects: ["Agronomy", "Soil Science", "Water Management", "Farming Systems"],
    cover: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=2000",
  },
  "crop-improvement": {
    name: "Crop Improvement",
    summary: "Plant breeding, genetics and biotechnology for next-generation crops.",
    overview: "Research and instruction in crop genetics, breeding methodologies and biotechnology for higher yield and resilience.",
    subjects: ["Genetics", "Plant Breeding", "Biotechnology", "Seed Science"],
    cover: "https://images.unsplash.com/photo-1592982537447-6f2a6a0a0307?w=2000",
  },
  "crop-protection": {
    name: "Crop Protection",
    summary: "Integrated pest, disease and weed management.",
    overview: "Comprehensive study of plant pathology, entomology and IPM strategies to safeguard crop yields.",
    subjects: ["Entomology", "Plant Pathology", "Nematology", "IPM"],
    cover: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=2000",
  },
  "horticulture": {
    name: "Horticulture",
    summary: "Fruits, vegetables, floriculture and post-harvest technology.",
    overview: "The horticulture programme covers cultivation of fruits, vegetables, ornamental plants and post-harvest management.",
    subjects: ["Fruit Science", "Vegetable Science", "Floriculture", "Post-Harvest Tech"],
    cover: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=2000",
  },
  "social-science": {
    name: "Social Science",
    summary: "Agricultural economics, extension and rural sociology.",
    overview: "Bridging research with rural communities through extension education, economics and policy.",
    subjects: ["Agri Economics", "Extension Education", "Rural Sociology", "Statistics"],
    cover: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=2000",
  },
};

export default function DepartmentProfile() {
  const { slug } = useParams();
  const data = slug ? DEPTS[slug] : undefined;
  if (!data) return <Navigate to="/academics" replace />;

  return (
    <DepartmentLayout
      eyebrow="Department"
      title={data.name}
      subtitle={data.summary}
      intro={data.overview}
      heroImage={data.cover}
      subjects={data.subjects.map((s, i) => ({ id: `s${i}`, title: s, desc: s }))}
    />
  );
}
