export type EducationCategory = "Engineering" | "MBA" | "MCA" | "BCA" | "Diploma" | "BSc";

export interface User {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  password: string; // mock only
  createdAt: string;
}

export interface QuizAttempt {
  id: string;
  userId: string;
  score: number;
  total: number;
  passed: boolean;
  date: string;
  certificateId: string;
}

export interface Enrollment {
  id: string;
  userId: string;
  internshipId: string; // CG-INT-...
  education: EducationCategory;
  branch: string;
  domain: string;
  durationMonths: 3 | 4 | 6 | 9 | 12;
  mode: "Online" | "Offline";
  college: string;
  university: string;
  usn: string;
  currentYear: string;
  graduationYear: string;
  city: string;
  state: string;
  country: string;
  placementGuidance: boolean;
  fee: number;
  paid: boolean;
  paymentId?: string;
  startDate: string; // ISO
  endDate: string;   // ISO
  createdAt: string;
  completed: boolean;
}

export const FEES: Record<3 | 4 | 6 | 9 | 12, number> = {
  3: 999,
  4: 1299,
  6: 1499,
  9: 4999,
  12: 9999,
};

export const EDUCATION_BRANCHES: Record<EducationCategory, string[]> = {
  Engineering: ["CSE", "ISE", "AIML", "AI & DS", "Data Science", "Cyber Security", "Information Science", "ECE", "EEE", "Mechanical", "Civil"],
  MBA: ["Finance", "HR", "Marketing", "Operations", "Entrepreneurship", "Business Analytics"],
  MCA: ["Software Development", "Full Stack", "AI", "Data Science", "DevOps", "Cloud"],
  BCA: ["Python", "Java", "Full Stack Development", "Data Science", "Cloud Computing", "Cyber Security"],
  Diploma: ["CSE", "Mechanical", "Civil", "EEE", "ECE"],
  BSc: ["Computer Science", "Data Science", "Mathematics", "Statistics", "Physics"],
};

export const DOMAINS_TECHNICAL = [
  "Full Stack Development", "Frontend Development", "Backend Development",
  "Python Development", "Java Development", "Data Analytics", "Data Science",
  "AI & ML", "Cloud Computing", "DevOps", "Cyber Security", "UI/UX Design",
];
export const DOMAINS_MANAGEMENT = ["HR", "Finance", "Marketing", "Business Development", "Entrepreneurship"];
export const DOMAINS_COMMON = ["Mentorship Program"];
