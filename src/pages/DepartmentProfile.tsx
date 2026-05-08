import { useParams, Navigate } from "react-router-dom";
import DepartmentLayout from "@/components/DepartmentLayout";
import { departmentsData } from "@/data/departmentsData";

export default function DepartmentProfile() {
  const { slug } = useParams();
  const data = slug ? departmentsData[slug] : undefined;

  if (!data) return <Navigate to="/academics" replace />;

  return (
    <DepartmentLayout
      eyebrow="Department"
      title={data.name}
      subtitle={data.summary}
      intro={data.overview}
      heroImage={data.cover}
      subjects={data.subjects}
    />
  );
}
