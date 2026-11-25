import { prisma } from "@/lib/prisma";
import { deletePublication, savePublication } from "@/lib/admin-actions";
import { DeleteButton } from "@/components/admin/delete-button";

export const metadata = { title: "Publications — Admin" };

const inputCls =
  "mt-1 w-full rounded-[2px] border border-ink/20 bg-white px-3 py-2 text-sm focus:border-accent";
const labelCls = "block text-sm font-medium text-ink";

export default async function PublicationsAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const { edit } = await searchParams;
  const [items, editing] = await Promise.all([
    prisma.publication.findMany({ orderBy: { publieLe: "desc" } }),
    edit ? prisma.publication.findUnique({ where: { id: edit } }) : null,
  ]);

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-primary">
        Publications
      </h1>

      <form
        action={savePublication}
        className="mt-6 rounded-[2px] border border-ink/10 bg-white p-6"
      >
        {editing && <input type="hidden" name="id" value={editing.id} />}
        <h2 className="font-display text-lg font-semibold text-ink">
          {editing ? "Modifier la publication" : "Nouvelle publication"}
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
              defaultValue={editing?.type ?? "revue"}
              className={inputCls}
            >
              <option value="revue">Revue</option>
              <option value="bulletin">Bulletin</option>
              <option value="annuaire">Annuaire</option>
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
          <div className="sm:col-span-2">
            <label htmlFor="description" className={labelCls}>
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={2}
              defaultValue={editing?.description ?? ""}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="fichier" className={labelCls}>
              Fichier PDF
            </label>
            <input
              id="fichier"
              name="fichier"
              type="file"
              accept=".pdf"
              className="mt-1 w-full text-sm text-ink/70 file:mr-3 file:rounded-[2px] file:border-0 file:bg-primary file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white"
            />
            {!editing?.fichierUrl && (
              <p className="mt-1 text-xs text-ink/50">
                Laisser vide pour afficher « [À fournir par le CSN] ».
              </p>
            )}
            {editing?.fichierUrl && (
              <input
                type="hidden"
                name="fichierExistant"
                value={editing.fichierUrl}
              />
            )}
          </div>
          <div>
            <label htmlFor="couverture" className={labelCls}>
              Couverture (image)
            </label>
            <input
              id="couverture"
              name="couverture"
              type="file"
              accept=".jpg,.jpeg,.png,.webp"
              className="mt-1 w-full text-sm text-ink/70 file:mr-3 file:rounded-[2px] file:border-0 file:bg-primary file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white"
            />
            {editing?.couvertureUrl && (
              <input
                type="hidden"
                name="couvertureExistante"
                value={editing.couvertureUrl}
              />
            )}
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
            href="/admin/publications"
            className="ml-4 inline-flex min-h-11 items-center text-sm font-semibold text-ink/60 hover:text-primary"
          >
            Annuler
          </a>
        )}
      </form>

      <ul className="mt-8 space-y-2">
        {items.map((p) => (
          <li
            key={p.id}
            className="flex items-center justify-between rounded-[2px] border border-ink/10 bg-white px-4 py-3"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-ink">{p.titre}</p>
              <p className="text-xs text-ink/50">
                {p.type}
                {p.annee ? ` — ${p.annee}` : ""} — {p.statut}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <a
                href={`/admin/publications?edit=${p.id}`}
                className="inline-flex min-h-9 items-center rounded-[2px] px-3 text-xs font-semibold text-accent hover:bg-accent/10"
              >
                Modifier
              </a>
              <DeleteButton action={deletePublication} id={p.id} />
            </div>
          </li>
        ))}
        {items.length === 0 && (
          <li className="rounded-[2px] border border-dashed border-ink/20 p-6 text-center text-sm text-ink/50">
            Aucune publication pour le moment.
          </li>
        )}
      </ul>
    </div>
  );
}
