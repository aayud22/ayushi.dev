import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { getYearsOfExperience } from "@/constants/experience";

export function AboutSection() {
  const facts = [
    { label: "Experience", value: `${getYearsOfExperience()}+ years` },
    { label: "Full stack", value: "React, Node, FastAPI" },
    { label: "Based in", value: "India (IST)" },
    { label: "Open to", value: "Full-time remote" },
  ];

  return (
    <section id="about" className="pt-8 pb-16 md:pt-12 md:pb-24 bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="flex flex-col gap-10 md:flex-row md:items-center">
            <div className="relative mx-auto aspect-4/3 w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white">
              <Image
                fill
                className="object-cover"
                src="/images/about_banner.jpg"
                alt="Ayushi Diyora working on web development projects"
                sizes="(min-width: 1152px) 576px, (min-width: 1024px) 50vw, (min-width: 640px) 576px, 100vw"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-6">
            <h2 className="text-4xl font-bold tracking-tight text-black">
              About <span className="text-slate-400">Me</span>
            </h2>

            <div className="space-y-5 text-[15px] leading-relaxed text-slate-600">
              <p>
                I&apos;m a Senior Front-End Developer at CodeAlchemy in Surat,
                where I&apos;ve shipped Stripe billing, real-time video and
                scheduling. I also build full-stack projects of my own, like
                ScrapeSmart AI.
              </p>
              <p>
                I also mentor junior developers and help set the team&apos;s
                coding standards.
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-slate-200 pt-6 md:grid-cols-4 lg:grid-cols-2">
              {facts.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-sm text-slate-500">{label}</dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-900">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
