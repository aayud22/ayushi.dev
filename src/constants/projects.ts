export interface Project {
  id: number;
  title: string;
  description: string;
  image: string; // This will be your Vercel Blob URL
  tags: string[];
  liveUrl: string;
  liveLabel?: string; // Defaults to "Live Demo"
  githubUrl: string;
  backendGithubUrl?: string; // When set, githubUrl is labelled "Frontend Repo"
  hasCaseStudy?: boolean;
  caseStudyUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "ScrapeSmart AI",
    description: "A full-stack AI chatbot: a Next.js front end and a FastAPI back end that scrapes a website and answers questions about it with LangChain and Google Gemini.",
    image: "/images/scrape_smart_AI.jpg",
    tags: ["Next.js", "TypeScript", "Python", "FastAPI", "LangChain", "Google Gemini", "Web Scraping"],
    liveUrl: "https://scrape-smart-ai.vercel.app/",
    githubUrl: "https://github.com/aayud22/scrape-smart-ai-chatbot-frontend",
    backendGithubUrl: "https://github.com/aayud22/scrape-smart-backend",
    hasCaseStudy: true,
    caseStudyUrl: "/projects/scrapesmart-ai",
  },
  {
    id: 2,
    title: "Lumina Metrics",
    description: "Brings scattered KPIs and activity insights into one responsive analytics dashboard, built with Next.js, TypeScript, React, and Recharts for clearer day-to-day decisions.",
    image: "/images/lumina_metrics.jpg",
    tags: ["Next.js", "TypeScript", "React.js", "Recharts", "Supabase", "Authentication"],
    liveUrl: "https://lumina-metrics-ad.vercel.app/dashboard?demo=true",
    githubUrl: "https://github.com/aayud22/lumina-metrics-AD",
    hasCaseStudy: false,
    caseStudyUrl: "",
  },
  {
    id: 3,
    title: "TG Immigration",
    description: "Gives TG Immigration a clear, mobile-friendly way to present its services and guide prospective clients, built with Next.js, React, and Tailwind CSS.",
    image: "/images/tg-immigration.png",
    tags: ["Next.js", "React", "Tailwind CSS", "UI/UX Design"],
    liveUrl: "https://tgimmigration.com",
    githubUrl: "",
    hasCaseStudy: false,
    caseStudyUrl: "",
  },
];
