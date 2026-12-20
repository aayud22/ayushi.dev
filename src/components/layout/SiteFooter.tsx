import Link from "next/link";
import { SOCIAL_LINKS } from "@/constants";
import { getExternalLinkProps } from "@/lib/links";
import { Container } from "@/components/layout/Container";
import { PAGE_LINKS } from "@/components/layout/nav";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-black">
      <Container>
        <div className="flex w-full flex-col items-center justify-between gap-3 py-8 md:flex-row">
          <p className="text-xs text-white">
            © {new Date().getFullYear()} Ayushi Diyora. All rights reserved.
          </p>
          <nav aria-label="Footer" className="flex items-center gap-6">
            {PAGE_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="py-2 text-sm text-white underline-offset-4 hover:underline"
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.slice(0, 3).map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={`footer-${s.label}`}
                  href={s.href}
                  aria-label={s.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white bg-black text-white transition-colors duration-200 hover:bg-white hover:text-black"
                  {...getExternalLinkProps(s.href)}
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>
      </Container>
    </footer>
  );
}
