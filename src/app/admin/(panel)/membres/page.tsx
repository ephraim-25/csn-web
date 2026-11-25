import { prisma } from "@/lib/prisma";
import { deleteMembre, saveMembre } from "@/lib/admin-actions";
import { DeleteButton } from "@/components/admin/delete-button";

export const metadata = { title: "Membres — Admin" };

const inputCls =
  "mt-1 w-full rounded-[2px] border border-ink/20 bg-white px-3 py-2 text-sm focus:border-accent";
const labelCls = "block text-sm font-medium text-ink";

export default async function MembresAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const { edit } = await searchParams;
  const [items, editing] = await Promise.all([
    prisma.membreConseil.findMany({ orderBy: [{ ordre: "asc" }, { nom: "asc" }] }),
    edit ? prisma.membreConseil.findUnique({ where: { id: edit } }) : null,
  ]);

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-primary">
        Membres du Conseil
      </h1>

      <form
        action={saveMembre}
        className="mt-6 rounded-[2px] border border-ink/10 bg-white p-6"
      >
        {editing && <input type="hidden" name="id" value={editing.id} />}
        <h2 className="font-display text-lg font-semibold text-ink">
          {editing ? "Modifier le membre" : "Nouveau membre"}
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
            <label htmlFor="role" className={labelCls}>
              Fonction *
            </label>
            <input
              id="role"
              name="role"
              required
              placeholder="ex. Président, Vice-Président, Membre…"
              defaultValue={editing?.role}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="organe" className={labelCls}>
              Organe
            </label>
            <select
              id="organe"
              name="organe"
              defaultValue={editing?.organe ?? "presidium"}
              className={inputCls}
            >
              <option value="presidium">Présidium</option>
              <option value="secretariat">Secrétariat permanent</option>
            </select>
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
            <label htmlFor="rechercheUrl" className={labelCls}>
              Profil scientifique (ResearchGate, ORCID…)
            </label>
            <input
              id="rechercheUrl"
              name="rechercheUrl"
              type="url"
              defaultValue={editing?.rechercheUrl ?? ""}
              placeholder="https://…"
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="bio" className={labelCls}>
              Biographie / mot
            </label>
            <textarea
              id="bio"
              name="bio"
              rows={4}
              defaultValue={editing?.bio ?? ""}
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="portrait" className={labelCls}>
              Portrait (image)
            </label>
            <input
              id="portrait"
              name="portrait"
              type="file"
              accept=".jpg,.jpeg,.png,.webp"
              className="mt-1 w-full text-sm text-ink/70 file:mr-3 file:rounded-[2px] file:border-0 file:bg-primary file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white"
            />
            {editing?.portraitUrl && (
              <input
                type="hidden"
                name="portraitExistante"
                value={editing.portraitUrl}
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
            href="/admin/membres"
            className="ml-4 inline-flex min-h-11 items-center text-sm font-semibold text-ink/60 hover:text-primary"
          >
            Annuler
          </a>
        )}
      </form>

      <ul className="mt-8 space-y-2">
        {items.map((m) => (
          <li
            key={m.id}
            className="flex items-center justify-between rounded-[2px] border border-ink/10 bg-white px-4 py-3"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-ink">{m.nom}</p>
              <p className="text-xs text-ink/50">
                {m.role} — {m.organe}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <a
                href={`/admin/membres?edit=${m.id}`}
                className="inline-flex min-h-9 items-center rounded-[2px] px-3 text-xs font-semibold text-accent hover:bg-accent/10"
              >
                Modifier
              </a>
              <DeleteButton action={deleteMembre} id={m.id} />
            </div>
          </li>
        ))}
        {items.length === 0 && (
          <li className="rounded-[2px] border border-dashed border-ink/20 p-6 text-center text-sm text-ink/50">
            Aucun membre enregistré.
          </li>
        )}
      </ul>
    </div>
  );
}
