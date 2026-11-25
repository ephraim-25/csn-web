import Link from "next/link";
import { navItems } from "./site-header";
import { A_FOURNIR, CONTACT, CSN, RESEAUX_SOCIAUX } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-primary text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Colonne 1 — Identité */}
        <div>
          <p className="font-display text-xl font-semibold">{CSN.sigle}</p>
          <p className="mt-1 text-sm text-white/80">{CSN.nom}</p>
          <p className="mt-3 text-xs text-white/60">
            {CSN.republique}
          </p>
          <p className="mt-2 text-xs text-white/60">
            Sous tutelle du {CSN.tutelle}
          </p>
        </div>

        {/* Colonne 2 — Navigation */}
        <nav aria-label="Navigation pied de page">
          <h2 className="text-xs font-semibold tracking-widest uppercase text-yellow">
            Navigation
          </h2>
          <ul className="mt-3 space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-sm text-white/85 transition-colors duration-200 ease-(--ease-out-quart) hover:text-yellow"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Colonne 3 — Contact */}
        <div>
          <h2 className="text-xs font-semibold tracking-widest uppercase text-yellow">
            Contact
          </h2>
          <address className="mt-3 space-y-2 text-sm text-white/85 not-italic">
            <p>Immeuble Kasaï (2e niveau)</p>
            <p>Commune de la Gombe, Kinshasa</p>
            <p className="text-white/70">{CONTACT.horaires}</p>
            <p>
              <a
                href={`tel:${CONTACT.telephone.replace(/\s/g, "")}`}
                className="transition-colors duration-200 ease-(--ease-out-quart) hover:text-yellow"
              >
                {CONTACT.telephone}
              </a>
            </p>
            <p>
              {CONTACT.email ? (
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="transition-colors duration-200 ease-(--ease-out-quart) hover:text-yellow"
                >
                  {CONTACT.email}
                </a>
              ) : (
                <span className="text-white/50">Email {A_FOURNIR}</span>
              )}
            </p>
          </address>
        </div>

        {/* Colonne 4 — Ressources */}
        <div>
          <h2 className="text-xs font-semibold tracking-widest uppercase text-yellow">
            Ressources
          </h2>
          <ul className="mt-3 space-y-1">
            <li>
              <Link
                href="/publications"
                className="inline-flex min-h-11 items-center text-sm text-white/85 transition-colors duration-200 ease-(--ease-out-quart) hover:text-yellow"
              >
                Publications
              </Link>
            </li>
            <li>
              <Link
                href="/centres"
                className="inline-flex min-h-11 items-center text-sm text-white/85 transition-colors duration-200 ease-(--ease-out-quart) hover:text-yellow"
              >
                Répertoire des centres
              </Link>
            </li>
            <li>
              <Link
                href="/actualites"
                className="inline-flex min-h-11 items-center text-sm text-white/85 transition-colors duration-200 ease-(--ease-out-quart) hover:text-yellow"
              >
                Actualités &amp; communiqués
              </Link>
            </li>
          </ul>
          <div className="mt-4">
            <p className="text-xs font-semibold tracking-widest text-white/60 uppercase">
              Réseaux sociaux
            </p>
            <ul className="mt-2 space-y-1">
              {RESEAUX_SOCIAUX.map((r) =>
                r.url ? (
                  <li key={r.label}>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center text-sm text-white/85 transition-colors duration-200 ease-(--ease-out-quart) hover:text-yellow"
                    >
                      {r.label}
                    </a>
                  </li>
                ) : (
                  <li
                    key={r.label}
                    className="inline-flex min-h-11 items-center text-sm text-white/40"
                  >
                    {r.label} — {A_FOURNIR}
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-white/60 sm:flex-row sm:px-6">
          <p>© 2026 {CSN.nom} — Tous droits réservés.</p>
          <p>
            Régi par la Loi n° 26/031 du 06 août 2026 — Journal officiel du
            20 août 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
