import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { CASE_STUDIES } from "@/content/case-studies";

// Update a route's lastModified by hand when its content really changes.
// Case study dates live in each case study's `lastUpdated` field.
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: "2026-12-20",
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: {
        languages: {
          "en-US": SITE_URL,
        },
      },
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: "2026-12-20",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/skills`,
      lastModified: "2026-12-20",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: "2026-12-20",
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const caseStudyRoutes: MetadataRoute.Sitemap = Object.values(CASE_STUDIES).map(
    (caseStudy) => ({
      url: `${SITE_URL}/projects/${caseStudy.slug}`,
      lastModified: caseStudy.lastUpdated,
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return [...staticRoutes, ...caseStudyRoutes];
}
