export type NavItem = { href: string; label: string };

// Shared by the desktop header and the mobile menu.
export const NAV_ITEMS: NavItem[] = [
  { href: "/#about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

// Shown in the footer.
export const PAGE_LINKS: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
];

/** "page" on the link's own page, "true" on a page beneath it, else undefined. */
export function getAriaCurrent(href: string, pathname: string) {
  if (pathname === href) return "page" as const;
  if (href !== "/" && pathname.startsWith(`${href}/`)) return "true" as const;
  return undefined;
}
