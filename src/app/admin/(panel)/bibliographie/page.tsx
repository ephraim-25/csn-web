import { prisma } from "@/lib/prisma";
import { deleteOuvrage, saveOuvrage } from "@/lib/admin-actions";
import { DeleteButton } from "@/components/admin/delete-button";

export const metadata = { title: "Bibliographie — Admin" };

const inputCls =
  "mt-1 w-full rounded-[2px] border border-ink/20 bg-white px-3 py-2 text-sm focus:border-accent";
const labelCls = "block text-sm font-medium text-ink";

const TYPE_LABELS: Record<string, string> = {
  article: "Article",
  ouvrage: "Ouvrage",
  these: "Thèse",
};

export default async function BibliographieAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const { edit } = await searchParams;
  const [items, editing] = await Promise.all([
    prisma.ouvrage.findMany({ orderBy: [{ ordre: "asc" }, { annee: "desc" }] }),
    edit ? prisma.ouvrage.findUnique({ where: { id: edit } }) : null,
  ]);

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-primary">
        Bibliographie
      </h1>
      <p className="mt-1 text-sm text-ink/60">
        Publications scientifiques affichées sur la page « Le Conseil ».
      </p>

      <form
        action={saveOuvrage}
        className="mt-6 rounded-[2px] border border-ink/10 bg-white p-6"
      >
        {editing && <input type="hidden" name="id" value={editing.id} />}
        <h2 className="font-display text-lg font-semibold text-ink">
          {editing ? "Modifier la référence" : "Nouvelle référence"}
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="titre" className={labelCls}>
              Titre *
            </label>
            <input
              id="titre"
              name="titre"
              required
              defaultValue={editing?.titre}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="type" className={labelCls}>
              Type
            </label>
            <select
              id="type"
              name="type"
              defaultValue={editing?.type ?? "article"}
              className={inputCls}
            >
              <option value="article">Article</option>
              <option value="ouvrage">Ouvrage</option>
              <option value="these">Thèse</option>
            </select>
          </div>
          <div>
            <label htmlFor="annee" className={labelCls}>
              Année
            </label>
            <input
              id="annee"
              name="annee"
              type="number"
              min={1900}
              max={2100}
              defaultValue={editing?.annee ?? ""}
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
            <label htmlFor="url" className={labelCls}>
              Lien (ResearchGate, éditeur…)
            </label>
            <input
              id="url"
              name="url"
              type="url"
              defaultValue={editing?.url ?? ""}
              placeholder="https://…"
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
            href="/admin/bibliographie"
            className="ml-4 inline-flex min-h-11 items-center text-sm font-semibold text-ink/60 hover:text-primary"
          >
            Annuler
          </a>
        )}
      </form>

      <ul className="mt-8 space-y-2">
        {items.map((o) => (
          <li
            key={o.id}
            className="flex items-center justify-between rounded-[2px] border border-ink/10 bg-white px-4 py-3"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-ink">{o.titre}</p>
              <p className="text-xs text-ink/50">
                {TYPE_LABELS[o.type] ?? o.type}
                {o.annee ? ` — ${o.annee}` : ""}
                {o.url ? " — lien externe" : ""}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <a
                href={`/admin/bibliographie?edit=${o.id}`}
                className="inline-flex min-h-9 items-center rounded-[2px] px-3 text-xs font-semibold text-accent hover:bg-accent/10"
              >
                Modifier
              </a>
              <DeleteButton action={deleteOuvrage} id={o.id} />
            </div>
          </li>
        ))}
        {items.length === 0 && (
          <li className="rounded-[2px] border border-dashed border-ink/20 p-6 text-center text-sm text-ink/50">
            Aucune référence pour le moment — à alimenter avec l&apos;accord du
            Président.
          </li>
        )}
      </ul>
    </div>
  );
}
