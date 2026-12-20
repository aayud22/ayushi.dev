"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getAriaCurrent, type NavItem } from "@/components/layout/nav";

export function NavLink({ href, label }: NavItem) {
  return (
    <Link
      href={href}
      aria-current={getAriaCurrent(href, usePathname())}
      className="text-sm font-medium text-slate-700 underline-offset-8 hover:text-slate-900 aria-[current]:text-slate-900 aria-[current]:underline aria-[current]:decoration-2"
    >
      {label}
    </Link>
  );
}
