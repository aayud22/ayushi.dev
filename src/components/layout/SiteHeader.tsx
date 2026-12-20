import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NAV_ITEMS } from "@/components/layout/nav";
import { NavLink } from "@/components/layout/NavLink";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <Container>
        <div className="flex h-16 w-full items-center justify-between">
          <Link href="/#top" className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Image src="/icon.svg" alt="" width={24} height={24} aria-hidden="true" priority />
            Ayushi.dev
          </Link>

          <nav className="hidden items-center gap-4 md:flex lg:gap-6">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.label} {...item} />
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-4">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-xl border border-slate-900 bg-white px-4 text-sm font-semibold text-slate-900 hover:bg-slate-900 hover:text-white transition-colors"
            >
              <span className="hidden whitespace-pre lg:inline">Download </span>Resume
            </a>
            <Link
              className="hidden md:inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-800"
              href="/contact"
            >
              Hire Me
            </Link>
            <MobileMenu />
          </div>
        </div>
      </Container>
    </header>
  );
}
