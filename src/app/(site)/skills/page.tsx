import { pageMetadata } from "@/lib/site";
import CursorRings from "@/components/ui/CursorRings";
import { PageLayout } from "@/components/layout/PageLayout";
import { SkillsSection } from "@/components/sections/SkillsSection";

export const metadata = pageMetadata({
  title: "Skills | Ayushi Diyora",
  description:
    "Explore Ayushi Diyora's full-stack skills, including React, Next.js, TypeScript, Node.js, Python, FastAPI, PostgreSQL, and LangChain.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <PageLayout>
      <main className="w-full flex-1">
        <CursorRings />
        <SkillsSection pageTitle="Skills" />
      </main>
    </PageLayout>
  );
}
