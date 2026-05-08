export interface Publication {
  id: number;
  title: string;
  details: string;
  author: string;
  type: "Book" | "Article";
}

export const publicationsData: Publication[] = [
  {
    id: 1,
    title: "AEX 101 - MOCK TEST PAPERS FOR FINAL THEORY EXAMINATION (eBook)",
    details: "eBook, Final Theory Examination Preparation",
    author: "Dr. M. GANAPATHY RAMU AP(AEX)",
    type: "Book"
  },
  {
    id: 2,
    title: "Multiple Choice Questions In Rural Sociology",
    details: "Paperback - 2022 Edition",
    author: "Dr. M. Ganapathy Ramu AP(AEX)",
    type: "Book"
  },
  {
    id: 3,
    title: "MULTIPLE CHOICE QUESTIONS IN RURAL SOCIOLOGY",
    details: "PAPERBACK – 2023 Edition",
    author: "Dr. M. GANAPATHY RAMU AP(AEX)",
    type: "Book"
  },
  {
    id: 4,
    title: "Mock Test Papers for Final Theory Examination AEX 101 Rural Sociology and Educational Psychology (2+0)",
    details: "Paperback – 2023 Edition",
    author: "Dr. M. GANAPATHY RAMU AP(AEX)",
    type: "Book"
  }
];
