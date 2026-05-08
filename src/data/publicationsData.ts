export interface Publication {
  id: number;
  title: string;
  details: string;
  author: string;
  type: "Book" | "Article";
  link?: string;
}

export const publicationsData: Publication[] = [
  {
    id: 1,
    title: "AEX 101 - MOCK TEST PAPERS FOR FINAL THEORY EXAMINATION (eBook)",
    details: "eBook, Final Theory Examination Preparation",
    author: "Dr. M. GANAPATHY RAMU AP(AEX)",
    type: "Book",
    link: "https://www.amazon.in/dp/B0C6XK14G4?ref_=cm_sw_r_apan_dp_C9S46SE8SHN1GRM4Y81Y"
  },
  {
    id: 2,
    title: "Multiple Choice Questions In Rural Sociology",
    details: "Paperback - 2022 Edition",
    author: "Dr. M. Ganapathy Ramu AP(AEX)",
    type: "Book",
    link: "https://www.amazon.in/dp/9395423234?ref=myi_title_dp"
  },
  {
    id: 3,
    title: "MULTIPLE CHOICE QUESTIONS IN RURAL SOCIOLOGY",
    details: "PAPERBACK – 2023 Edition",
    author: "Dr. M. GANAPATHY RAMU AP(AEX)",
    type: "Book",
    link: "https://www.royalbookpublishing.com/"
  },
  {
    id: 4,
    title: "Mock Test Papers for Final Theory Examination AEX 101 Rural Sociology and Educational Psychology (2+0)",
    details: "Paperback – 2023 Edition",
    author: "Dr. M. GANAPATHY RAMU AP(AEX)",
    type: "Book",
    link: "https://www.royalbookpublishing.com/"
  }
];
