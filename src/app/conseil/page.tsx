import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { Markdown } from "@/components/markdown";
import { memberPhotoUrl, memberPhotosVisible } from "@/lib/photos";
import { A_FOURNIR, GOUVERNANCE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Le Conseil",
  description: `Composition du ${"Conseil Scientifique National"} : plénière, présidium, secrétariat permanent.`,
};

const ROLE_LABELS: Record<string, string> = {
  president: "Président",
  vice: "Vice-Président",
  secretaire: "Secrétaire permanent",
  membre: "Membre",
};

export default function ConseilPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-semibold text-primary">
        Le Conseil
      </h1>
      <Suspense
        fallback={
          <div className="mt-10 h-64 animate-pulse rounded-[2px] bg-ink/5" />
        }
      >
        <ConseilContent />
      </Suspense>
    </div>
  );
}

async function ConseilContent() {
  await connection();
  const [membres, ouvrages] = await Promise.all([
    prisma.membreConseil.findMany({
      orderBy: [{ ordre: "asc" }, { nom: "asc" }],
    }),
    prisma.ouvrage.findMany({
      orderBy: [{ ordre: "asc" }, { annee: "desc" }],
    }),
  ]);
  const president = membres.find((m) => m.role === "president");
  const secretaire = membres.find((m) => m.role === "secretaire");
  const autres = membres.filter(
    (m) => m.id !== president?.id && m.id !== secretaire?.id,
  );
  const showPhotos = memberPhotosVisible();

  const dirigeantCard = (
    m: (typeof membres)[number] | undefined,
    fallbackLabel: string,
  ) => (
    <article className="rounded-[2px] border border-ink/10 bg-white p-6">
      {m ? (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          {showPhotos && memberPhotoUrl(m) ? (
            <Image
              src={memberPhotoUrl(m)!}
              alt={`Portrait de ${m.nom}`}
              width={120}
              height={120}
              className="h-30 w-30 shrink-0 rounded-[2px] object-cover"
            />
          ) : (
            <div
              className="flex h-30 w-30 shrink-0 items-center justify-center rounded-[2px] bg-primary/10 font-display text-3xl font-semibold text-primary"
              aria-hidden="true"
            >
              {m.nom
                .split(" ")
                .filter((w) => w.length > 2)
                .slice(0, 2)
                .map((w) => w[0])
                .join("")}
            </div>
          )}
          <div>
            <p className="text-xs font-semibold tracking-widest text-red uppercase">
              {ROLE_LABELS[m.role] ?? m.role}
            </p>
            <h2 className="mt-1 font-display text-xl font-semibold text-primary">
              {m.nom}
            </h2>
            {m.role === "president" && (
              <p className="mt-3 text-xs font-semibold tracking-widest text-ink/50 uppercase">
                Mot du Président
              </p>
            )}
            {m.bio ? (
              <div className="mt-3">
                <Markdown>{m.bio}</Markdown>
              </div>
            ) : m.role === "president" ? (
              <p className="mt-2 text-sm text-ink/60">Mot {A_FOURNIR}</p>
            ) : null}
            {m.rechercheUrl && (
              <a
                href={m.rechercheUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-accent transition-colors hover:text-primary"
              >
                Profil scientifique →
              </a>
            )}
          </div>
        </div>
      ) : (
        <>
          <p className="text-xs font-semibold tracking-widest text-red uppercase">
            {fallbackLabel}
          </p>
          <p className="mt-2 font-display text-lg font-semibold text-primary">
            {A_FOURNIR}
          </p>
        </>
      )}
    </article>
  );

  return (
    <>
      <p className="mt-4 max-w-3xl text-lg text-ink/75">
        {GOUVERNANCE.composition}
      </p>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold text-primary">
          Les trois organes
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {GOUVERNANCE.organes.map((o) => (
            <article
              key={o.nom}
              className="rounded-[2px] border border-ink/10 bg-white p-5"
            >
              <h3 className="font-display text-lg font-semibold text-primary">
                {o.nom}
              </h3>
              <p className="mt-2 text-sm text-ink/70">{o.description}</p>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink/60">{GOUVERNANCE.commissions}</p>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold text-primary">
          Dirigeants
        </h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {dirigeantCard(president, "Président du Conseil")}
          {dirigeantCard(secretaire, "Secrétaire permanent")}
        </div>
      </section>

      {autres.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-primary">
            Membres
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {autres.map((m) => (
              <article
                key={m.id}
                className="rounded-[2px] border border-ink/10 bg-white p-5"
              >
                <h3 className="font-display text-lg font-semibold text-primary">
                  {m.nom}
                </h3>
                <p className="text-xs font-semibold tracking-wide text-accent uppercase">
                  {ROLE_LABELS[m.role] ?? m.role}
                </p>
                {m.bio && (
                  <div className="mt-2 text-sm">
                    <Markdown>{m.bio}</Markdown>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold text-primary">
          Bibliographie du Président
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-ink/70">
          Sélection de publications scientifiques — liste complète disponible
          sur le profil ResearchGate du Président.
        </p>
        <ul className="mt-6 divide-y divide-ink/10 rounded-[2px] border border-ink/10 bg-white">
          {ouvrages.map((o) => (
            <li key={o.id} className="px-5 py-4">
              {o.url ? (
                <a
                  href={o.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary transition-colors hover:text-accent"
                >
                  {o.titre}
                </a>
              ) : (
                <span className="font-medium text-ink">{o.titre}</span>
              )}
              <p className="mt-1 text-xs text-ink/50">
                {[o.type === "article"
                  ? "Article"
                  : o.type === "ouvrage"
                    ? "Ouvrage"
                    : "Thèse",
                o.annee,
                ]
                  .filter(Boolean)
                  .join(" — ")}
              </p>
            </li>
          ))}
          {ouvrages.length === 0 && (
            <li className="px-5 py-6 text-center text-sm text-ink/50">
              Bibliographie {A_FOURNIR} — à publier avec l&apos;accord du
              Président.
            </li>
          )}
        </ul>
      </section>
    </>
  );
}
