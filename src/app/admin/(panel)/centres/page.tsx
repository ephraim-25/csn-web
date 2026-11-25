import { prisma } from "@/lib/prisma";
import { deleteCentre, saveCentre } from "@/lib/admin-actions";
import { DeleteButton } from "@/components/admin/delete-button";

export const metadata = { title: "Centres — Admin" };

const inputCls =
  "mt-1 w-full rounded-[2px] border border-ink/20 bg-white px-3 py-2 text-sm focus:border-accent";
const labelCls = "block text-sm font-medium text-ink";

export default async function CentresAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const { edit } = await searchParams;
  const [items, editing] = await Promise.all([
    prisma.centre.findMany({ orderBy: [{ ordre: "asc" }, { nom: "asc" }] }),
    edit ? prisma.centre.findUnique({ where: { id: edit } }) : null,
  ]);

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-primary">
        Centres &amp; instituts
      </h1>

      <form
        action={saveCentre}
        className="mt-6 rounded-[2px] border border-ink/10 bg-white p-6"
      >
        {editing && <input type="hidden" name="id" value={editing.id} />}
        <h2 className="font-display text-lg font-semibold text-ink">
          {editing ? "Modifier le centre" : "Nouveau centre"}
        </h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="sigle" className={labelCls}>
              Sigle
            </label>
            <input
              id="sigle"
              name="sigle"
              defaultValue={editing?.sigle ?? ""}
              className={inputCls}
            />
          </div>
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
            <label htmlFor="domaine" className={labelCls}>
              Domaine
            </label>
            <input
              id="domaine"
              name="domaine"
              list="domaines"
              defaultValue={editing?.domaine ?? ""}
              className={inputCls}
            />
            <datalist id="domaines">
              <option value="Sciences et Technologies" />
              <option value="Sciences de la Vie et Santé" />
              <option value="Environnement et Ressources Naturelles" />
              <option value="Sciences Humaines et Sociales" />
              <option value="Centres Multidisciplinaires" />
              <option value="Innovation et Financement" />
            </datalist>
          </div>
          <div>
            <label htmlFor="ville" className={labelCls}>
              Ville
            </label>
            <input
              id="ville"
              name="ville"
              defaultValue={editing?.ville ?? ""}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="discipline" className={labelCls}>
              Discipline
            </label>
            <input
              id="discipline"
              name="discipline"
              defaultValue={editing?.discipline ?? ""}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="ordre" className={labelCls}>
              Ordre d&apos;affichage
            </label>
            <input
              id="ordre"
              name="ordre"
              type="number"
              defaultValue={editing?.ordre ?? 0}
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
          <div className="sm:col-span-2">
            <label htmlFor="siteWeb" className={labelCls}>
              Site web
            </label>
            <input
              id="siteWeb"
              name="siteWeb"
              type="url"
              defaultValue={editing?.siteWeb ?? ""}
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
            href="/admin/centres"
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
              <p className="truncate text-sm font-medium text-ink">
                {c.sigle ? `${c.sigle} — ` : ""}
                {c.nom}
              </p>
              <p className="text-xs text-ink/50">
                {[c.domaine, c.ville].filter(Boolean).join(" — ")}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <a
                href={`/admin/centres?edit=${c.id}`}
                className="inline-flex min-h-9 items-center rounded-[2px] px-3 text-xs font-semibold text-accent hover:bg-accent/10"
              >
                Modifier
              </a>
              <DeleteButton action={deleteCentre} id={c.id} />
            </div>
          </li>
        ))}
        {items.length === 0 && (
          <li className="rounded-[2px] border border-dashed border-ink/20 p-6 text-center text-sm text-ink/50">
            Aucun centre enregistré.
          </li>
        )}
      </ul>
    </div>
  );
}
