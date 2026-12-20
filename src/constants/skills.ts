export interface Skill {
  name: string;
  level?: number; // Optional: 1-100 if you want to show a proficiency bar later
  icon?: string;  // Optional: For mapping to Lucide icons or SVG paths
  detail?: string;
}

export interface SkillGroup {
  title: string;
  skills: Skill[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Frontend",
    skills: [
      { name: "React.js", detail: "Reusable components, hooks, state, performance" },
      { name: "Next.js", detail: "App Router, routing, SSR/SSG, SEO" },
      { name: "TypeScript", detail: "Types, interfaces, safer refactors" },
      { name: "JavaScript", detail: "ES6+, async/await, clean code" },
      { name: "Redux Toolkit", detail: "Predictable state management and slices" },
      { name: "TanStack Query", detail: "Async state management & data fetching" },
      { name: "Tailwind CSS", detail: "Responsive UI with utility-first styling" },
      { name: "Material UI", detail: "MUI components, theming, rapid UI builds" },
      { name: "React Hook Form", detail: "Performant forms with minimal re-renders" },
      { name: "Zod", detail: "Schema validation for forms and APIs" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", detail: "Server-side logic, async workflows" },
      { name: "Express.js", detail: "Routes, middleware, API architecture" },
      { name: "Python", detail: "Backend services and scripting" },
      { name: "FastAPI", detail: "Typed Python APIs with Pydantic validation" },
      { name: "REST APIs", detail: "CRUD endpoints, validation, error handling" },
      { name: "WebSockets", detail: "Real-time features and live updates" },
      { name: "JWT", detail: "Auth, protected routes, token-based sessions" },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "PostgreSQL", detail: "Relational data modelling and queries" },
      { name: "Prisma", detail: "Type-safe ORM, schema and migrations" },
      { name: "MongoDB", detail: "Schema design, queries, aggregation" },
      { name: "Supabase", detail: "Postgres, auth, storage, realtime" },
      { name: "Firebase", detail: "Auth, Firestore, hosting & integrations" },
    ],
  },
  {
    title: "AI",
    skills: [
      { name: "LangChain", detail: "LLM calls and prompt pipelines" },
      { name: "Google Gemini", detail: "Gemini models for Q&A and content analysis" },
    ],
  },
  {
    title: "Integrations",
    skills: [
      { name: "Stripe", detail: "Payments, checkout and subscriptions" },
      { name: "Daily.co", detail: "Embedded video calls" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", detail: "Branching, PR workflow, code reviews" },
      { name: "Postman", detail: "API testing, collections, environments" },
      { name: "Vercel", detail: "Next.js deployments, previews, CI/CD" },
      { name: "Render", detail: "Backend deployment & managed services" },
    ],
  },
];
