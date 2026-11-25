import Link from "next/link";
import { Suspense } from "react";
import { MobileNav } from "./mobile-nav";

const navItems = [
  { href: "/", label: "Accueil" },
  { href: "/missions", label: "Missions" },
  { href: "/conseil", label: "Le Conseil" },
  { href: "/publications", label: "Publications" },
  { href: "/actualites", label: "Actualités" },
  { href: "/centres", label: "Centres et Instituts" },
  { href: "/contact", label: "Contact" },
];

export { navItems };

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50">
      {/* Bande tricolore */}
      <div className="flex h-1.5" aria-hidden="true">
        <div className="flex-1 bg-[#007fff]" />
        <div className="flex-1 bg-[#f7d618]" />
        <div className="flex-1 bg-[#ce1021]" />
      </div>

      {/* Barre institutionnelle */}
      <div className="bg-primary text-white">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-4 sm:px-6">
          <p className="text-xs font-medium tracking-wide uppercase">
            République Démocratique du Congo
          </p>
          <p className="hidden max-w-md truncate text-xs tracking-wide lg:block">
            Ministère de l&apos;Enseignement Supérieur, Universitaire,
            Recherche Scientifique et Innovations
          </p>
        </div>
      </div>

      {/* Barre principale + navigation */}
      <div className="border-b border-ink/10 bg-bg/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label="Conseil Scientifique National — Accueil"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-csn.png"
              alt=""
              width={44}
              height={44}
              className="h-11 w-11 rounded-[2px] object-contain"
            />
            <span className="leading-tight">
              <span className="block font-display text-lg font-semibold text-primary sm:text-xl">
                CSN
              </span>
              <span className="block text-[0.65rem] font-sans font-normal tracking-widest text-ink/70 uppercase">
                Conseil Scientifique National
              </span>
            </span>
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center rounded-[2px] px-3 text-sm font-medium text-ink transition-colors duration-200 ease-(--ease-out-quart) hover:bg-primary/5 hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Suspense
            fallback={
              <div className="h-11 w-11 lg:hidden" aria-hidden="true" />
            }
          >
            <MobileNav />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
