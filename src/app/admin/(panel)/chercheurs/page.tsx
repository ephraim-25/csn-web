import { prisma } from "@/lib/prisma";
import { deleteChercheur, saveChercheur } from "@/lib/admin-actions";
import { DeleteButton } from "@/components/admin/delete-button";

export const metadata = { title: "Chercheurs — Admin" };

const inputCls =
  "mt-1 w-full rounded-[2px] border border-ink/20 bg-white px-3 py-2 text-sm focus:border-accent";
const labelCls = "block text-sm font-medium text-ink";

export default async function ChercheursAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const { edit } = await searchParams;
  const [items, editing] = await Promise.all([
    prisma.chercheur.findMany({
      orderBy: [{ ordre: "asc" }, { nom: "asc" }],
    }),
    edit ? prisma.chercheur.findUnique({ where: { id: edit } }) : null,
  ]);

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-primary">
        Annuaire des chercheurs
      </h1>

      <form
        action={saveChercheur}
        className="mt-6 rounded-[2px] border border-ink/10 bg-white p-6"
      >
        {editing && <input type="hidden" name="id" value={editing.id} />}
        <h2 className="font-display text-lg font-semibold text-ink">
          {editing ? "Modifier" : "Ajouter un chercheur"}
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="nom" className={labelCls}>
              Nom *
            </label>
            <input
              id="nom"
              name="nom"
              required
              defaultValue={editing?.nom}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="institution" className={labelCls}>
              Institution *
            </label>
            <input
              id="institution"
              name="institution"
              required
              defaultValue={editing?.institution}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="domaine" className={labelCls}>
              Domaine de recherche *
            </label>
            <input
              id="domaine"
              name="domaine"
              required
              defaultValue={editing?.domaine}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="ordre" className={labelCls}>
              Ordre
            </label>
            <input
              id="ordre"
              name="ordre"
              type="number"
              defaultValue={editing?.ordre ?? 0}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="email" className={labelCls}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              defaultValue={editing?.email ?? ""}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="telephone" className={labelCls}>
              Téléphone
            </label>
            <input
              id="telephone"
              name="telephone"
              defaultValue={editing?.telephone ?? ""}
              className={inputCls}
            />
          </div>
        </div>
        <button
          type="submit"
          className="mt-6 inline-flex min-h-11 items-center rounded-[2px] bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-accent"
        >
          {editing ? "Enregistrer" : "Ajouter"}
        </button>
        {editing && (
          <a
            href="/admin/chercheurs"
            className="ml-4 inline-flex min-h-11 items-center text-sm font-semibold text-ink/60 hover:text-primary"
          >
            Annuler
          </a>
        )}
      </form>

      <ul className="mt-8 space-y-2">
        {items.map((c) => (
          <li
            key={c.id}
            className="flex items-center justify-between rounded-[2px] border border-ink/10 bg-white px-4 py-3"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-ink">{c.nom}</p>
              <p className="text-xs text-ink/50">
                {c.institution} — {c.domaine}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <a
                href={`/admin/chercheurs?edit=${c.id}`}
                className="inline-flex min-h-9 items-center rounded-[2px] px-3 text-xs font-semibold text-accent hover:bg-accent/10"
              >
                Modifier
              </a>
              <DeleteButton action={deleteChercheur} id={c.id} />
            </div>
          </li>
        ))}
        {items.length === 0 && (
          <li className="rounded-[2px] border border-dashed border-ink/20 p-6 text-center text-sm text-ink/50">
            Aucun chercheur dans l&apos;annuaire.
          </li>
        )}
      </ul>
    </div>
  );
}
