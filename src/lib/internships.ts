export type Internship = {
  title: string;
  category:
    | "Development"
    | "Data"
    | "Design"
    | "Marketing"
    | "AI/ML"
    | "Cloud & DevOps"
    | "Cyber Security"
    | "Management"
    | "Mentorship";
  tag?: string;
  skills: string[];
  slug: string;
  tagline?: string;
};

export const INTERNSHIPS: Internship[] = [
  { title: "Full Stack Development", category: "Development", tag: "Most Popular", skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"], slug: "full-stack", tagline: "Build end-to-end web applications and ship production-grade products." },
  { title: "Frontend Development", category: "Development", skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind", "TypeScript"], slug: "frontend", tagline: "Craft beautiful, accessible, and performant user interfaces." },
  { title: "Backend Development", category: "Development", skills: ["Node.js", "Express", "REST APIs", "MongoDB", "PostgreSQL", "Auth"], slug: "backend", tagline: "Design scalable APIs, databases, and server architecture." },
  { title: "Python Development", category: "Development", tag: "Trending", skills: ["Python", "Flask", "FastAPI", "Django", "REST", "OOP"], slug: "python-dev", tagline: "Master Python by building real backend services and tools." },
  { title: "Java Development", category: "Development", skills: ["Java", "OOP", "Data Structures", "Spring", "JDBC", "Maven"], slug: "java-dev", tagline: "Enterprise-grade Java with Spring and production patterns." },
  { title: "Data Science", category: "Data", tag: "Trending", skills: ["Python", "Pandas", "NumPy", "Matplotlib", "Scikit-learn", "SQL"], slug: "data-science", tagline: "Analyze, interpret, and visualize large datasets using cutting-edge tools." },
  { title: "Data Analytics", category: "Data", tag: "Most Demanded", skills: ["Excel", "SQL", "Power BI", "Tableau", "Python", "Statistics"], slug: "data-analytics", tagline: "Turn raw data into actionable business insights." },
  { title: "AI & Machine Learning", category: "AI/ML", tag: "Trending", skills: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "NLP", "Deep Learning"], slug: "ai-ml", tagline: "Build intelligent systems with modern ML and deep learning." },
  { title: "Cloud Computing", category: "Cloud & DevOps", skills: ["AWS", "Azure", "GCP", "Docker", "Linux", "Networking"], slug: "cloud", tagline: "Deploy and scale applications on the world's leading cloud platforms." },
  { title: "DevOps", category: "Cloud & DevOps", skills: ["Docker", "Kubernetes", "CI/CD", "Jenkins", "Terraform", "AWS"], slug: "devops", tagline: "Automate, ship, and monitor production at scale." },
  { title: "Cyber Security", category: "Cyber Security", tag: "Most Demanded", skills: ["Network Security", "Ethical Hacking", "Linux", "Cryptography", "OWASP", "SOC"], slug: "cyber-security", tagline: "Defend modern systems and learn offensive security techniques." },
  { title: "UI/UX Design", category: "Design", tag: "Most Popular", skills: ["Figma", "Adobe XD", "Sketch", "Prototyping", "Research", "Wireframing"], slug: "ui-ux", tagline: "Design intuitive, research-backed digital experiences." },
  { title: "Digital Marketing", category: "Marketing", tag: "Most Demanded", skills: ["Google Ads", "Meta Ads", "SEO", "Analytics", "Email", "Content"], slug: "digital-marketing", tagline: "Run growth campaigns across search, social, and content." },
  { title: "Human Resources (HR)", category: "Management", skills: ["Recruitment", "Onboarding", "HRMS", "Payroll", "Policy", "Engagement"], slug: "hr", tagline: "Drive talent strategy and people operations end-to-end." },
  { title: "Finance", category: "Management", skills: ["Accounting", "Excel", "Financial Modeling", "Valuation", "Tally", "Audit"], slug: "finance", tagline: "Model, analyze, and report financial performance like a pro." },
  { title: "Marketing Management", category: "Management", skills: ["Strategy", "Branding", "Market Research", "CRM", "Campaigns", "Analytics"], slug: "marketing-mgmt", tagline: "Build brands and lead integrated marketing strategies." },
  { title: "Business Development", category: "Management", skills: ["Sales", "Lead Gen", "CRM", "Negotiation", "B2B", "Strategy"], slug: "bd", tagline: "Generate pipeline, close deals, and grow revenue." },
  { title: "Entrepreneurship", category: "Management", skills: ["Ideation", "Business Model", "Fundraising", "GTM", "Operations", "Leadership"], slug: "entrepreneurship", tagline: "Take an idea from zero to one — the founder's playbook." },
  { title: "Mentorship Program", category: "Mentorship", tag: "1-on-1", skills: ["Career Guidance", "Resume", "LinkedIn", "Interview Prep", "Roadmap", "Soft Skills"], slug: "mentorship", tagline: "1-on-1 weekly mentorship to accelerate your career." },
];

export const FILTERS = [
  "All",
  "Development",
  "Data",
  "AI/ML",
  "Cloud & DevOps",
  "Cyber Security",
  "Design",
  "Marketing",
  "Management",
  "Mentorship",
] as const;

export function getInternship(slug: string) {
  return INTERNSHIPS.find((i) => i.slug === slug);
}
