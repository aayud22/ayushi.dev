import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OG_IMAGE, SITE_URL, pageMetadata } from "@/lib/site";
import { Container } from "@/components/layout/Container";
import { PageLayout } from "@/components/layout/PageLayout";
import CursorRings from "@/components/ui/CursorRings";
import { CASE_STUDIES, getCaseStudy } from "@/content/case-studies";
import { CaseStudyHeader } from "@/components/case-study/CaseStudyHeader";
import { CaseStudyMetrics } from "@/components/case-study/CaseStudyMetrics";
import { CaseStudySection } from "@/components/case-study/CaseStudySection";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return Object.keys(CASE_STUDIES).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);
  
  if (!caseStudy) {
    return {
      title: "Case Study Not Found",
    };
  }

  return pageMetadata({
    title: caseStudy.metaTitle,
    description: caseStudy.metaDescription,
    path: `/projects/${slug}`,
    type: "article",
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);

  if (!caseStudy) {
    notFound();
  }

  const url = `${SITE_URL}/projects/${slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: caseStudy.title,
        description: caseStudy.metaDescription,
        applicationCategory: "WebApplication",
        operatingSystem: "Web",
        url: caseStudy.liveUrl ?? url,
        image: OG_IMAGE.url,
        author: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "Article",
        headline: caseStudy.title,
        description: caseStudy.metaDescription,
        image: OG_IMAGE.url,
        author: { "@id": `${SITE_URL}/#person` },
        mainEntityOfPage: url,
      },
    ],
  };

  return (
    <PageLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <main className="w-full flex-1 pt-32 pb-20 bg-white">
        <CursorRings />
        <Container>
          <div className="max-w-3xl mx-auto md:mx-0">
            <CaseStudyHeader 
              title={caseStudy.title} 
              liveUrl={caseStudy.liveUrl} 
              githubUrl={caseStudy.githubUrl} 
              backendGithubUrl={caseStudy.backendGithubUrl}
            />
            
            <CaseStudyMetrics metrics={caseStudy.metrics} note={caseStudy.metricsNote} />

            <div className="space-y-6">
              {caseStudy.sections.map((section, index) => (
                <CaseStudySection key={index} section={section} />
              ))}
            </div>
          </div>
        </Container>
      </main>
    </PageLayout>
  );
}
