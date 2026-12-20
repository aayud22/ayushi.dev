"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/constants/projects";
import { PROJECTS, SOCIAL_LINKS } from "@/constants";
import { Container } from "@/components/layout/Container";

const FALLBACK_IMAGE =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiB2aWV3Qm94PSIwIDAgNDAwIDMwMCI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2Y4ZmFmYyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC1zaXplPSIyMCIgZmlsbD0iIzk0YTNiOCIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+SW1hZ2UgTm90IEZvdW5kPC90ZXh0Pjwvc3ZnPg==";

function ProjectCard({ p }: { p: Project }) {
  const [imgSrc, setImgSrc] = useState(p?.image);

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-md">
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

        <div className="mt-auto pt-8 flex flex-wrap gap-3">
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
            <a
              target="_blank"
              href={p?.githubUrl}
              rel="noopener noreferrer"
              className="inline-flex h-10 flex-1 items-center justify-center rounded-sm border border-black bg-white px-3 text-sm font-semibold text-slate-900 transition-colors duration-200 hover:bg-black hover:text-white text-center whitespace-nowrap"
            >
              {p?.backendGithubUrl ? "Frontend Repo" : "GitHub"}
            </a>
          )}
          {p?.backendGithubUrl && (
            <a
              target="_blank"
              href={p.backendGithubUrl}
              rel="noopener noreferrer"
              className="inline-flex h-10 flex-1 items-center justify-center rounded-sm border border-black bg-white px-3 text-sm font-semibold text-slate-900 transition-colors duration-200 hover:bg-black hover:text-white text-center whitespace-nowrap"
            >
              Backend Repo
            </a>
          )}
          {p?.hasCaseStudy && p?.caseStudyUrl && (
            <Link
              href={p.caseStudyUrl}
              className="inline-flex h-10 flex-[1_1_100%] items-center justify-center rounded-sm border border-black bg-white px-3 text-sm font-semibold text-slate-900 transition-colors duration-200 hover:bg-black hover:text-white text-center whitespace-nowrap"
            >
              View Case Study
            </Link>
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

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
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
