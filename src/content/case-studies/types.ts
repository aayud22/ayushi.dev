export type CaseStudySection = {
  icon: "AlertCircle" | "Cpu" | "Zap" | "Rocket";
  heading: string;
  body?: string | { type: "text" | "code"; value: string }[];
};

export type CaseStudyMetric = {
  icon: "Timer" | "Globe";
  label: string;
  value: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  liveUrl?: string;
  githubUrl?: string;
  backendGithubUrl?: string; // When set, githubUrl is labelled "Frontend Repo"
  lastUpdated: string; // YYYY-MM-DD, used in the sitemap
  metrics: CaseStudyMetric[];
  metricsNote?: string; // Short caveat shown under the metrics
  sections: CaseStudySection[];
};

/** A section's plain text. Empty means the section should not be shown. */
export function getSectionText({ body }: CaseStudySection): string {
  const text = Array.isArray(body) ? body.map((b) => b.value).join("") : body;
  return text?.trim() ?? "";
}
