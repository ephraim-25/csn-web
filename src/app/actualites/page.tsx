import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Actualités",
  description:
    "Actualités, articles et communiqués officiels du Conseil Scientifique National.",
};

export default function ActualitesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-semibold text-primary">
        Actualités
      </h1>
      <Suspense
        fallback={
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-40 animate-pulse rounded-[2px] bg-ink/5"
              />
            ))}
          </div>
        }
      >
        <ArticlesList />
      </Suspense>
    </div>
  );
}

async function ArticlesList() {
  await connection();
  const articles = await prisma.article.findMany({
    where: { statut: "publie" },
    orderBy: { publieLe: "desc" },
  });

  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {articles.map((a) => (
        <article
          key={a.id}
          className="flex flex-col rounded-[2px] border border-ink/10 bg-white p-5 transition-shadow duration-200 ease-(--ease-out-quart) hover:shadow-md"
        >
          <p className="text-xs font-semibold tracking-widest text-ink/50 uppercase">
            {a.type === "communique" ? "Communiqué officiel" : "Article"}
            {a.source && (
              <span className="ml-2 font-normal normal-case">
                — {a.source}
              </span>
            )}
          </p>
          <h2 className="mt-2 font-display text-lg font-semibold text-primary">
            {a.urlExterne ? (
              <a
                href={a.urlExterne}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent"
              >
                {a.titre}
              </a>
            ) : (
              <Link
                href={`/actualites/${a.slug}`}
                className="transition-colors hover:text-accent"
              >
                {a.titre}
              </Link>
            )}
          </h2>
          {a.resume && (
            <p className="mt-2 flex-1 text-sm text-ink/70">{a.resume}</p>
          )}
          <p className="mt-4 text-xs text-ink/50">
            {a.publieLe.toLocaleDateString("fr-FR", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </article>
      ))}
      {articles.length === 0 && (
        <p className="rounded-[2px] border border-dashed border-ink/20 p-8 text-center text-sm text-ink/50 md:col-span-2 lg:col-span-3">
          Aucune actualité publiée pour le moment.
        </p>
      )}
    </div>
  );
}
