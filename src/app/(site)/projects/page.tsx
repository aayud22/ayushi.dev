import { pageMetadata } from "@/lib/site";
import CursorRings from "@/components/ui/CursorRings";
import { PageLayout } from "@/components/layout/PageLayout";
import { ProjectsSection } from "@/components/sections/ProjectsSection";

export const metadata = pageMetadata({
  title: "Projects | Ayushi Diyora",
  description:
    "Explore Ayushi Diyora's web applications, dashboards, and AI products built with Next.js, React, and TypeScript, with case studies and live demos.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <PageLayout>
      <main className="w-full flex-1">
        <CursorRings />
        <ProjectsSection pageTitle="Projects by Ayushi Diyora" />
      </main>
    </PageLayout>
  );
}
