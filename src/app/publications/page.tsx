import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Revues, bulletins et publications du Conseil Scientifique National.",
};

const TYPE_LABELS: Record<string, string> = {
  revue: "Revue",
  bulletin: "Bulletin",
  annuaire: "Annuaire",
};

export default function PublicationsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-semibold text-primary">
        Publications
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-ink/75">
        Revues scientifiques, bulletins et productions du CSN.
      </p>

      <Suspense
        fallback={
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-40 animate-pulse rounded-[2px] bg-ink/5"
              />
            ))}
          </div>
        }
      >
        <PublicationsList />
      </Suspense>

      <Suspense
        fallback={
          <div className="mt-6 h-48 animate-pulse rounded-[2px] bg-ink/5" />
        }
      >
        <AnnuaireTable />
      </Suspense>
    </div>
  );
}

async function PublicationsList() {
  await connection();
  const publications = await prisma.publication.findMany({
    where: { statut: "publie" },
    orderBy: { publieLe: "desc" },
  });

  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl font-semibold text-primary">
        Revues et bulletins
      </h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {publications.map((p) =>
          p.fichierUrl ? (
            <a
              key={p.id}
              href={p.fichierUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-[2px] border border-ink/10 bg-white p-5 transition-shadow duration-200 ease-(--ease-out-quart) hover:shadow-md"
            >
              <PublicationCardBody p={p} />
            </a>
          ) : (
            <article
              key={p.id}
              className="flex flex-col rounded-[2px] border border-ink/10 bg-white p-5"
            >
              <PublicationCardBody p={p} />
            </article>
          ),
        )}
      </div>
      {publications.length === 0 && (
        <p className="mt-6 rounded-[2px] border border-dashed border-ink/20 p-8 text-center text-sm text-ink/50">
          Aucune publication disponible pour le moment.
        </p>
      )}
    </section>
  );
}

async function AnnuaireTable() {
  await connection();
  const chercheurs = await prisma.chercheur.findMany({
    orderBy: [{ ordre: "asc" }, { nom: "asc" }],
  });

  return (
    <section className="mt-14">
      <h2 className="font-display text-2xl font-semibold text-primary">
        Annuaire des chercheurs
      </h2>
      <div className="mt-6 overflow-x-auto rounded-[2px] border border-ink/10 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-primary text-white">
            <tr>
              <th className="px-4 py-3 font-semibold">Nom</th>
              <th className="px-4 py-3 font-semibold">Institution</th>
              <th className="px-4 py-3 font-semibold">Domaine</th>
              <th className="px-4 py-3 font-semibold">Contact</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/10 text-ink/80">
            {chercheurs.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3 font-medium">{c.nom}</td>
                <td className="px-4 py-3">{c.institution}</td>
                <td className="px-4 py-3">{c.domaine}</td>
                <td className="px-4 py-3">
                  {c.email && (
                    <a
                      href={`mailto:${c.email}`}
                      className="text-accent hover:text-primary"
                    >
                      {c.email}
                    </a>
                  )}
                  {c.telephone && (
                    <span className="ml-2 text-ink/60">{c.telephone}</span>
                  )}
                </td>
              </tr>
            ))}
            {chercheurs.length === 0 && (
              <tr>
                <td className="px-4 py-6 text-center text-ink/50" colSpan={4}>
                  Annuaire en cours de constitution.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function PublicationCardBody({
  p,
}: {
  p: {
    titre: string;
    type: string;
    annee: number | null;
    description: string | null;
    fichierUrl: string | null;
  };
}) {
  return (
    <>
      <p className="text-xs font-semibold tracking-widest text-red uppercase">
        {TYPE_LABELS[p.type] ?? p.type}
        {p.annee ? ` — ${p.annee}` : ""}
      </p>
      <h3 className="mt-2 font-display text-lg font-semibold text-primary transition-colors group-hover:text-accent">
        {p.titre}
      </h3>
      {p.description && (
        <p className="mt-2 flex-1 text-sm text-ink/70">{p.description}</p>
      )}
      {p.fichierUrl ? (
        <p className="mt-4 text-xs font-semibold text-accent">
          Télécharger le PDF →
        </p>
      ) : (
        <p className="mt-4 text-xs font-medium text-ink/50">
          PDF [À fournir par le CSN]
        </p>
      )}
    </>
  );
}
