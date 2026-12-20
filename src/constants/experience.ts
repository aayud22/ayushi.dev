export type ExperienceItem = {
  company: string;
  role: string;
  location?: string;
  start: string;
  end: string;
  bullets: string[];
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "CodeAlchemy Pvt Ltd",
    role: "Senior Front-End Developer",
    location: "Surat",
    start: "Jun 2022",
    end: "Present",
    bullets: [
      "Lead front-end development for client web apps and dashboards using React, Next.js, TypeScript and Tailwind CSS.",
      "Built the front end of a coaching SaaS platform in Next.js 14 with Redux Toolkit and TanStack Query, including Daily.co video calls, timezone-aware booking and Stripe billing.",
      "Improved application performance by 40% through code optimisation and modern architecture.",
      "Integrated front ends with REST APIs and Supabase, working closely with backend developers.",
      "Built type-safe forms with React Hook Form and Zod, and admin dashboards with Recharts.",
      "Mentor junior developers, run code reviews and set front-end coding standards.",
    ],
  },
];
export const CAREER_START_DATE = new Date("2022-06-06");

export function getYearsOfExperience() {
  const currentDate = new Date();
  let years = currentDate.getFullYear() - CAREER_START_DATE.getFullYear();

  if (
    currentDate.getMonth() < CAREER_START_DATE.getMonth() ||
    (currentDate.getMonth() === CAREER_START_DATE.getMonth() &&
      currentDate.getDate() < CAREER_START_DATE.getDate())
  ) {
    years--;
  }

  return years;
}
