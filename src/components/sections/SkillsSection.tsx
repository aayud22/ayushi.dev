import { SKILL_GROUPS } from "@/constants";
import { SKILL_LOGOS } from "@/constants/skill-logos";
import { Container } from "@/components/layout/Container";

// pageTitle: set on the standalone page, where this heading is the page's H1.
export function SkillsSection({ pageTitle }: { pageTitle?: string }) {
  return (
    <section id="skills" className="py-16 md:py-24">
      <Container>
        <div className="mx-auto mb-10 text-center">
          {pageTitle ? (
            <h1 className="text-4xl font-bold tracking-tight text-black">
              {pageTitle}
            </h1>
          ) : (
            <h2 className="text-2xl font-medium tracking-tight text-slate-900 sm:text-3xl">
              My <span className="font-extrabold">Skills</span>
            </h2>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <h3 className="text-lg font-bold tracking-tight text-slate-900">
                {group.title}
              </h3>
              <ul
                className="mt-4 flex flex-wrap gap-2"
                aria-label={`${group.title} skills`}
              >
                {group.skills.map(({ name, detail }) => {
                  const logo = SKILL_LOGOS[name];

                  return (
                    <li
                      key={name}
                      title={detail}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 transition-colors duration-200 hover:border-slate-900 hover:bg-slate-950 hover:text-white"
                    >
                      {logo && (
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0"
                        >
                          <path d={logo} />
                        </svg>
                      )}
                      {name}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
