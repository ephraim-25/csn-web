import { prisma } from "@/lib/prisma";

export default async function AdminDashboard() {
  const [articles, publications, centres, chercheurs, membres, messages] =
    await Promise.all([
      prisma.article.count(),
      prisma.publication.count(),
      prisma.centre.count(),
      prisma.chercheur.count(),
      prisma.membreConseil.count(),
      prisma.contactMessage.count({ where: { lu: false } }),
    ]);

  const cards = [
    { label: "Actualités publiées", value: articles, href: "/admin/articles" },
    { label: "Publications", value: publications, href: "/admin/publications" },
    { label: "Centres & instituts", value: centres, href: "/admin/centres" },
    { label: "Chercheurs", value: chercheurs, href: "/admin/chercheurs" },
    { label: "Membres du Conseil", value: membres, href: "/admin/membres" },
    {
      label: "Messages non lus",
      value: messages,
      href: "/admin/messages",
    },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-primary">
        Tableau de bord
      </h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <a
            key={c.label}
            href={c.href}
            className="rounded-[2px] border border-ink/10 bg-white p-5 transition-shadow duration-200 hover:shadow-md"
          >
            <p className="text-3xl font-semibold text-primary">{c.value}</p>
            <p className="mt-1 text-sm text-ink/70">{c.label}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
