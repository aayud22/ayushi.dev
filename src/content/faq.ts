export type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "availability",
    question: "Are you open to new roles?",
    answer: "Yes — I'm a Full Stack Developer open to full-time remote roles. I'm based in India (IST) and comfortable overlapping with US, UK and Australian time zones.",
  },
  {
    id: "tech-stack",
    question: "What's your tech stack?",
    answer: "I'm a Full Stack Developer. On the front end I use React.js, Next.js, TypeScript, and Tailwind CSS; on the back end I use Node.js, Express.js, and Python (FastAPI), with PostgreSQL, Prisma, MongoDB, and Supabase for data. I also build AI features with LangChain and Google Gemini.",
  },
  {
    id: "response-time",
    question: "How quickly do you typically respond to inquiries?",
    answer: "Usually within 24 hours via email.",
  },
  {
    id: "international-teams",
    question: "Are you comfortable working with international teams?",
    answer: "Yes — I'm comfortable working with international teams, async communication, and overlapping time zones.",
  },
];
