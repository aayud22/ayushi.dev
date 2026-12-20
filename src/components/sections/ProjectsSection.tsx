"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { BookOpen, Github } from "lucide-react";
import type { Project } from "@/constants/projects";
import { PROJECTS, SOCIAL_LINKS } from "@/constants";
import { getExternalLinkProps } from "@/lib/links";
import { Container } from "@/components/layout/Container";

const FALLBACK_IMAGE =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiB2aWV3Qm94PSIwIDAgNDAwIDMwMCI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2Y4ZmFmYyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC1zaXplPSIyMCIgZmlsbD0iIzk0YTNiOCIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+SW1hZ2UgTm90IEZvdW5kPC90ZXh0Pjwvc3ZnPg==";

function IconLink({
  href,
  label,
  project,
  children,
}: {
  href: string;
  label: string;
  project: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={`${project}: ${label}`}
      {...getExternalLinkProps(href)}
      className="group/icon relative inline-flex h-10 min-w-10 shrink-0 items-center justify-center gap-1 rounded-sm border border-black bg-white px-2 text-xs font-semibold text-slate-900 transition-colors duration-200 hover:bg-black hover:text-white"
    >
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-full right-0 z-10 mb-2 whitespace-nowrap rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-normal text-slate-700 opacity-0 shadow-lg transition-opacity duration-150 group-hover/icon:opacity-100 group-focus-visible/icon:opacity-100"
      >
        {label}
      </span>
    </Link>
  );
}

function ProjectCard({ p }: { p: Project }) {
  const [imgSrc, setImgSrc] = useState(p?.image);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-md">
      <div className="group relative aspect-video w-full overflow-hidden bg-slate-50 border-b border-slate-100">
        <Image
          fill
          src={imgSrc || FALLBACK_IMAGE}
          alt={`${p.title} project preview: ${p.description}`}
          onError={() => setImgSrc(FALLBACK_IMAGE)}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(min-width: 1152px) 384px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-bold tracking-tight text-slate-900 line-clamp-2">
            {p?.title}
          </h3>
          <span className="text-sm font-semibold text-slate-400 shrink-0">
            {String(p?.id).padStart(2, "0")}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-4">
          {p?.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {p?.tags?.map((t) => (
            <span
              key={t}
              className="inline-flex cursor-pointer items-center rounded-full bg-black/5 px-3 py-1 text-xs font-medium text-black hover:bg-black hover:text-white transition-colors"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-8 flex gap-2">
          {p?.liveUrl && (
            <a
              target="_blank"
              href={p?.liveUrl}
              rel="noopener noreferrer"
              className="inline-flex h-10 flex-1 items-center justify-center rounded-sm bg-slate-900 hover:bg-transparent hover:text-black px-3 text-sm font-semibold text-white transition-colors duration-200 border border-black text-center whitespace-nowrap"
            >
              {p?.liveLabel ?? "Live Demo"}
            </a>
          )}
          {p?.githubUrl && (
            <IconLink
              href={p.githubUrl}
              label={p.backendGithubUrl ? "Frontend repo" : "GitHub repo"}
              project={p.title}
            >
              <Github className="h-5 w-5" aria-hidden />
              {p.backendGithubUrl && <span aria-hidden>FE</span>}
            </IconLink>
          )}
          {p?.backendGithubUrl && (
            <IconLink
              href={p.backendGithubUrl}
              label="Backend repo"
              project={p.title}
            >
              <Github className="h-5 w-5" aria-hidden />
              <span aria-hidden>BE</span>
            </IconLink>
          )}
          {p?.hasCaseStudy && p?.caseStudyUrl && (
            <IconLink href={p.caseStudyUrl} label="Case study" project={p.title}>
              <BookOpen className="h-5 w-5" aria-hidden />
            </IconLink>
          )}
        </div>
      </div>
    </article>
  );
}

// pageTitle: set on the standalone page, where this heading is the page's H1.
export function ProjectsSection({ pageTitle }: { pageTitle?: string }) {
  return (
    <section id="projects" className="pt-16 pb-8 md:pt-24 md:pb-12 bg-white">
      <Container>
        <div className="mx-auto mb-12 text-center">
          {pageTitle ? (
            <h1 className="text-4xl font-bold tracking-tight text-black">
              {pageTitle}
            </h1>
          ) : (
            <h2 className="text-4xl font-bold tracking-tight text-black">
              Selected <span className="text-slate-400">Work</span>
            </h2>
          )}
          <p className="mt-3 text-slate-600 max-w-md mx-auto">
            Real projects that solved real problems. From concept to production.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 auto-rows-fr md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS?.map((p) => (
            <ProjectCard key={p?.id} p={p} />
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-center">
          {/* Only on the homepage: /projects is already the full list */}
          {!pageTitle && (
            <Link
              href="/projects"
              className="text-sm text-slate-600 hover:text-black underline"
            >
              View all projects
            </Link>
          )}
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={SOCIAL_LINKS[1].href}
            className="text-sm text-slate-600 hover:text-black underline"
          >
            View all projects on GitHub →
          </a>
        </div>
      </Container>
    </section>
  );
}
