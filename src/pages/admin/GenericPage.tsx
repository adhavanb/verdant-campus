import PageHeader from "@/components/admin/PageHeader";
import UploadBox from "@/components/admin/UploadBox";
import { Plus as PlusIcon, Pencil as PencilIcon, Trash2 as TrashIcon } from "lucide-react";
import { ReactNode, useMemo } from "react";
import { useParams, useLocation } from "react-router-dom";
import { departmentsData } from "@/data/departmentsData";
import { academicsData } from "@/data/academicsData";
import { coCurricularData } from "@/data/coCurricularData";
import { publicationsData } from "@/data/publicationsData";
import { studentsData } from "@/data/studentsData";
import { approvalData } from "@/data/approvalData";
import { homeData } from "@/data/homeData";
import { governanceData } from "@/data/governanceData";

export function PlaceholderForm({ title, subtitle, children, listTitle, items, initialData }: {
  title: string; subtitle?: string; children?: ReactNode;
  listTitle?: string; items?: { id: number | string; label: string; sub?: string }[];
  initialData?: { title: string; subtitle: string; body: string };
}) {
  return (
    <div>
      <PageHeader title={title} subtitle={subtitle}
        actions={<button className="bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition flex items-center gap-2"><PlusIcon className="w-4 h-4" />Add new</button>} />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <h3 className="font-semibold text-slate-900">Content</h3>
          <Field label="Title" placeholder="Section title" defaultValue={initialData?.title} />
          <Field label="Subtitle" placeholder="Short subtitle" defaultValue={initialData?.subtitle} />
          <Field label="Body" placeholder="Write content..." textarea defaultValue={initialData?.body} />
          {children}
          <div className="grid sm:grid-cols-2 gap-4">
            <UploadBox label="Cover image" />
            <UploadBox label="Attachment (PDF)" type="pdf" accept="application/pdf" />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button className="px-4 py-2 text-sm rounded-lg border border-slate-300 hover:bg-slate-50">Cancel</button>
            <button className="px-4 py-2 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">Save changes</button>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="font-semibold text-slate-900 mb-4">{listTitle ?? "Existing entries"}</h3>
          <div className="space-y-2">
            {(items ?? [
              { id: 1, label: "Sample entry 1", sub: "Updated yesterday" },
              { id: 2, label: "Sample entry 2", sub: "Updated last week" },
            ]).map((it) => (
              <div key={it.id} className="flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:border-indigo-300 transition">
                <div>
                  <p className="text-sm font-medium text-slate-800">{it.label}</p>
                  {it.sub && <p className="text-xs text-slate-400">{it.sub}</p>}
                </div>
                <div className="flex gap-1">
                  <button className="p-1.5 text-slate-500 hover:bg-slate-100 rounded"><PencilIcon className="w-3.5 h-3.5" /></button>
                  <button className="p-1.5 text-rose-500 hover:bg-rose-50 rounded"><TrashIcon className="w-3.5 h-3.5" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Field({ label, placeholder, textarea, defaultValue }: { label: string; placeholder?: string; textarea?: boolean; defaultValue?: string }) {
  return (
    <div>
      <label className="text-xs font-medium text-slate-700 mb-1 block">{label}</label>
      {textarea ? (
        <textarea rows={4} placeholder={placeholder} defaultValue={defaultValue} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
      ) : (
        <input placeholder={placeholder} defaultValue={defaultValue} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
      )}
    </div>
  );
}

export default function GenericPage() {
  const { slug, section } = useParams();
  const { pathname } = useLocation();
  
  const initialData = useMemo(() => {
    // Home Sections
    if (pathname.includes("/admin/home")) {
      return { 
        title: "Home Management", 
        subtitle: "Main Landing Page", 
        body: homeData.welcome.content1 + "\n\n" + homeData.welcome.content2 + "\n\n" + homeData.welcome.content3
      };
    }

    // Departments
    if (slug && departmentsData[slug]) {
      const dept = departmentsData[slug];
      return { title: dept.name, subtitle: dept.summary, body: dept.overview };
    }
    
    // Academics
    if (pathname.includes("/admin/academics/")) {
      const camelSection = section?.replace(/-([a-z])/g, (g) => g[1].toUpperCase()) as keyof typeof academicsData;
      if (academicsData[camelSection]) {
        const item = academicsData[camelSection] as any;
        if (camelSection === "admission") return { title: "Admission", subtitle: "Procedure & Eligibility", body: item.procedure || "" };
        if (camelSection === "syllabus") return { title: "Syllabus", subtitle: item.title || "", body: item.semesters?.join(", ") || "" };
        if (camelSection === "examCell") return { title: "Exam Cell", subtitle: "Rules & Regulations", body: item.intro || "" };
      }
    }

    // Faculty Publications
    if (pathname.includes("/admin/faculty/publication")) {
      return { title: "Publications", subtitle: "Books & Research Papers", body: "Manage the list of books and research articles authored by faculty members." };
    }

    // Student Sections
    if (pathname.includes("/admin/students/")) {
      const camelSection = section?.replace(/-([a-z])/g, (g) => g[1].toUpperCase()) as keyof typeof studentsData;
      if (studentsData[camelSection]) {
        const item = studentsData[camelSection];
        if (camelSection === "placement") return { title: "Placement Cell", subtitle: "Career & Growth", body: (item as any).overview };
        if (camelSection === "scholarship") return { title: "Scholarships", subtitle: "Financial Aid", body: (item as any).overview };
        if (camelSection === "antiRagging") return { title: "Anti-Ragging", subtitle: "Safe Environment", body: (item as any).intro };
        if (camelSection === "wardCounseling") return { title: "Ward Counseling", subtitle: "Mentorship", body: (item as any).overview };
      }
    }

    // About Sections
    if (pathname.includes("/admin/about/")) {
      if (section === "vision") return { title: "Vision & Mission", subtitle: "Core Values", body: "Edit the institutional vision and mission statements." };
      if (section === "approval") return { title: "Approval Orders", subtitle: "Official Documents", body: "Manage GO, MOU, Affiliation, and ICAR accreditation documents." };
      if (section === "governance") return { title: "Governance", subtitle: "Committees & Council", body: "Manage the Advisory Committee, Governing Council, and other institutional boards." };
      return { title: section?.charAt(0).toUpperCase() + section!.slice(1), subtitle: "Administrative Section", body: "" };
    }

    return undefined;
  }, [slug, section, pathname]);

  const items = useMemo(() => {
    if (slug && departmentsData[slug]) {
      return departmentsData[slug].subjects.map(s => ({
        id: s.id, label: s.title, sub: `${s.courses?.length || 0} courses`
      }));
    }
    
    if (pathname.includes("/admin/academics/admission")) {
      return academicsData.admission.eligibility.map((e, i) => ({ id: i, label: e.group, sub: e.subjects }));
    }

    if (pathname.includes("/admin/academics/exam-cell")) {
      return (academicsData as any).examCell.sections.map((s: any, i: number) => ({ id: i, label: s.title, sub: `${s.rules.length} rules` }));
    }

    if (pathname.includes("/admin/faculty/publication")) {
      return publicationsData.map(p => ({ id: p.id, label: p.title, sub: p.author }));
    }

    if (pathname.includes("/admin/students/placement")) {
      return studentsData.placement.lectures.map((l, i) => ({ id: i, label: l.person, sub: l.purpose }));
    }

    if (pathname.includes("/admin/students/scholarship")) {
      return studentsData.scholarship.government.map((s, i) => ({ id: i, label: s.name, sub: s.amount }));
    }

    if (pathname.includes("/admin/about/approval")) {
      return approvalData.orders.map((o, i) => ({ id: i, label: o.tag, sub: o.title }));
    }

    if (pathname.includes("/admin/about/governance")) {
      return [
        ...governanceData.advisoryCommittee.map((m, i) => ({ id: `adv-${i}`, label: m.name, sub: "Advisory Committee" })),
        ...governanceData.governingCouncil.map((m, i) => ({ id: `gov-${i}`, label: m.name, sub: "Governing Council" })),
        ...governanceData.preventionCommittee.members.map((m, i) => ({ id: `pwsh-${i}`, label: m.name, sub: "Prevention of Women Sexual Harassment" })),
        ...governanceData.boardOfStudies.members.map((m, i) => ({ id: `bos-${i}`, label: m.name, sub: "Board of Studies" }))
      ];
    }

    if (pathname.includes("/admin/home")) {
      // Return a mix or let the user choose? For now, list news and infra
      return [
        ...homeData.news.map(n => ({ id: `news-${n.id}`, label: n.title, sub: n.type })),
        ...homeData.infrastructure.map((f, i) => ({ id: `infra-${i}`, label: f.title, sub: f.desc }))
      ];
    }

    return undefined;
  }, [slug, pathname]);

  const title = slug 
    ? departmentsData[slug]?.name || slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : section?.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) || "Page";

  return (
    <PlaceholderForm 
      key={slug || section || pathname}
      title={title} 
      subtitle="Edit and manage this section content." 
      initialData={initialData}
      items={items}
      listTitle={slug ? "Subjects" : (section === "admission" ? "Eligibility Groups" : (section === "exam-cell" ? "Rules Sections" : undefined))}
    />
  );
}
