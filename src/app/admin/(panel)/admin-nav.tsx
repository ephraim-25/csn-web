"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Tableau de bord" },
  { href: "/admin/articles", label: "Actualités" },
  { href: "/admin/publications", label: "Publications" },
  { href: "/admin/chercheurs", label: "Chercheurs" },
  { href: "/admin/centres", label: "Centres" },
  { href: "/admin/membres", label: "Membres du Conseil" },
  { href: "/admin/bibliographie", label: "Bibliographie" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/compte", label: "Mon compte" },
];

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Navigation admin"
      className="hidden w-52 shrink-0 md:block"
    >
      <ul className="sticky top-6 space-y-1">
        {links.map((l) => {
          const active =
            l.href === "/admin" ? pathname === "/admin" : pathname.startsWith(l.href);
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`block rounded-[2px] px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  active
                    ? "bg-primary text-white"
                    : "text-ink/75 hover:bg-primary/5 hover:text-primary"
                }`}
              >
                {l.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
