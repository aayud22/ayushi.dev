"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, getAriaCurrent } from "@/components/layout/nav";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <div className="md:hidden">
      <button
        onClick={toggleMenu}
        className="flex items-center justify-center p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {isOpen && (
        <div className="absolute left-0 top-16 w-full bg-white border-b border-slate-200 shadow-lg py-4 px-6 flex flex-col gap-4 z-50">
          {NAV_ITEMS.map(({ href, label }) => (
            <Link
              key={label}
              href={href}
              onClick={closeMenu}
              aria-current={getAriaCurrent(href, pathname)}
              className="flex items-center text-base font-medium text-slate-700 underline-offset-8 hover:text-slate-900 h-12 border-b border-slate-100 aria-[current]:text-slate-900 aria-[current]:underline aria-[current]:decoration-2"
            >
              {label}
            </Link>
          ))}

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="mt-2 flex h-12 w-full items-center justify-center rounded-xl border border-slate-900 bg-white px-4 text-base font-semibold text-slate-900 hover:bg-slate-900 hover:text-white"
          >
            Download Resume
          </a>

          <Link
            href="/contact"
            onClick={closeMenu}
            className="flex h-12 w-full items-center justify-center rounded-xl bg-slate-900 px-4 text-base font-semibold text-white hover:bg-slate-800"
          >
            Hire Me
          </Link>
        </div>
      )}
    </div>
  );
}
