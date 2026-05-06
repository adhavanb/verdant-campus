// Mock data for the admin dashboard. Backend (PHP + MySQL) will replace these later.

export const stats = [
  { label: "Total Students", value: 1284, change: "+4.2%", icon: "GraduationCap" },
  { label: "Faculty Members", value: 86, change: "+1", icon: "Users" },
  { label: "Departments", value: 5, change: "0", icon: "Library" },
  { label: "Pending Messages", value: 23, change: "+5", icon: "Mail" },
  { label: "Active Tenders", value: 4, change: "+2", icon: "FileWarning" },
  { label: "Newsletter Issues", value: 12, change: "+1", icon: "Newspaper" },
  { label: "Gallery Items", value: 148, change: "+12", icon: "Image" },
  { label: "Admins", value: 4, change: "0", icon: "ShieldCheck" },
];

export const recentActivity = [
  { who: "Dr. R. Kumar", action: "updated faculty profile", time: "2 min ago" },
  { who: "Admin", action: "uploaded Tender JKK/2026/04", time: "1 h ago" },
  { who: "Editor", action: "published Newsletter Vol. 12", time: "3 h ago" },
  { who: "System", action: "received 5 new contact messages", time: "Today" },
  { who: "Dr. S. Priya", action: "added publication", time: "Yesterday" },
];

export const faculty = [
  { id: 1, name: "Dr. R. Kumar", designation: "Professor", department: "Crop Management", email: "kumar@jkkmcas.edu", phone: "+91 90000 11111" },
  { id: 2, name: "Dr. S. Priya", designation: "Associate Professor", department: "Horticulture", email: "priya@jkkmcas.edu", phone: "+91 90000 22222" },
  { id: 3, name: "Dr. A. Vivek", designation: "Assistant Professor", department: "Crop Protection", email: "vivek@jkkmcas.edu", phone: "+91 90000 33333" },
  { id: 4, name: "Dr. M. Latha", designation: "Professor", department: "Social Science", email: "latha@jkkmcas.edu", phone: "+91 90000 44444" },
  { id: 5, name: "Dr. K. Suresh", designation: "Assistant Professor", department: "Crop Improvement", email: "suresh@jkkmcas.edu", phone: "+91 90000 55555" },
];

export const students = [
  { id: 1, roll: "JKK2024001", name: "Arjun S.", program: "B.Sc. Agriculture", year: "II", status: "Active" },
  { id: 2, roll: "JKK2024002", name: "Divya R.", program: "B.Sc. Agriculture", year: "I", status: "Active" },
  { id: 3, roll: "JKK2023041", name: "Mohan K.", program: "B.Sc. Agriculture", year: "III", status: "Active" },
  { id: 4, roll: "JKK2022014", name: "Lakshmi P.", program: "B.Sc. Agriculture", year: "IV", status: "Placed" },
];

export const tenders = [
  { id: 1, ref: "JKK/2026/04", title: "Lab equipment supply", deadline: "2026-05-30", status: "Open" },
  { id: 2, ref: "JKK/2026/03", title: "Hostel furniture procurement", deadline: "2026-05-15", status: "Open" },
  { id: 3, ref: "JKK/2026/02", title: "Library books refresh", deadline: "2026-04-01", status: "Closed" },
];

export const newsletters = [
  { id: 1, title: "Annual Research Highlights", vol: "Vol. 12", date: "Apr 2026", status: "Published" },
  { id: 2, title: "Student Field Visit Recap", vol: "Vol. 11", date: "Jan 2026", status: "Published" },
  { id: 3, title: "Faculty Innovations 2025", vol: "Vol. 10", date: "Oct 2025", status: "Draft" },
];

export const messages = [
  { id: 1, name: "Ramesh", email: "ramesh@example.com", subject: "Admission enquiry", date: "2026-05-04", read: false },
  { id: 2, name: "Sneha", email: "sneha@example.com", subject: "Hostel facilities", date: "2026-05-03", read: true },
  { id: 3, name: "Karthik", email: "karthik@example.com", subject: "Scholarship details", date: "2026-05-01", read: false },
];

export const galleryItems = [
  { id: 1, title: "Convocation 2025", category: "Activities", url: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800" },
  { id: 2, title: "Crop Field Visit", category: "Facilities", url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800" },
  { id: 3, title: "Annual Day", category: "Activities", url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800" },
  { id: 4, title: "Library", category: "Facilities", url: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800" },
];

export const admins = [
  { id: 1, name: "Super Admin", email: "admin@jkkmcas.edu", role: "Super Admin", lastLogin: "Today" },
  { id: 2, name: "Editor", email: "editor@jkkmcas.edu", role: "Editor", lastLogin: "Yesterday" },
];

export const departments = [
  { id: 1, name: "Crop Management", slug: "crop-management", faculty: 18 },
  { id: 2, name: "Crop Improvement", slug: "crop-improvement", faculty: 15 },
  { id: 3, name: "Crop Protection", slug: "crop-protection", faculty: 14 },
  { id: 4, name: "Horticulture", slug: "horticulture", faculty: 16 },
  { id: 5, name: "Social Science", slug: "social-science", faculty: 13 },
];
