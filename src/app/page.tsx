import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { memberPhotoUrl, memberPhotosVisible } from "@/lib/photos";
import { NewsCarousel } from "@/components/news-carousel";
import {
  A_FOURNIR,
  CADRE_LEGAL,
  CSN,
  DOMAINES_CENTRES,
  GOUVERNANCE,
  MISSIONS_CSN,
  PARTENAIRE_NOTE,
} from "@/lib/content";

function SectionSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6" aria-hidden="true">
      <div className="h-9 w-64 animate-pulse rounded-[2px] bg-ink/10" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-32 animate-pulse rounded-[2px] bg-ink/5" />
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm font-medium tracking-widest text-yellow uppercase">
              {CADRE_LEGAL.loi}
            </p>
            <h1 className="mt-4 font-display text-4xl leading-tight font-semibold sm:text-5xl">
              {CSN.nom}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/85">
              {CADRE_LEGAL.resume} Placé sous la tutelle du {CSN.tutelle}.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/missions"
                className="inline-flex min-h-11 items-center rounded-[2px] bg-yellow px-6 text-sm font-semibold text-primary transition-colors duration-200 ease-(--ease-out-quart) hover:bg-white"
              >
                Nos missions
              </Link>
              <Link
                href="/conseil"
                className="inline-flex min-h-11 items-center rounded-[2px] border border-white/40 px-6 text-sm font-semibold text-white transition-colors duration-200 ease-(--ease-out-quart) hover:border-yellow hover:text-yellow"
              >
                Le Conseil
              </Link>
            </div>
          </div>

          {/* Carte repère 1982 */}
          <aside className="rounded-[2px] border border-yellow/40 bg-white/5 p-6 backdrop-blur">
            <p className="text-xs font-semibold tracking-widest text-yellow uppercase">
              Repère historique
            </p>
            <p className="mt-3 font-display text-5xl font-semibold text-yellow">
              {CADRE_LEGAL.annee}
            </p>
            <p className="mt-2 text-sm text-white/80">
              Année d&apos;institution du Conseil — régime actuel :{" "}
              {CADRE_LEGAL.loi}.
            </p>
            <p className="mt-4 border-t border-white/15 pt-4 text-sm text-white/70">
              Les centres publics placés sous son administration sont dotés de
              l&apos;autonomie financière et de la personnalité juridique.
            </p>
          </aside>
        </div>
      </section>

      {/* Missions */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-semibold text-primary">
          Nos missions
        </h2>
        <p className="mt-3 max-w-2xl text-ink/75">
          Rôle défini par la {CADRE_LEGAL.loi}.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MISSIONS_CSN.map((m, i) => (
            <article
              key={m.titre}
              className="group rounded-[2px] border border-ink/10 bg-white p-5 transition-all duration-200 ease-(--ease-out-quart) hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md"
            >
              <p className="font-display text-sm font-semibold text-accent">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-primary transition-colors group-hover:text-accent">
                {m.titre}
              </h3>
              <p className="mt-2 text-sm text-ink/70">{m.description}</p>
            </article>
          ))}
        </div>
        <Link
          href="/missions"
          className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-accent transition-colors duration-200 ease-(--ease-out-quart) hover:text-primary"
        >
          Lire la loi →
        </Link>
      </section>

      {/* Instance collégiale — section sombre */}
      <section className="bg-primary text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">
            Une instance collégiale, trois organes
          </h2>
          <Suspense
            fallback={
              <div className="mt-8 grid gap-6 lg:grid-cols-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-48 animate-pulse rounded-[2px] bg-ink/5"
                  />
                ))}
              </div>
            }
          >
            <InstanceContent />
          </Suspense>
        </div>
      </section>

      <Suspense fallback={<SectionSkeleton />}>
        <DynamicSections />
      </Suspense>
    </>
  );
}

async function InstanceContent() {
  await connection();
  const membres = await prisma.membreConseil.findMany({
    orderBy: [{ ordre: "asc" }, { nom: "asc" }],
  });
  const president = membres.find((m) => m.role === "president");
  const secretaire = membres.find((m) => m.role === "secretaire");
  const showPhotos = memberPhotosVisible();

  const personnes = [
    {
      membre: president,
      label: "Président du Conseil",
      ordre: 1,
    },
    {
      membre: secretaire,
      label: "Secrétaire permanent",
      ordre: 2,
    },
  ].filter((p) => p.membre);

  return (
    <>
      <p className="mt-3 max-w-3xl text-white/75">{GOUVERNANCE.composition}</p>

      {personnes.length > 0 && (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {personnes.map(({ membre, label }) => (
            <article
              key={membre!.id}
              className="flex items-center gap-5 rounded-[2px] border border-white/15 bg-white/5 p-5 backdrop-blur"
            >
              {showPhotos && memberPhotoUrl(membre!) ? (
                <Image
                  src={memberPhotoUrl(membre!)!}
                  alt={`Portrait de ${membre!.nom}`}
                  width={80}
                  height={80}
                  className="h-20 w-20 shrink-0 rounded-[2px] object-cover"
                />
              ) : (
                <div
                  className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[2px] bg-white/10 font-display text-2xl font-semibold text-yellow"
                  aria-hidden="true"
                >
                  {membre!.nom
                    .split(" ")
                    .filter((w) => w.length > 2)
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join("")}
                </div>
              )}
              <div>
                <p className="text-xs font-semibold tracking-widest text-yellow uppercase">
                  {label}
                </p>
                <p className="mt-1 font-display text-lg leading-tight font-semibold">
                  {membre!.nom}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {GOUVERNANCE.organes.map((o) => (
          <article
            key={o.nom}
            className="rounded-[2px] border border-white/15 bg-white/5 p-5"
          >
            <h3 className="font-display text-lg font-semibold">
              {o.nom}
            </h3>
            <p className="mt-2 text-sm text-white/75">{o.description}</p>
          </article>
        ))}
      </div>
      <p className="mt-4 text-sm text-white/60">{GOUVERNANCE.commissions}</p>
    </>
  );
}

async function DynamicSections() {
  await connection();
  const [articles, publications, centresCount, domainesRaw] =
    await Promise.all([
      prisma.article.findMany({
        where: { statut: "publie" },
        orderBy: { publieLe: "desc" },
        take: 3,
      }),
      prisma.publication.findMany({
        where: { statut: "publie" },
        orderBy: { publieLe: "desc" },
        take: 3,
      }),
      prisma.centre.count(),
      prisma.centre.groupBy({ by: ["domaine"], _count: true }),
    ]);
  const domaines = DOMAINES_CENTRES.map((nom) => ({
    domaine: nom,
    _count:
      domainesRaw.find((d) => d.domaine === nom)?._count ?? 0,
  })).filter((d) => d._count > 0);

  return (
    <>
      {/* Publications */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-semibold text-primary">
          Publications
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {publications.map((p) => (
            <article
              key={p.id}
              className="group flex flex-col rounded-[2px] border border-ink/10 bg-white p-5 transition-all duration-200 ease-(--ease-out-quart) hover:-translate-y-0.5 hover:shadow-md"
            >
              <p className="text-xs font-semibold tracking-widest text-red uppercase">
                {p.type === "revue"
                  ? "Revue"
                  : p.type === "bulletin"
                    ? "Bulletin"
                    : "Annuaire"}
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold text-primary transition-colors group-hover:text-accent">
                {p.titre}
              </h3>
              {p.fichierUrl ? (
                <a
                  href={p.fichierUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 text-xs font-semibold text-accent hover:text-primary"
                >
                  Télécharger le PDF →
                </a>
              ) : (
                <p className="mt-4 text-xs font-medium text-ink/50">
                  PDF {A_FOURNIR}
                </p>
              )}
            </article>
          ))}
          {publications.length === 0 && (
            <p className="text-sm text-ink/60">
              Publications à paraître — à publier via l&apos;administration.
            </p>
          )}
        </div>
        <Link
          href="/publications"
          className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-accent transition-colors duration-200 ease-(--ease-out-quart) hover:text-primary"
        >
          Toutes les publications →
        </Link>
      </section>

      {/* Actualités */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <h2 className="font-display text-3xl font-semibold text-primary">
            Actualités
          </h2>
          <NewsCarousel
            items={articles.map((a) => ({
              id: a.id,
              titre: a.titre,
              slug: a.slug,
              resume: a.resume,
              publieLe: a.publieLe.toISOString(),
              imageUrl: a.imageUrl,
              urlExterne: a.urlExterne,
              source: a.source,
            }))}
          />
          {articles.length === 0 && (
            <p className="mt-8 text-sm text-ink/60">
              Aucune actualité publiée pour le moment — les prochaines
              publications paraîtront ici.
            </p>
          )}
          <Link
            href="/actualites"
            className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-accent transition-colors duration-200 ease-(--ease-out-quart) hover:text-primary"
          >
            Toutes les actualités →
          </Link>
        </div>
      </section>

      {/* Centres et instituts */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-semibold text-primary">
          Centres et instituts
        </h2>
        <p className="mt-3 max-w-2xl text-ink/75">
          {centresCount} organismes de recherche placés sous la tutelle du
          CSN, répartis en {DOMAINES_CENTRES.length} domaines.
        </p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {domaines.map((d) => (
            <li key={d.domaine ?? "autres"}>
              <Link
                href="/centres"
                className="flex items-center justify-between rounded-[2px] border border-ink/10 bg-white px-4 py-3 text-sm transition-colors duration-200 ease-(--ease-out-quart) hover:border-accent/40 hover:text-primary"
              >
                <span className="font-medium text-ink">{d.domaine ?? "Autres"}</span>
                <span className="font-semibold text-accent">{d._count}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-ink/60">{PARTENAIRE_NOTE}</p>
        <Link
          href="/centres"
          className="mt-6 inline-flex min-h-11 items-center rounded-[2px] bg-primary px-6 text-sm font-semibold text-white transition-colors duration-200 ease-(--ease-out-quart) hover:bg-accent"
        >
          Consulter le répertoire
        </Link>
      </section>
    </>
  );
}
