import { CaseStudy } from "./types";

export const scrapesmartAi: CaseStudy = {
  slug: "scrapesmart-ai",
  title: "ScrapeSmart AI",
  metaTitle: "ScrapeSmart AI Case Study | Ayushi Diyora",
  metaDescription:
    "ScrapeSmart AI is a full-stack AI chatbot: a Next.js front end and a FastAPI back end that scrapes a website and answers questions about it with LangChain and Gemini.",
  liveUrl: "https://scrape-smart-ai.vercel.app/",
  githubUrl: "https://github.com/aayud22/scrape-smart-ai-chatbot-frontend",
  backendGithubUrl: "https://github.com/aayud22/scrape-smart-backend",
  lastUpdated: "2026-12-20",
  metrics: [
    {
      icon: "Timer",
      label: "End-to-End Latency",
      value: "1.8–3.2s",
    },
    {
      icon: "Globe",
      label: "Tested Across",
      value: "150+ Sites",
    },
  ],
  metricsNote:
    "The first request may take up to a minute while the free-tier server wakes up.",
  sections: [
    {
      icon: "AlertCircle",
      heading: "The problem",
      body: [
        { type: "text", value: "Traditional web scraping breaks the moment a site's layout changes — fragile CSS selectors, manual DOM inspection, constant maintenance. ScrapeSmart AI lets anyone paste a URL, ask a question in plain language, and get a clear answer back — no scraping code required." }
      ],
    },
    {
      icon: "Cpu",
      heading: "How it works",
      body: [
        { type: "text", value: "The Next.js front end sends the URL and question to a separate FastAPI back end. The back end validates that the URL points to a public host, downloads the page's HTML over plain HTTP with " },
        { type: "code", value: "cloudscraper" },
        { type: "text", value: " (no headless browser), and parses it with BeautifulSoup — pulling out the title, meta description, headings and image alt text, then stripping scripts and styles from the page text. That data goes to Google Gemini through LangChain's " },
        { type: "code", value: "ChatGoogleGenerativeAI" },
        { type: "text", value: ", which returns a plain-text answer that the front end renders as Markdown." }
      ],
    },
    {
      icon: "LayoutGrid",
      heading: "The hardest problem",
      body: "[HARDEST PROBLEM: describe one real backend problem you solved, e.g. scraping JavaScript-heavy pages, prompt design, or request timeouts]",
    },
    {
      icon: "Zap",
      heading: "Results",
      body: [
        { type: "text", value: "~1.8–3.2s average end-to-end latency (including page download, parsing, and inference). Tested against 150+ sites." }
      ],
    },
    {
      icon: "Rocket",
      heading: "What's next",
      body: [
        { type: "text", value: "Streaming Gemini's answers to the front end token by token, so long answers start appearing straight away instead of after the full response is ready." }
      ],
    },
  ],
};
