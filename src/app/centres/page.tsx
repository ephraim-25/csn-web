import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { DOMAINES_CENTRES, PARTENAIRE_NOTE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Centres et Instituts",
  description:
    "Répertoire des 30 centres et instituts de recherche sous tutelle du Conseil Scientifique National.",
};

export default function CentresPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-semibold text-primary">
        Centres et Instituts
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-ink/75">
        Organismes de recherche relevant de la tutelle du Conseil Scientifique
        National, personnes morales de droit public dotées de la personnalité
        juridique et jouissant de l&apos;autonomie de gestion scientifique,
        administrative et financière (art. 28 de la Loi n° 26/031 du 06 août
        2026).
      </p>
      <Suspense
        fallback={
          <div className="mt-10 space-y-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-40 animate-pulse rounded-[2px] bg-ink/5"
              />
            ))}
          </div>
        }
      >
        <CentresList />
      </Suspense>
    </div>
  );
}

async function CentresList() {
  await connection();
  const centres = await prisma.centre.findMany({
    orderBy: [{ ordre: "asc" }, { nom: "asc" }],
  });

  type Groupe = { domaine: string; items: typeof centres };
  const groupes: Groupe[] = DOMAINES_CENTRES.map((domaine) => ({
    domaine,
    items: centres.filter((c) => c.domaine === domaine),
  })).filter((g) => g.items.length > 0);
  const autres = centres.filter(
    (c) => !c.domaine || !DOMAINES_CENTRES.includes(c.domaine as never),
  );
  if (autres.length > 0) {
    groupes.push({ domaine: "Autres organismes", items: autres });
  }

  return (
    <div className="mt-10 space-y-10">
      {groupes.map((g) => (
        <section key={g.domaine}>
          <h2 className="flex items-baseline gap-3 font-display text-2xl font-semibold text-primary">
            {g.domaine}
            <span className="text-sm font-sans font-medium text-ink/50">
              ({g.items.length})
            </span>
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((c) => (
              <article
                key={c.id}
                className="rounded-[2px] border border-ink/10 bg-white p-4"
              >
                <h3 className="font-display font-semibold text-primary">
                  {c.sigle ? (
                    <>
                      <span className="text-accent">{c.sigle}</span>
                      {" — "}
                    </>
                  ) : null}
                  {c.nom}
                </h3>
                {c.ville && (
                  <p className="mt-1 text-xs font-medium tracking-wide text-ink/50 uppercase">
                    {c.ville}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      ))}
      <p className="rounded-[2px] border border-ink/10 bg-white p-4 text-sm text-ink/70">
        {PARTENAIRE_NOTE}
      </p>
      {centres.length === 0 && (
        <p className="rounded-[2px] border border-dashed border-ink/20 p-8 text-center text-sm text-ink/50">
          Le répertoire est en cours de publication.
        </p>
      )}
    </div>
  );
}
