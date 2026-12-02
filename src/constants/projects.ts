export interface Project {
  id: number;
  title: string;
  description: string;
  image: string; // This will be your Vercel Blob URL
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  hasCaseStudy?: boolean;
  caseStudyUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "ScrapeSmart AI",
    description: "Replaces fragile selector-based scraping with plain-language website Q&A; Next.js, TypeScript, and Gemini deliver answers in 1.8–3.2 seconds across 150+ tested sites.",
    image: "/images/scrape_smart_AI.jpg",
    tags: ["Next.js", "TypeScript", "AI", "Web Scraping"],
    liveUrl: "https://scrape-smart-ai.vercel.app/",
    githubUrl: "https://github.com/aayud22/scrape-smart-ai-chatbot-frontend-v2.0",
    hasCaseStudy: true,
    caseStudyUrl: "/projects/scrapesmart-ai",
  },
  {
    id: 2,
    title: "Lumina Metrics",
    description: "Brings scattered KPIs and activity insights into one responsive analytics dashboard, built with Next.js, TypeScript, React, and Recharts for clearer day-to-day decisions.",
    image: "/images/lumina_metrics.jpg",
    tags: ["Next.js", "TypeScript", "React.js", "Recharts"],
    liveUrl: "https://lumina-metrics-ad.vercel.app/",
    githubUrl: "https://github.com/aayud22/lumina-metrics-AD",
    hasCaseStudy: false,
    caseStudyUrl: "",
  },
  {
    id: 3,
    title: "Growchief",
    description: "Makes agricultural services easier for farmers and stakeholders to explore through an intuitive, responsive platform built with Next.js, Framer Motion, and a consistent UI system.",
    image: "/images/grow_chief.jpg",
    tags: ["Next.js", "Framer Motion", "UI/UX Design"],
    liveUrl: "https://prod-grow-chief-nine.vercel.app/",
    githubUrl: "",
    hasCaseStudy: false,
    caseStudyUrl: "",
  },
  {
    id: 4,
    title: "TG Immigration",
    description: "Gives TG Immigration a clear, mobile-friendly way to present its services and guide prospective clients, built with Next.js, React, and Tailwind CSS.",
    image: "/images/tg-immigration.png",
    tags: ["Next.js", "React", "Tailwind CSS", "UI/UX Design"],
    liveUrl: "https://tgimmigration.com",
    githubUrl: "",
    hasCaseStudy: false,
    caseStudyUrl: "",
  },
  {
    id: 5,
    title: "Personal Portfolio",
    description: "Showcases projects and expertise in a responsive portfolio built with Next.js 15, Tailwind CSS, and Framer Motion, including the 40% frontend performance improvement delivered at CodeAlchemy.",
    image: "/images/portfolio.jpg",
    tags: ["Next.js", "Tailwind", "Framer Motion"],
    liveUrl: "https://ayushi-dev.vercel.app/",
    githubUrl: "https://github.com/aayud22/ayushi.dev",
    hasCaseStudy: false,
    caseStudyUrl: "",
  }
];