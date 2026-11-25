import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Markdown } from "@/components/markdown";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await prisma.article.findUnique({ where: { slug } });
  return { title: article?.titre ?? "Article introuvable" };
}

export default function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Suspense
        fallback={
          <div className="h-64 animate-pulse rounded-[2px] bg-ink/5" />
        }
      >
        <ArticleContent params={params} />
      </Suspense>
    </article>
  );
}

async function ArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await connection();
  const { slug } = await params;
  const article = await prisma.article.findFirst({
    where: { slug, statut: "publie" },
  });
  if (!article) notFound();

  return (
    <>
      <Link
        href="/actualites"
        className="text-sm font-semibold text-accent hover:text-primary"
      >
        ← Retour aux actualités
      </Link>
      <p className="mt-6 text-xs font-semibold tracking-widest text-ink/50 uppercase">
        {article.type === "communique" ? "Communiqué officiel" : "Article"}
      </p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-primary">
        {article.titre}
      </h1>
      <p className="mt-3 text-sm text-ink/60">
        {article.publieLe.toLocaleDateString("fr-FR", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </p>
      {article.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={article.imageUrl}
          alt=""
          className="mt-8 w-full rounded-[2px] object-cover"
        />
      )}
      <div className="mt-8">
        <Markdown>{article.contenu}</Markdown>
      </div>
    </>
  );
}
