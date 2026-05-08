export interface FacultyMember {
  name: string;
  designation: string;
  department: string;
  email?: string;
  slug: string;
  photo_url?: string | null;
}

export interface DepartmentFaculty {
  department: string;
  members: FacultyMember[];
}

const mkSlug = (name: string) => name.toLowerCase().replace(/dr\.|mr\.|mrs\./gi, "").trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export const facultyData: DepartmentFaculty[] = [
  {
    department: "Agronomy + (Agro-Forestry)",
    members: [
      { name: "Dr. P. Manickasundaram", designation: "Agronomy", department: "Agronomy", slug: mkSlug("Dr. P. Manickasundaram"), photo_url: "/images/1.dr.p.manikasundaram.jpg" },
      { name: "Mr. V. Mohankumar", designation: "Agronomy", department: "Agronomy", slug: mkSlug("Mr. V. Mohankumar"), photo_url: "/images/3.Mohankumar.jpg" },
      { name: "Mr. K. Selvakumar", designation: "Agronomy", department: "Agronomy", slug: mkSlug("Mr. K. Selvakumar"), photo_url: "/images/4.Selvakumar.jpeg" },
      { name: "Dr. K. Sangeetha", designation: "Agronomy", department: "Agronomy", slug: mkSlug("Dr. K. Sangeetha"), photo_url: "/images/K.Sangeetha.jpg" },
      { name: "Dr. S. Gowtham", designation: "Agronomy", department: "Agronomy", slug: mkSlug("Dr. S. Gowtham"), photo_url: "/images/Dr.S.GOWTHAM.jpg" },
      { name: "Dr. V. Manimaran", designation: "Agro-Forestry", department: "Agronomy", slug: mkSlug("Dr. V. Manimaran"), photo_url: "/images/v.manimaran.jpg" },
    ]
  },
  {
    department: "Agricultural Economics + (Basic Economics, Maths & Computer Science and Statistics)",
    members: [
      { name: "Dr. P. Parama Sivam", designation: "Agrl. Economics", department: "Agricultural Economics", slug: mkSlug("Dr. P. Parama Sivam"), photo_url: "/images/1.p.parama sivam.jpg" },
      { name: "Dr. K. Kumaresh", designation: "Agribusiness Management", department: "Agricultural Economics", slug: mkSlug("Dr. K. Kumaresh"), photo_url: "/images/2.kumaresh.jpg" },
      { name: "Dr. T. S. Senthilnathan", designation: "Agribusiness Management", department: "Agricultural Economics", slug: mkSlug("Dr. T. S. Senthilnathan"), photo_url: "/images/Dr.T.S.Senthilnathan.jpg" },
      { name: "Dr. T. Kumareswaran", designation: "Agrl. Economics", department: "Agricultural Economics", slug: mkSlug("Dr. T. Kumareswaran"), photo_url: "/images/Dr.T.KUMARESWARAN.jpg" },
      { name: "Dr. S. Muthusamy", designation: "Agrl. Statistics", department: "Agricultural Economics", slug: mkSlug("Dr. S. Muthusamy"), photo_url: "/images/Dr.S.MUTHUSAMY.jpg" },
      { name: "Mrs. P. Latha", designation: "Computer Science", department: "Agricultural Economics", slug: mkSlug("Mrs. P. Latha"), photo_url: "/images/mrs.p.latha.jpg" },
    ]
  },
  {
    department: "Agricultural Extension & Communication",
    members: [
      { name: "Dr. M. Ganapathy Ramu", designation: "Agrl. Extension", department: "Agricultural Extension", slug: mkSlug("Dr. M. Ganapathy Ramu"), photo_url: "/images/m.ganapathy-ramu.jpg" },
      { name: "Mr. C. Bhagavathsingh", designation: "Agrl. Extension", department: "Agricultural Extension", slug: mkSlug("Mr. C. Bhagavathsingh"), photo_url: "/images/Mr.C.Bhagavathsingh.jpg" },
      { name: "Mrs. R. Chitra", designation: "English", department: "Agricultural Extension", slug: mkSlug("Mrs. R. Chitra"), photo_url: "/images/3.chitra.jpg" },
      { name: "Dr. S. Anbuthangam", designation: "Tamil", department: "Agricultural Extension", slug: mkSlug("Dr. S. Anbuthangam"), photo_url: "/images/s.anbuthangam.jpg" },
    ]
  },
  {
    department: "Department of Entomology",
    members: [
      { name: "Dr. K. Gunasekaran", designation: "Entomology", department: "Entomology", slug: mkSlug("Dr. K. Gunasekaran"), photo_url: "/images/Dr.K.Gunasekaran.jpg" },
      { name: "Dr. P. Sakthivel", designation: "Entomology", department: "Entomology", slug: mkSlug("Dr. P. Sakthivel"), photo_url: "/images/Dr.K.Sakthivel.jpg" },
      { name: "Dr. R. Gowthami", designation: "Entomology", department: "Entomology", slug: mkSlug("Dr. R. Gowthami"), photo_url: "/images/3.Gowthami.jpg" },
      { name: "Mr. T. D. Jayabal", designation: "Entomology", department: "Entomology", slug: mkSlug("Mr. T. D. Jayabal"), photo_url: "/images/mr.t.d.jayabal.jpg" },
    ]
  },
  {
    department: "Genetics & Plant Breeding",
    members: [
      { name: "Dr. S. Sumathi", designation: "Seed Science and Technology", department: "Genetics & Plant Breeding", slug: mkSlug("Dr. S. Sumathi"), photo_url: "/images/1.Sumathi.jpg" },
      { name: "Dr. V. K. I. Sri Subalakhshmi", designation: "Genetics & Plant Breeding", department: "Genetics & Plant Breeding", slug: mkSlug("Dr. V. K. I. Sri Subalakhshmi"), photo_url: "/images/Dr.V.K.I.Sri-Subalakhshmi.jpg" },
      { name: "Dr. S. B. Mariyappan", designation: "Genetics & Plant Breeding", department: "Genetics & Plant Breeding", slug: mkSlug("Dr. S. B. Mariyappan"), photo_url: "/images/Dr.S.B.Mariyappan.jpg" },
      { name: "Dr. V. Sandhiya", designation: "Genetics & Plant Breeding", department: "Genetics & Plant Breeding", slug: mkSlug("Dr. V. Sandhiya"), photo_url: "/images/Dr.V.Sandhiya.jpg" },
    ]
  },
  {
    department: "Horticulture",
    members: [
      { name: "Dr. P. Gunasekaran", designation: "Horticulture", department: "Horticulture", slug: mkSlug("Dr. P. Gunasekaran"), photo_url: "/images/1.p.gunasekaran.jpg" },
      { name: "Dr. V. Rajamanickam", designation: "Horticulture", department: "Horticulture", slug: mkSlug("Dr. V. Rajamanickam"), photo_url: "/images/Dr.V.Rajamanickam.jpg" },
      { name: "Dr. C. Muniyappan", designation: "Horticulture", department: "Horticulture", slug: mkSlug("Dr. C. Muniyappan"), photo_url: "/images/Dr.C.Muniyappan.jpg" },
      { name: "Mrs. M. Gowri", designation: "Horticulture", department: "Horticulture", slug: mkSlug("Mrs. M. Gowri"), photo_url: "/images/Mrs.M.Gowri.jpg" },
      { name: "Dr. D. Malathi", designation: "Food Science & Technology", department: "Horticulture", slug: mkSlug("Dr. D. Malathi"), photo_url: "/images/d.malathi.jpg" },
      { name: "Dr. S. Jayabharathi", designation: "Food Science & Technology", department: "Horticulture", slug: mkSlug("Dr. S. Jayabharathi"), photo_url: "/images/Dr.S.Jayabharathi.jpg" },
      { name: "Dr. A. Lavanya", designation: "Food Science & Technology", department: "Horticulture", slug: mkSlug("Dr. A. Lavanya"), photo_url: "/images/dr.a.Lavanya.jpg" },
    ]
  },
  {
    department: "Soil Science and Agricultural Chemistry",
    members: [
      { name: "Dr. M. Sudhakaran", designation: "Environmental Sciences", department: "Soil Science", slug: mkSlug("Dr. M. Sudhakaran"), photo_url: "/images/1.Sudhakaran.jpg" },
      { name: "Dr. P. Gunavathi", designation: "Soil Science & Agrl. Chemistry", department: "Soil Science", slug: mkSlug("Dr. P. Gunavathi"), photo_url: "/images/Dr.P.Gunavathi.jpg" },
      { name: "Mr. C. Dhayanithi", designation: "Soil Science & Agrl. Chemistry", department: "Soil Science", slug: mkSlug("Mr. C. Dhayanithi"), photo_url: "/images/Mr.C.Dhayanithi.jpg" },
      { name: "Mr. M. Manojkumar", designation: "Soil Science & Agrl. Chemistry", department: "Soil Science", slug: mkSlug("Mr. M. Manojkumar"), photo_url: "/images/Mr.-M.Manojkumar.jpg" },
    ]
  },
  {
    department: "Plant Pathology",
    members: [
      { name: "Dr. R. Deepa Sankari", designation: "Plant Pathology", department: "Plant Pathology", slug: mkSlug("Dr. R. Deepa Sankari"), photo_url: "/images/Dr.R.Deepa-Sankari.jpg" },
      { name: "Dr. M. Dhivya", designation: "Plant Pathology", department: "Plant Pathology", slug: mkSlug("Dr. M. Dhivya"), photo_url: "/images/Dr.M.Dhivya.jpg" },
      { name: "DR. J. SHAJITH BASHA", designation: "Plant Pathology", department: "Plant Pathology", slug: mkSlug("DR. J. SHAJITH BASHA"), photo_url: "/images/DR.J.SHAJITH-BASHA.jpg" },
    ]
  },
  {
    department: "Animal Sciences including Fisheries, Dairy Sciences & Poultry units",
    members: [
      { name: "Mrs. V. Kokulavani", designation: "Animal Sciences", department: "Animal Sciences", slug: mkSlug("Mrs. V. Kokulavani"), photo_url: "/images/Mrs.V.Kokulavani.jpg" },
    ]
  },
  {
    department: "Agricultural Engineering + (Farm Management)",
    members: [
      { name: "Dr. G. Vijayakumar", designation: "Agrl. Engineering", department: "Agricultural Engineering", slug: mkSlug("Dr. G. Vijayakumar"), photo_url: "/images/Dr.G.VIJAYAKUMAR.jpg" },
      { name: "Mr. M. Sarathkumar", designation: "Agrl. Management", department: "Agricultural Engineering", slug: mkSlug("Mr. M. Sarathkumar"), photo_url: "/images/2.Sarathkumar.jpg" },
    ]
  },
  {
    department: "Biochemistry, Crop Physiology",
    members: [
      { name: "Dr. D. Hamsa", designation: "Biochemistry", department: "Biochemistry", slug: mkSlug("Dr. D. Hamsa"), photo_url: "/images/Dr.D.HAMSA.jpg" },
      { name: "Mrs. N. Soundharya", designation: "Crop Physiology", department: "Biochemistry", slug: mkSlug("Mrs. N. Soundharya"), photo_url: "/images/Mrs.N.Soundharya.jpg" },
      { name: "Mr. N. Karthikeyan", designation: "Biotechnology", department: "Biochemistry", slug: mkSlug("Mr. N. Karthikeyan"), photo_url: "/images/3.Karthikeyan.jpg" },
    ]
  },
];
